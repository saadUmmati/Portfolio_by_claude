"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

// Renders full-screen overlays on <body>, so no parent transform can trap them.
export default function Portal({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- body only exists in the browser
    setReady(true);
  }, []);
  return ready ? createPortal(children, document.body) : null;
}
