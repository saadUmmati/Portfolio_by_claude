"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useAfterIdle } from "@/lib/useAfterIdle";

const TargetCursor = dynamic(() => import("@/components/rb/TargetCursor/TargetCursor"), { ssr: false });
import { useDesktopFx } from "@/lib/usePointerFine";

type Mode = "target" | "hero" | "own";

/* One cursor for the whole site.
   - Everywhere: React Bits Target Cursor (it locks onto links, buttons and inputs).
   - Hero section: the Hero wraps itself in a Swarm Cursor, so the target cursor steps aside there.
   - Elements marked data-cursor="own" (for example the Stay in the loop box) bring their own pointer.
   Desktop mice only: phones and tablets keep the normal touch behaviour. */
export default function CursorManager() {
  const desktop = useDesktopFx();
  const idle = useAfterIdle();
  const [mode, setMode] = useState<Mode>("target");

  useEffect(() => {
    if (!desktop) return;
    const onMove = (e: PointerEvent) => {
      const el = e.target as Element | null;
      const zone = el?.closest?.("[data-cursor]")?.getAttribute("data-cursor");
      setMode(zone === "hero" ? "hero" : zone === "own" ? "own" : "target");
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [desktop]);

  if (!desktop || !idle || mode !== "target") return null;
  return (
    <TargetCursor
      targetSelector="a, button, input, textarea, select, summary, [role='button'], .cursor-hover"
      cursorColor="#e2e8f0"
      cursorColorOnTarget="#8b5cf6"
      size={34}
      cornerSize={11}
      thickness={2}
      dotSize={4}
      spinDuration={3}
      hoverDuration={0.35}
      showLabel={false}
    />
  );
}
