"use client";

import { useSyncExternalStore } from "react";

// true on desktop-class devices (a real mouse, a wide screen) and when motion is allowed.
// Everything heavy (WebGL backgrounds, custom cursors) is gated by this so phones stay fast.
const QUERY = "(hover: hover) and (pointer: fine) and (min-width: 1024px)";
const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  const a = window.matchMedia(QUERY);
  const b = window.matchMedia(REDUCED);
  a.addEventListener("change", cb);
  b.addEventListener("change", cb);
  return () => {
    a.removeEventListener("change", cb);
    b.removeEventListener("change", cb);
  };
}

const snapshot = () => window.matchMedia(QUERY).matches && !window.matchMedia(REDUCED).matches;

export function useDesktopFx() {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}

// wide screens only (the Dock shows from 1024px up); unlike useDesktopFx this does not care about the mouse or reduced motion
const WIDE = "(min-width: 1024px)";
function subscribeWide(cb: () => void) {
  const m = window.matchMedia(WIDE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}
export const useWideScreen = () => useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => false);
