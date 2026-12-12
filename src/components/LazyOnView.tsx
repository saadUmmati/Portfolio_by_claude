"use client";

import { useEffect, useRef, useState } from "react";

/* Mounts its children only when the visitor scrolls near them. Until then a placeholder of the same height
   (and the #id, which stays on this wrapper, so jumps like "Contact" in the Dock still work) holds the place. */
export default function LazyOnView({ id, minHeight = 800, margin = 900, children }: { id?: string; minHeight?: number; margin?: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || mounted) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setMounted(true);
        io.disconnect();
      }
    }, { rootMargin: `${margin}px 0px` });
    io.observe(el);
    return () => io.disconnect();
  }, [mounted, margin]);

  return (
    <div ref={ref} id={id} className="scroll-mt-28" style={mounted ? undefined : { minHeight }}>
      {mounted ? children : null}
    </div>
  );
}
