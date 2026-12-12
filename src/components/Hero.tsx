"use client";

import dynamic from "next/dynamic";
import Hero3D from "@/components/hero/Hero3D";
import HeroIntro from "@/components/hero/HeroIntro";
import Work from "@/components/Work";
import { useDesktopFx } from "@/lib/usePointerFine";
import { useAfterIdle } from "@/lib/useAfterIdle";

// The swarm cursor (WebGL) loads only on desktop and only after the page is idle.
const SwarmCursor = dynamic(() => import("@/components/rb/SwarmCursor/SwarmCursor"), { ssr: false });

// Home page opening: 3D hero (with the Swarm Cursor, hero only) -> violet statement -> selected work.
export default function Hero() {
  const desktop = useDesktopFx();
  const idle = useAfterIdle();
  const swarm = desktop && idle;
  return (
    <>
      <div data-cursor="hero" className={`relative h-svh min-h-[640px] ${swarm ? "cursor-none [&_*]:cursor-none" : ""}`}>
        <Hero3D />
        {swarm && (
          <SwarmCursor
            className="swarm-hero pointer-events-none absolute! inset-0"
            enabled
            hideCursor={false}
            count={700}
            size={2.4}
            color="#e2e8f0"
            accentColor="#8b5cf6"
            clickEffect="burst"
            idle="roam"
          />
        )}
      </div>
      <HeroIntro />
      <Work />
    </>
  );
}
