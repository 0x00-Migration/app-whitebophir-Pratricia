(() => {
  // client-data/js/board_name.js
  var BOARD_NAME_INVALID_RUN = /[^\p{L}\p{N}_~()-]+/gu;
  var BOARD_NAME_REPEATED_DASHES = /-+/g;
  var BOARD_NAME_TRIMMED_DASHES = /^-+|-+$/g;
  var BOARD_FILENAME_MAX_BYTES = 255;
  var BOARD_SVG_FILENAME_PREFIX = "board-";
  var BOARD_SVG_FILENAME_SUFFIX = ".svg";
  var BOARD_SVG_BACKUP_SUFFIX = ".bak";
  var BOARD_QUARANTINE_SUFFIX = ".quarantine";
  var BOARD_TEMP_SUFFIX = ".tmp";
  var MAX_SAFE_INTEGER_DECIMAL_DIGITS = String(Number.MAX_SAFE_INTEGER).length;
  var MAX_GENERATED_BOARD_FILENAME_SUFFIX_BYTES = Math.max(1 + MAX_SAFE_INTEGER_DECIMAL_DIGITS + 1 + MAX_SAFE_INTEGER_DECIMAL_DIGITS + BOARD_QUARANTINE_SUFFIX.length, BOARD_SVG_BACKUP_SUFFIX.length + 1 + MAX_SAFE_INTEGER_DECIMAL_DIGITS + 1 + MAX_SAFE_INTEGER_DECIMAL_DIGITS + BOARD_TEMP_SUFFIX.length);
  var MAX_BOARD_SVG_FILENAME_BYTES = BOARD_FILENAME_MAX_BYTES - MAX_GENERATED_BOARD_FILENAME_SUFFIX_BYTES;
  function utf8ByteLength(value) {
    let byteLength = 0;
    for (let index = 0;index < value.length; index += 1) {
      const codePoint = value.codePointAt(index) || 0;
      if (codePoint > 65535)
        index += 1;
      if (codePoint <= 127) {
        byteLength += 1;
      } else if (codePoint <= 2047) {
        byteLength += 2;
      } else if (codePoint <= 65535) {
        byteLength += 3;
      } else {
        byteLength += 4;
      }
    }
    return byteLength;
  }
  function hasValidBoardFilenameByteLength(boardName) {
    return BOARD_SVG_FILENAME_PREFIX.length + utf8ByteLength(boardName) + BOARD_SVG_FILENAME_SUFFIX.length <= MAX_BOARD_SVG_FILENAME_BYTES;
  }
  function canonicalizeBoardName(boardName) {
    if (typeof boardName !== "string")
      return "";
    return boardName.normalize().toLowerCase().replace(BOARD_NAME_INVALID_RUN, "-").replace(BOARD_NAME_REPEATED_DASHES, "-").replace(BOARD_NAME_TRIMMED_DASHES, "");
  }
  function isValidBoardName(boardName) {
    return typeof boardName === "string" && boardName !== "" && canonicalizeBoardName(boardName) === boardName && hasValidBoardFilenameByteLength(boardName);
  }

  // client-data/js/board_page_state.js
  var DEFAULT_BOARD_STATE = Object.freeze({
    readonly: false,
    canEdit: true,
    canClear: false,
    canBan: false,
    canUnban: false,
    canGrantTemporaryModerator: false,
    canReport: true,
    canWrite: true
  });
  function normalizeRecentBoards(value) {
    if (!Array.isArray(value))
      return [];
    return value.filter((name) => typeof name === "string" && name !== "" && isValidBoardName(name));
  }

  // client-data/js/index.js
  function setupNamedBoardForm() {
    const form = document.getElementById("named-board-form");
    const input = document.getElementById("board");
    if (!(form instanceof HTMLFormElement))
      return;
    if (!(input instanceof HTMLInputElement))
      return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      input.value = canonicalizeBoardName(input.value);
      if (input.value === "") {
        input.reportValidity();
        return;
      }
      window.location.assign(new URL(`boards/${encodeURIComponent(input.value)}`, document.baseURI));
    });
  }
  function showRecentBoards() {
    const parent = document.getElementById("recent-boards");
    if (!parent)
      return;
    const ul = document.querySelector("#recent-boards ul");
    ul && parent.removeChild(ul);
    parent.classList.add("hidden");
    const storedBoardsText = localStorage.getItem("recent-boards");
    const recentBoards = normalizeRecentBoards(storedBoardsText ? JSON.parse(storedBoardsText) : []);
    if (recentBoards.length === 0)
      return;
    const list = document.createElement("ul");
    recentBoards.forEach((name) => {
      const listItem = document.createElement("li");
      const link = document.createElement("a");
      link.setAttribute("href", `boards/${encodeURIComponent(name)}`);
      link.textContent = name;
      listItem.appendChild(link);
      list.appendChild(listItem);
    });
    parent.appendChild(list);
    parent.classList.remove("hidden");
  }
  setupNamedBoardForm();
  window.addEventListener("pageshow", showRecentBoards);
})();
