"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const GithubGlobe = dynamic(() => import("@/components/fx/GithubGlobe"), { ssr: false });

/* Bottom of /services: a flat globe that starts loading only when you scroll near it. */
export default function GlobeSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="mt-20 md:mt-28" aria-label="Open to opportunities">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-line md:rounded-[2.25rem]">
        <div className="grid items-center gap-6 md:grid-cols-2">
          <div className="p-8 md:p-14">
            <p className="font-mono text-label uppercase">Open to opportunities</p>
            <h2 className="mt-4 text-[clamp(1.8rem,4vw,3.2rem)] leading-[1] font-black tracking-tight uppercase">
              Open to every opportunity
            </h2>
            <p className="mt-4 max-w-sm text-sm">A freelance project, a contract or a full-time role: tell me what you have in mind and I will reply with a clear next step.</p>
            <Link href="/#contact" className="cursor-hover mt-6 inline-flex rounded-full bg-accent px-7 py-3.5 font-mono text-xs tracking-[0.08em] text-on-accent uppercase">
              Start a project &#8599;
            </Link>
          </div>
          <div className="relative h-[340px] md:h-[520px]">{near && <GithubGlobe />}</div>
        </div>
      </div>
    </section>
  );
}
