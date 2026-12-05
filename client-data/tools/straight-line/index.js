import { createShapeToolBoot } from "../shape_tool.js";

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
  toolId: "straight-line",
  secondary: {
    name: "Straight line",
    icon: "icon-straight.svg",
    constrain(state, start, x, y) {
      const dx = x - start.x;
      const dy = y - start.y;
      const step = Math.PI / 8;
      const angle = Math.round(Math.atan2(dy, dx) / step) * step;
      const length = Math.hypot(dy, dx);
      state.endX = state.coordinates.toBoardCoordinate(
        start.x + length * Math.cos(angle),
      );
      state.endY = state.coordinates.toBoardCoordinate(
        start.y + length * Math.sin(angle),
      );
    },
  },
  uidPrefix: "s",
  applyShapeGeometry: (shape, data) => {
    const line = /** @type {SVGLineElement} */ (shape);
    if (typeof data.x === "number" && typeof data.y === "number") {
      line.setAttribute("x1", String(data.x));
      line.setAttribute("y1", String(data.y));
    }
    line.setAttribute("x2", String(data.x2));
    line.setAttribute("y2", String(data.y2));
  },
});
