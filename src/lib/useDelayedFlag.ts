"use client";

import { useEffect, useState } from "react";

/** true only after `flag` has been true for `ms` (so a fast request never flashes a loader). */
export function useDelayedFlag(flag: boolean, ms = 900) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!flag) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset when the task ends
      setOn(false);
      return;
    }
    const id = window.setTimeout(() => setOn(true), ms);
    return () => window.clearTimeout(id);
  }, [flag, ms]);
  return on;
}
