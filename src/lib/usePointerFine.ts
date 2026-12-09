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
