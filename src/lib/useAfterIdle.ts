"use client";

import { useEffect, useState } from "react";

/** false while the page is still loading, true once the browser is idle (or after `timeout` ms at the latest).
    Used to load heavy visual effects AFTER the page is usable, so they never delay the first paint or the first tap. */
export function useAfterIdle(timeout = 1800) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const go = () => setReady(true);
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(go, { timeout });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(go, Math.min(timeout, 1200));
    return () => window.clearTimeout(t);
  }, [timeout]);
  return ready;
}
