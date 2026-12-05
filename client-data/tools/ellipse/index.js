import { ellipseCenter, ellipseRadius } from "../shape_geometry.js";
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
  toolId: "ellipse",
  secondary: {
    name: "Circle",
    icon: "icon-circle.svg",
    constrain: constrainEqualSpanToBoard,
    duringDrag: true,
  },
  uidPrefix: "e",
  applyShapeGeometry: (shape, data) => {
    const ellipse = /** @type {SVGEllipseElement} */ (shape);
    const x = data.x ?? data.x2;
    const y = data.y ?? data.y2;
    ellipse.setAttribute("cx", String(ellipseCenter(x, data.x2)));
    ellipse.setAttribute("cy", String(ellipseCenter(y, data.y2)));
    ellipse.setAttribute("rx", String(ellipseRadius(x, data.x2)));
    ellipse.setAttribute("ry", String(ellipseRadius(y, data.y2)));
  },
});
