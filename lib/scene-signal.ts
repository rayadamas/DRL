/**
 * Shared, mutable state between scroll-driven layouts and the WebGL background.
 * Read every frame by the canvas, so it is a plain object rather than React state.
 */
export const sceneSignal = {
  /** Spice dust opacity, 0 to 1. */
  dust: 1,
  /** 0 at rest, peaking at 1 during a transition between chapters. */
  warp: 0,
  globeScale: 1,
  /** How much of the dune horizon shows, 0 to 1. */
  dunes: 1,
};

export const SCENE_DEFAULTS = { ...sceneSignal };

export function setSceneSignal(next: Partial<typeof sceneSignal>) {
  Object.assign(sceneSignal, next);
}
