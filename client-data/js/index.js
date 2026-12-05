import { canonicalizeBoardName } from "./board_name.js";
import { normalizeRecentBoards } from "./board_page_state.js";

function setupNamedBoardForm() {
  const form = document.getElementById("named-board-form");
  const input = document.getElementById("board");
  if (!(form instanceof HTMLFormElement)) return;
  if (!(input instanceof HTMLInputElement)) return;

  form.addEventListener("submit", (event) => {
    // Dopame windows do not run the browser's default form navigation, so
    // navigate explicitly instead of relying on the GET form submission.
    event.preventDefault();
    input.value = canonicalizeBoardName(input.value);
    if (input.value === "") {
      input.reportValidity();
      return;
    }
    window.location.assign(
      new URL(`boards/${encodeURIComponent(input.value)}`, document.baseURI),
    );
  });
}

function showRecentBoards() {
  const parent = document.getElementById("recent-boards");
  if (!parent) return;
  const ul = document.querySelector("#recent-boards ul");
  ul && parent.removeChild(ul);
  parent.classList.add("hidden");

  const storedBoardsText = localStorage.getItem("recent-boards");
  const recentBoards = normalizeRecentBoards(
    storedBoardsText ? JSON.parse(storedBoardsText) : [],
  );
  if (recentBoards.length === 0) return;

  const list = document.createElement("ul");

  recentBoards.forEach(
    /** @param {string} name */
    (name) => {
      const listItem = document.createElement("li");
      const link = document.createElement("a");
      link.setAttribute("href", `boards/${encodeURIComponent(name)}`);
      link.textContent = name;
      listItem.appendChild(link);
      list.appendChild(listItem);
    },
  );

  parent.appendChild(list);
  parent.classList.remove("hidden");
}

setupNamedBoardForm();
window.addEventListener("pageshow", showRecentBoards);
