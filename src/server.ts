// Dopame backend entry for WBO.
//
// This runs the upstream whitebophir v2.18.48 server (server/) bundled once into
// vendor/wbo-server.js. The upstream server listens on PORT; the acdev preload
// replaces listen() with the app's private socket, and the window opens "/" from
// it. Every board, page, asset and Socket.IO connection therefore comes from the
// same backend.
//
// All data WBO writes goes to the app's data folder (ACDE_APP_DATA): boards are
// saved as board-<name>.svg under <data>/boards. The package itself stays read-only.
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const data = process.env.ACDE_APP_DATA || join(here, "..", ".data");
const boards = join(data, "boards");
mkdirSync(boards, { recursive: true });

process.env.WBO_HISTORY_DIR = boards;
process.env.WBO_WEBROOT = join(here, "..", "client-data");
// The page origin is http://acde.local; backend-rendered URLs must use it so
// the original client's scripts stay same-origin.
process.env.WBO_PUBLIC_ORIGIN = "http://acde.local";
// Save soon after the last edit, while still coalescing heavy drawing.
process.env.WBO_SAVE_INTERVAL = process.env.WBO_SAVE_INTERVAL || "500";
process.env.WBO_MAX_SAVE_DELAY = process.env.WBO_MAX_SAVE_DELAY || "1000";
process.env.PORT = "5001";
process.env.NODE_ENV = "production";
process.env.LOG_LEVEL = process.env.LOG_LEVEL || "warn";
// No OTLP endpoint is configured; keep startup independent of any telemetry.
process.env.OTEL_SDK_DISABLED = "true";

const serverUrl = pathToFileURL(join(here, "..", "vendor", "wbo-server.js")).href;
const { createServerApp, productionConfig } = await import(serverUrl);
await createServerApp(productionConfig, { logStarted: true });
