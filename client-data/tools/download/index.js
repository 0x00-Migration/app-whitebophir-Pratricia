/**
 *                        WHITEBOPHIR
 *********************************************************
 * @licstart  The following is the entire license notice for the
 *  JavaScript code in this page.
 *
 * Copyright (C) 2020  Ophir LOJKINE
 *
 *
 * The JavaScript code in this page is free software: you can
 * redistribute it and/or modify it under the terms of the GNU
 * General Public License (GNU GPL) as published by the Free Software
 * Foundation, either version 3 of the License, or (at your option)
 * any later version.  The code is distributed WITHOUT ANY WARRANTY;
 * without even the implied warranty of MERCHANTABILITY or FITNESS
 * FOR A PARTICULAR PURPOSE.  See the GNU GPL for more details.
 *
 * As additional permission under GNU GPL version 3 section 7, you
 * may distribute non-source (e.g., minimized or compacted) forms of
 * that code without the copy of the GNU GPL normally required by
 * section 4, provided you include this license notice and a URL
 * through which recipients can access the Corresponding Source.
 *
 * @licend
 */
import { boardSvgText, downloadBoardSvg } from "../../js/board_export.js";
/** @import { ToolBootContext } from "../../../types/app-runtime" */
/** @typedef {ReturnType<typeof boot>} DownloadToolState */
/** @param {ToolBootContext} ctx */
export function boot(ctx) {
  return ctx.runtime;
}

/**
 * Dopame apps write the exported file into the shared Downloads folder. In an
 * ordinary browser acde:fs is unavailable, so fall back to the upstream blob
 * download.
 * @param {DownloadToolState} state
 */
export function onstart(state) {
  const text = boardSvgText(state);
  if (text === null) return;
  const name = state.identity.boardName.replace(/[\\/:*?"<>|]/g, "_");
  import("acde:fs")
    .then((module) =>
      module.fs.writeFile("downloads", `${name}.svg`, text, {
        create: "always",
      }),
    )
    .catch(() => downloadBoardSvg(state));
}

export function draw() {}
