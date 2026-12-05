// In-app entry for a second window on the same board.
// The page and its board are served by the WBO backend, so the board name is
// taken from the path and handed to the new window through localStorage.
(function () {
  var STORAGE_KEY = "wbo:new-window";
  var MAX_AGE_MS = 30000;
  var button = document.getElementById("newWindowButton");
  if (!button) return;

  function currentBoardName() {
    var match = /\/boards\/([^/?#]+)/.exec(window.location.pathname);
    return match ? decodeURIComponent(match[1]) : "";
  }

  function setButtonText(text, title) {
    button.textContent = text;
    if (title) button.title = title;
  }

  button.addEventListener("click", function () {
    var board = currentBoardName();
    if (!board) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ board: board, at: Date.now() }),
      );
    } catch (error) {
      setButtonText("New window unavailable", String(error));
      return;
    }
    import("acde:open")
      .then(function (module) {
        return module.open("whitebophir", null, { newWindow: true });
      })
      .catch(function (error) {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (_) {}
        setButtonText("Open WBO again from the app list", String(error));
        window.setTimeout(function () {
          setButtonText("New window", "Open a second window on this board");
        }, 4000);
      });
  });
})();
