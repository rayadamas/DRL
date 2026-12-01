/**
 * Shared, mutable state between the /immersive stage and the WebGL background.
 * Read every frame by the canvas, so it is a plain object rather than React state.
 */
export const immersiveSignal = {
  active: false,
  /** 0 at rest, peaking at 1 halfway through a fly-through between sections. */
  warp: 0,
};

export function setStageSignal(next: Partial<typeof immersiveSignal>) {
  Object.assign(immersiveSignal, next);
}
