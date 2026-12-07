import { expect, test } from "acdev/test";
import type { AppWindow } from "acdev/test";

const isVmSession = Boolean(process.env.ACDEV_TEST_GUEST_HOME);
const PAGE_TIMEOUT = 120000;
let lastBoard: { ref: string; name: string } | null = null;

async function appWindows(acde: import("acdev/test").Acde) {
  const windows = await acde.windows();
  return windows.filter((window) => window.app === "whitebophir");
}

async function openApp(
  app: AppWindow | null,
  acde: import("acdev/test").Acde,
): Promise<AppWindow> {
  // A single-app session already has its one window.
  if (app) return app;

  let existing = await appWindows(acde);
  if (existing.length === 0) {
    try {
      await acde.open("whitebophir");
    } catch (_) {
      // The window can already be starting; fall through and wait for it.
    }
    await expect
      .poll(async () => (await appWindows(acde)).length > 0, {
        timeout: PAGE_TIMEOUT,
      })
      .toBe(true);
    return acde.window({ app: "whitebophir" });
  }

  // The guest can still show a board from an earlier run. Open a fresh
  // window through the app's own acde:open, with no pending-board handoff,
  // so it starts on the home page without reloading or navigating the old one.
  const before = new Set(existing.map((window) => window.ref));
  let opened = false;
  for (const info of existing) {
    try {
      await acde.window({ ref: info.ref }).evaluate(
        `(async () => {
          localStorage.removeItem("wbo:new-window");
          const { open } = await import("acde:open");
          await open("whitebophir", null, { newWindow: true });
          return "opened";
        })()`,
      );
      opened = true;
      break;
    } catch (_) {
      // Try another window; a page that is still loading cannot run this.
    }
  }
  if (!opened) {
    try {
      await acde.open("whitebophir");
    } catch (_) {
      // Fall through to the wait below.
    }
  }
  await expect
    .poll(
      async () =>
        (await appWindows(acde)).some((window) => !before.has(window.ref)),
      { timeout: PAGE_TIMEOUT },
    )
    .toBe(true);
  existing = await appWindows(acde);
  const fresh = existing.find((window) => !before.has(window.ref));
  return acde.window({ ref: fresh!.ref });
}

async function openBoard(
  acde: import("acdev/test").Acde,
  app: AppWindow,
  boardName: string,
): Promise<AppWindow> {
  // openApp can hand back a window restored on a board after a VM reboot;
  // go back to the home page before entering the board name.
  try {
    await expect(app.getByRole("heading", { name: "WBO" })).toBeVisible({
      timeout: 10000,
    });
  } catch (_) {
    await app.evaluate("location.assign('/')");
    await expect(app.getByRole("heading", { name: "WBO" })).toBeVisible({
      timeout: PAGE_TIMEOUT,
    });
  }
  await expect(app.locator("#board")).toBeVisible({
    timeout: PAGE_TIMEOUT,
  });
  await app.locator("#board").fill(boardName);
  await expect(app.getByRole("button", { name: "Go" })).toBeVisible({
    timeout: PAGE_TIMEOUT,
  });
  await app.getByRole("button", { name: "Go" }).click();
  await expect
    .poll(
      async () =>
        (await appWindows(acde)).some((window) =>
          (window.title || "").includes(boardName),
        ),
      { timeout: PAGE_TIMEOUT },
    )
    .toBe(true);
  const boardInfo = (await appWindows(acde)).find((window) =>
    (window.title || "").includes(boardName),
  )!;
  const opened = acde.window({ ref: boardInfo.ref });
  // The board page exists before Socket.IO is connected; wait for the app's
  // own user to appear, then for the tools to become editable.
  await expect(
    opened.getByRole("button", { name: /Users:\s*[1-9]/ }),
  ).toBeVisible({ timeout: PAGE_TIMEOUT });
  await expect(opened.getByRole("button", { name: "Pencil" })).toBeEnabled({
    timeout: PAGE_TIMEOUT,
  });
  await expect(opened.locator("#board")).toBeVisible();
  return opened;
}

async function boardBox(app: AppWindow) {
  return app.locator("#board").evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return {
      x: rect.x,
      y: rect.y,
      width: rect.width,
      height: rect.height,
    };
  });
}

async function stroke(
  app: AppWindow,
  from: { x: number; y: number },
  to: { x: number; y: number },
): Promise<void> {
  await app.mouse.move(from.x, from.y);
  await app.mouse.down();
  await app.mouse.move(to.x, to.y, { steps: 8 });
  await app.mouse.up();
}

test("WBO: draw, erase, reload and download the board", async ({
  app,
  acde,
}) => {
  let w = await openApp(app, acde);
  const boardName = `e2e-core-${Date.now()}`;
  w = await openBoard(acde, w, boardName);

  const box = await boardBox(w);
  const from = {
    x: box.x + box.width * 0.35,
    y: box.y + box.height * 0.3,
  };
  const to = {
    x: box.x + box.width * 0.55,
    y: box.y + box.height * 0.42,
  };

  // Pencil: one committed SVG path.
  await w.getByRole("button", { name: "Pencil" }).click();
  await stroke(w, from, to);
  await expect(w.locator("#drawingArea path")).toHaveCount(1);

  // Eraser: the same stroke is removed.
  await w.getByRole("button", { name: "Eraser" }).click();
  await stroke(w, from, to);
  await expect(w.locator("#drawingArea path")).toHaveCount(0);

  // Draw again, then add the remaining core tools: line, rectangle and text.
  await w.getByRole("button", { name: "Pencil" }).click();
  await stroke(w, from, to);
  await expect(w.locator("#drawingArea path")).toHaveCount(1);

  await w.getByRole("button", { name: "Straight line" }).click();
  await stroke(
    w,
    { x: box.x + box.width * 0.2, y: box.y + box.height * 0.62 },
    { x: box.x + box.width * 0.34, y: box.y + box.height * 0.72 },
  );
  await expect(w.locator("#drawingArea line")).toHaveCount(1);

  await w.getByRole("button", { name: "Rectangle" }).click();
  await stroke(
    w,
    { x: box.x + box.width * 0.42, y: box.y + box.height * 0.6 },
    { x: box.x + box.width * 0.55, y: box.y + box.height * 0.72 },
  );
  await expect(w.locator("#drawingArea rect")).toHaveCount(1);

  await w.getByRole("button", { name: "Text" }).click();
  const textPoint = {
    x: box.x + box.width * 0.66,
    y: box.y + box.height * 0.66,
  };
  await w.mouse.move(textPoint.x, textPoint.y);
  await w.mouse.down();
  await w.mouse.up();
  const textInput = w.locator("#textToolInput");
  await expect(textInput).toBeVisible();
  await textInput.fill("E2E text 123");
  await textInput.press("Escape");
  await expect(w.locator("#drawingArea text")).toContainText("E2E text 123");

  // Wait for the 500 ms save, then reload the page.
  await new Promise((resolve) => setTimeout(resolve, 2500));
  // A guest reload can restore the board URL and give the window another id,
  // so after the reload open a fresh home window and the same board again.
  try {
    await w.reload({ timeout: 60000 });
  } catch (_) {
    // The page may already have reloaded and changed its window id.
  }
  w = await openApp(app, acde);
  w = await openBoard(acde, w, boardName);
  await expect(w.locator("#drawingArea path")).toHaveCount(1);
  await expect(w.locator("#drawingArea line")).toHaveCount(1);
  await expect(w.locator("#drawingArea rect")).toHaveCount(1);
  await expect(w.locator("#drawingArea text")).toContainText("E2E text 123");
  lastBoard = { ref: (await w.info()).ref, name: boardName };

  // The Dopame compatibility entry for a second window is part of the UI.
  await expect(w.getByRole("button", { name: "New window" })).toBeVisible();

  // Download: the Download tool writes a valid SVG into Downloads.
  await w.getByRole("button", { name: "Download" }).click();
  const file = `${boardName}.svg`;
  await expect
    .poll(
      async () => {
        const raw = await w.evaluate<string>(
          `(async () => {
            const { fs } = await import('acde:fs');
            const { entries } = await fs.list('downloads');
            return JSON.stringify(entries.map((entry) => entry.name));
          })()`,
        );
        return JSON.parse(raw) as string[];
      },
      { timeout: 5000 },
    )
    .toContain(file);

  const svg = await w.evaluate<string>(
    `(async () => {
      const { fs } = await import('acde:fs');
      const { text } = await fs.readText('downloads', ${JSON.stringify(file)});
      return text;
    })()`,
  );
  expect(svg).toContain("<svg");
  expect(svg).toContain("<path");
  expect(svg).toContain("<line");
  expect(svg).toContain("<rect");
  expect(svg).toContain("E2E text 123");
  expect(svg).not.toContain("xmlns:g");
}, { timeout: 900000 });

// A single-app acdev session cannot open a second application window. This
// test runs in a Dopame OS VM. The second window is another app instance with
// its own backend; the client relays committed draw messages through the
// shared private folder, so the two instances still sync.
test.if(isVmSession)(
  "WBO: New window opens the same board and live-syncs",
  async ({ app, acde }) => {
    const kept = lastBoard;
    let w!: AppWindow;
    let boardName!: string;
    if (kept) {
      boardName = kept.name;
      w = acde.window({ ref: kept.ref });
      try {
        await expect(
          w.getByRole("button", { name: /Users:\s*[1-9]/ }),
        ).toBeVisible({ timeout: PAGE_TIMEOUT });
        await expect(w.getByRole("button", { name: "Pencil" })).toBeEnabled({
          timeout: PAGE_TIMEOUT,
        });
      } catch (_) {
        lastBoard = null;
      }
    }
    if (!kept || lastBoard === null) {
      w = await openApp(app, acde);
      boardName = `e2e-sync-${Date.now()}`;
      w = await openBoard(acde, w, boardName);
    }
    const firstRef = (await w.info()).ref;
    for (const info of await appWindows(acde)) {
      if (info.ref === firstRef) continue;
      try {
        await acde.window({ ref: info.ref }).close();
      } catch (_) {}
    }
    await expect
      .poll(async () => (await appWindows(acde)).length, { timeout: 60000 })
      .toBe(1);
    const baselineRefs = new Set(
      (await appWindows(acde)).map((window) => window.ref),
    );

    await expect(w.getByRole("button", { name: "New window" })).toBeVisible();
    await w.getByRole("button", { name: "New window" }).click();

    await expect
      .poll(async () => (await appWindows(acde)).length, { timeout: 180000 })
      .toBe(baselineRefs.size + 1);

    const windows = await appWindows(acde);
    const secondInfo = windows.find(
      (window) => !baselineRefs.has(window.ref),
    )!;
    const second = acde.window({ ref: secondInfo.ref });
    await expect(second).toHaveTitle(new RegExp(boardName));
    await expect(second.locator("#board")).toBeVisible();
    await expect(
      second.getByRole("button", { name: /Users:\s*[1-9]/ }),
    ).toBeVisible({ timeout: PAGE_TIMEOUT });
    await expect(second.getByRole("button", { name: "Pencil" })).toBeEnabled({
      timeout: PAGE_TIMEOUT,
    });

    const before = await w.locator("#drawingArea path").count();
    await expect(second.locator("#drawingArea path")).toHaveCount(before, {
      timeout: 30000,
    });
    await w.getByRole("button", { name: "Pencil" }).click();
    const syncBox = await boardBox(w);
    await stroke(
      w,
      {
        x: syncBox.x + syncBox.width * 0.62,
        y: syncBox.y + syncBox.height * 0.58,
      },
      {
        x: syncBox.x + syncBox.width * 0.78,
        y: syncBox.y + syncBox.height * 0.7,
      },
    );
    await expect(w.locator("#drawingArea path")).toHaveCount(before + 1);
    await expect(second.locator("#drawingArea path")).toHaveCount(before + 1, {
      timeout: 30000,
    });
  },
  { timeout: 900000 },
);