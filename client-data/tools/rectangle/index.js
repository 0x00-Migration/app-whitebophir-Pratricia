import {
  constrainEqualSpanToBoard,
  createShapeToolBoot,
} from "../shape_tool.js";

export {
  cancelShapeToolTouchGesture as cancelTouchGesture,
  quitShapeTool as onquit,
  disconnectShapeTool as onSocketDisconnect,
  rejectShapeMutation as onMutationRejected,
  shapeToolMessage as onMessage,
  drawShapeTool as draw,
  moveShapeTool as move,
  pressShapeTool as press,
  releaseShapeTool as release,
} from "../shape_tool.js";

export const boot = createShapeToolBoot({
  toolId: "rectangle",
  secondary: {
    name: "Square",
    icon: "icon-square.svg",
    constrain: constrainEqualSpanToBoard,
  },
  uidPrefix: "r",
  applyShapeGeometry: (rect, data) => {
    const rectangle = /** @type {SVGRectElement} */ (rect);
    const x = data.x ?? data.x2;
    const y = data.y ?? data.y2;
    rectangle.setAttribute("x", String(Math.min(data.x2, x)));
    rectangle.setAttribute("y", String(Math.min(data.y2, y)));
    rectangle.setAttribute("width", String(Math.abs(data.x2 - x)));
    rectangle.setAttribute("height", String(Math.abs(data.y2 - y)));
  },
});
