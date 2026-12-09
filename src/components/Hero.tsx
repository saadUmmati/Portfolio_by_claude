"use client";

import Hero3D from "@/components/hero/Hero3D";
import HeroIntro from "@/components/hero/HeroIntro";
import Work from "@/components/Work";
import SwarmCursor from "@/components/rb/SwarmCursor/SwarmCursor";
import { useDesktopFx } from "@/lib/usePointerFine";

// Home page opening: 3D hero (with the Swarm Cursor, hero only) -> violet statement -> selected work.
export default function Hero() {
  const desktop = useDesktopFx();
  return (
    <>
      <SwarmCursor
        data-cursor="hero"
        className="swarm-hero h-svh min-h-[640px]"
        enabled={desktop}
        hideCursor={desktop}
        count={700}
        size={2.4}
        color="#e2e8f0"
        accentColor="#8b5cf6"
        clickEffect="burst"
        idle="roam"
      >
        <Hero3D />
      </SwarmCursor>
      <HeroIntro />
      <Work />
    </>
  );
}
