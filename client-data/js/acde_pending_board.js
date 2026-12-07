// The index page opens the board a second window asked for. The handoff is
// short-lived: a normal visit to the home page is never redirected.
(function () {
  var STORAGE_KEY = "wbo:new-window";
  var MAX_AGE_MS = 30000;
  var raw = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
    if (raw) localStorage.removeItem(STORAGE_KEY);
  } catch (_) {
    return;
  }
  if (!raw) return;
  var pending = null;
  try {
    pending = JSON.parse(raw);
  } catch (_) {
    return;
  }
  if (
    !pending ||
    typeof pending.board !== "string" ||
    pending.board === "" ||
    typeof pending.at !== "number" ||
    Date.now() - pending.at > MAX_AGE_MS
  ) {
    return;
  }
  window.location.replace(
    "/boards/" + encodeURIComponent(pending.board),
  );
})();
