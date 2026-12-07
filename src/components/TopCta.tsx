"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import GlassSurface from "@/components/rb/GlassSurface/GlassSurface";
import SpecularButton from "@/components/rb/SpecularButton/SpecularButton";
import "@/lib/motion";

const KEY = "saad:cta-pos";

/* "Got an AI product in mind?" as a floating glass bar at the top. On desktop you can drag it anywhere (it stays
   where you drop it, even after a refresh; double-click puts it back). On phones it stays put at the top. */
export default function TopCta() {
  const router = useRouter();
  const bounds = useRef<HTMLDivElement>(null);
  const node = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = node.current, b = bounds.current;
    if (!el || !b) return;
    if (!window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches) return;
    try {
      const p = JSON.parse(localStorage.getItem(KEY) || "null");
      if (p) gsap.set(el, { x: p.x, y: p.y });
    } catch {}
    const [d] = Draggable.create(el, {
      type: "x,y",
      bounds: b,
      edgeResistance: 0.9,
      cursor: "grab",
      activeCursor: "grabbing",
      onDragEnd() { try { localStorage.setItem(KEY, JSON.stringify({ x: this.x, y: this.y })); } catch {} },
    });
    const reset = () => { gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: "power3.inOut", onUpdate: () => d.update() }); try { localStorage.removeItem(KEY); } catch {} };
    el.addEventListener("dblclick", reset);
    return () => { el.removeEventListener("dblclick", reset); d.kill(); };
  }, []);

  return (
    <div ref={bounds} className="pointer-events-none fixed inset-0 z-[70]">
      <div className="flex justify-center pt-3 md:pt-5">
        <div ref={node} className="pointer-events-auto" title="Drag me anywhere. Double-click to reset.">
          <GlassSurface width="fit-content" height={64} borderRadius={32} blur={14} displace={0.6} distortionScale={-110} brightness={55} opacity={0.9} backgroundOpacity={0.06}>
            <div className="flex items-center gap-4 py-2 pr-2 pl-6 sm:gap-6">
              <span className="hidden text-[15px] whitespace-nowrap sm:inline">Got an AI product in mind?</span>
              <SpecularButton
                size="md"
                radius={22}
                tint="#8b5cf6"
                tintOpacity={0.05}
                lineColor="#e2e8f0"
                baseColor="#8b5cf6"
                textColor="var(--ink)"
                onClick={() => router.push("/#contact")}
              >
                Start a project
              </SpecularButton>
            </div>
          </GlassSurface>
        </div>
      </div>
    </div>
  );
}
