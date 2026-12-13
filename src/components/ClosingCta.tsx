"use client";

import { useRef } from "react";
import Link from "next/link";
import { site } from "@/data/site";
import StretchText from "@/components/motion/StretchText";
import ImageTrail from "@/components/rb/ImageTrail/ImageTrail";
import { projects } from "@/data/projects";
import { useDesktopFx } from "@/lib/usePointerFine";

const TRAIL = projects.map((p) => p.image).filter((s): s is string => !!s);

// Big closing line before the contact form. The letters swell as the mouse passes over them (as before),
// and now project pictures also trail behind the mouse over the text (React Bits Image Trail, desktop only).
export default function ClosingCta() {
  const desktop = useDesktopFx();
  const wrap = useRef<HTMLDivElement>(null);

  // The trail listens on its own box, which sits behind the heading, so hand it the mouse position.
  const forward = (e: React.MouseEvent) => {
    const box = wrap.current?.querySelector<HTMLElement>(".content");
    box?.dispatchEvent(new MouseEvent("mousemove", { clientX: e.clientX, clientY: e.clientY }));
  };

  return (
    <section id="start" className="overflow-hidden px-5 py-20 md:px-12 md:py-32">
      <p className="flex items-center gap-2.5 font-mono text-label uppercase">
        <span className="inline-block h-2.5 w-2.5 bg-accent" />
        Got an AI product in mind?
      </p>
      <div ref={wrap} onMouseMove={desktop ? forward : undefined} className="relative isolate mt-6 w-fit max-w-full">
        {desktop && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            <ImageTrail items={TRAIL} size={40} aspectRatio={1.3} radius={0} threshold={38} lifetime={1.1} className="z-20! overflow-hidden!" />
          </div>
        )}
        <h2 className="relative z-10" aria-label="Let’s build.">
          <StretchText text="Let’s build." label="Let’s build." className="text-[clamp(3rem,11.5vw,11rem)] leading-[0.88] font-black uppercase" />
        </h2>
      </div>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/#contact" className="cursor-hover rounded-full bg-accent px-6 py-3.5 font-mono text-xs tracking-[0.08em] text-on-accent uppercase">Start a project &#8599;</Link>
        <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className="cursor-hover rounded-full bg-line px-6 py-3.5 font-mono text-xs tracking-[0.08em] uppercase">LinkedIn</a>
        <a href={site.socials.github} target="_blank" rel="noreferrer" className="cursor-hover rounded-full bg-line px-6 py-3.5 font-mono text-xs tracking-[0.08em] uppercase">GitHub</a>
      </div>
    </section>
  );
}
