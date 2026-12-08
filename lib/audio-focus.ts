import { useSyncExternalStore } from "react";

/**
 * One sound at a time. A source claims focus when it starts making sound and
 * releases it when it stops; the others listen and step aside. The ambient
 * wind isn't an owner: it only fades while someone else holds focus.
 */
export type AudioOwner = "mix" | "reel";

/** The slot beside the Sound button that the now-playing pill renders into. */
export const AUDIO_DOCK_ID = "audio-dock";

let owner: AudioOwner | null = null;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((listener) => listener());

export function claimAudio(next: AudioOwner) {
  if (owner === next) return;
  owner = next;
  emit();
}

/** Gives up focus, but only if `from` still holds it. */
export function releaseAudio(from: AudioOwner) {
  if (owner !== from) return;
  owner = null;
  emit();
}

export function subscribeAudio(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getAudioOwner = () => owner;

export function useAudioOwner() {
  return useSyncExternalStore(subscribeAudio, getAudioOwner, () => null);
}
