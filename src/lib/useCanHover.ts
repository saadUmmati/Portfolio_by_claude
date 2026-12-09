"use client";

import { useSyncExternalStore } from "react";

// true when the device has a real hover (mouse). Touch phones and tablets return false.
function subscribe(cb: () => void) {
  const m = window.matchMedia("(hover: hover)");
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}
export const useCanHover = () => useSyncExternalStore(subscribe, () => window.matchMedia("(hover: hover)").matches, () => true);
