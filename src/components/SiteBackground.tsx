"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useAfterIdle } from "@/lib/useAfterIdle";

const GridScan = dynamic(() => import("@/components/rb/GridScan/GridScan").then((m) => m.GridScan), { ssr: false });
import { useDesktopFx } from "@/lib/usePointerFine";

/* Background of the whole portfolio: React Bits Grid Scan, flat violet scan line on thin grid lines.
   Desktop only. Phones and tablets get the same grid as a still SVG (no WebGL, so no battery cost). */
export default function SiteBackground() {
  const desktop = useDesktopFx();
  const idle = useAfterIdle();
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    const read = () => setDark(root.classList.contains("dark"));
    read();
    const mo = new MutationObserver(read);
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {desktop ? idle && (
        <div className={`absolute -inset-3 blur-[2.5px] ${dark ? "opacity-[0.5]" : "opacity-[0.26]"}`}>
          <GridScan
            key={dark ? "dark" : "light"}
            linesColor={dark ? "#e2e8f0" : "#000000"}
            scanColor="#8b5cf6"
            lightMode={!dark}
            cells={9}
            lineThickness={1}
            depth={3}
            depthFade={0.3}
            glow={0}
            reflection={0}
            shading={0.35}
            points={false}
            scanDuration={3.2}
            scanDelay={2.4}
            trail={0.35}
            interactive={false}
            intro={false}
            dpr={1}
          />
        </div>
      ) : (
        <svg className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] text-ink opacity-[0.07] blur-[1.5px]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="site-grid" width="56" height="56" patternUnits="userSpaceOnUse">
              <path d="M56 0H0V56" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#site-grid)" />
        </svg>
      )}
    </div>
  );
}
