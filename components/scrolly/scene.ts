import {
  SCENE_DEFAULTS,
  sceneSignal,
  setSceneSignal,
} from "@/lib/scene-signal";

export type Scene = { dust: number; globeScale: number; dunes: number };

const WARP_MS = 1100;
let frame = 0;

/**
 * Moves the background to a chapter's look. `dive` adds a camera push while it
 * changes; leave it off for small shifts between steps of the same chapter.
 */
export function applyScene(next: Partial<Scene>, reduced: boolean, dive = true) {
  const target = {
    dust: next.dust ?? SCENE_DEFAULTS.dust,
    globeScale: next.globeScale ?? SCENE_DEFAULTS.globeScale,
    dunes: next.dunes ?? SCENE_DEFAULTS.dunes,
  };
  if (
    target.dust === sceneSignal.dust &&
    target.globeScale === sceneSignal.globeScale &&
    target.dunes === sceneSignal.dunes
  ) {
    return;
  }
  setSceneSignal(target);
  if (reduced || !dive) return;

  cancelAnimationFrame(frame);
  const start = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / WARP_MS);
    setSceneSignal({ warp: Math.sin(Math.PI * p) });
    if (p < 1) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
}

export function resetScene() {
  cancelAnimationFrame(frame);
  setSceneSignal({ ...SCENE_DEFAULTS });
}
