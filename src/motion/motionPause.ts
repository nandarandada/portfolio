import { useSyncExternalStore } from 'react';

/*
 * One switch for the site's looping motion (the Work thumbnails and the FROSA film): a visitor
 * can stop it without changing the system setting (WCAG 2.2.2). The choice is remembered in this
 * browser; reduced motion stops the same motion anyway.
 */
const KEY = 'frosa-motion-paused';
const listeners = new Set<() => void>();

let paused = (() => {
  try {
    return localStorage.getItem(KEY) === 'true';
  } catch {
    return false;
  }
})();

export function setMotionPaused(next: boolean) {
  paused = next;
  try {
    localStorage.setItem(KEY, String(next));
  } catch {
    // storage unavailable (private window): the choice lasts for this visit
  }
  listeners.forEach((listener) => listener());
}

export const isMotionPaused = () => paused;

export function subscribeMotionPaused(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useMotionPaused() {
  return useSyncExternalStore(subscribeMotionPaused, isMotionPaused, () => false);
}
