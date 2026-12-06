import { io } from "socket.io-client";
import {
  attachPanReadyRuntime,
  createBoardRuntimeShellFromPage,
} from "./board_bootstrap.js";
import { errorLogFields, logFrontendEvent } from "./frontend_logging.js";
import { markPerformance } from "./performance_metrics.js";

// Dopame bundles the board client as a classic script; bundle the Socket.IO
// client too, so a backend restart cannot leave the page without it.
globalThis.io = io;

const documentElement = document.documentElement;

const CRITICAL_BOOT_TOOL_NAMES = ["hand"];

/**
 * @typedef {"viewport-restored" | "connecting" | "ready" | "error"} BoardBootPhase
 */

/**
 * @param {BoardBootPhase} phase
 * @returns {void}
 */
function setBoardBootPhase(phase) {
  if (documentElement.dataset.boardPhase === phase) return;
  documentElement.dataset.boardPhase = phase;
  markPerformance(`wbo.${phase.replace(/-/g, "_")}`);
  document.dispatchEvent(
    new CustomEvent("wbo:board-phase", {
      detail: { phase: phase },
    }),
  );
}

/**
 * @returns {Promise<void>}
 */
async function bootBoardPage() {
  const tools = createBoardRuntimeShellFromPage();
  const stopTemporaryPan = await attachPanReadyRuntime(tools, document);
  setBoardBootPhase("viewport-restored");

  const { hydrateBoardRuntimeFromPage } = await import("./board.js");
  hydrateBoardRuntimeFromPage(tools);
  setBoardBootPhase("connecting");
  tools.connection.start();

  await tools.toolRegistry.bootInitialTools({
    criticalToolNames: CRITICAL_BOOT_TOOL_NAMES,
    pendingToolName: documentElement.dataset.pendingTool || "",
  });
  stopTemporaryPan();

  await tools.toolRegistry.scheduleLazyBootRenderedTools(
    new Set(CRITICAL_BOOT_TOOL_NAMES),
  );
  tools.status.clearInitialLoading();
  setBoardBootPhase("ready");
}

export const boardReady = bootBoardPage().catch((error) => {
  markPerformance("wbo.error");
  logFrontendEvent("error", "boot.page_failed", errorLogFields(error));
  throw error;
});
