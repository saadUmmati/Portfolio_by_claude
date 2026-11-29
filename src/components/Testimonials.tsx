"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";
import { Star } from "lucide-react";
import { testimonials, platformIcons } from "@/data/testimonials";
import SectionHeader from "@/components/kit/SectionHeader";
import { prefersReducedMotion } from "@/lib/motion";
import "@/lib/motion";

const SPEED = 30; // px per second of idle drift
// Colours for the monogram panels (used when a client has no photo): all from the palette.
const PANELS = ["bg-accent text-on-accent", "bg-paper text-black", "bg-line text-paper", "bg-black text-accent-text"];

/* Each review = picture + big name + quote, in an endless row that drifts by itself. The card in the middle is
   fully lit and the ones toward the edges fade back. Grab the row (mouse or finger) to fling it either way;
   a "DRAG" bubble follows the cursor, and arrow buttons work for keyboards. */
export default function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const proxy = useRef<HTMLDivElement>(null);
  const api = useRef<{ nudge: (dx: number) => void } | null>(null);

  useGSAP(
    () => {
      const w = wrap.current, t = track.current, b = bubble.current, p = proxy.current;
      if (!w || !t || !b || !p) return;
      const s = { x: 0 };
      let hold = false, dragging = false;
      const half = () => t.scrollWidth / 2;
      const cards = Array.from(t.querySelectorAll<HTMLElement>("[data-card]"));
      const fade = () => {
        const wb = w.getBoundingClientRect();
        const mid = wb.left + wb.width / 2;
        cards.forEach((c) => {
          const r = c.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - mid) / (wb.width * 0.6);
          c.style.opacity = String(Math.max(0.2, 1 - d));
        });
      };
      const apply = () => { s.x = gsap.utils.wrap(-half(), 0, s.x); gsap.set(t, { x: s.x }); fade(); };
      const drift = prefersReducedMotion() ? 0 : SPEED;
      const tick = (_: number, dt: number) => { if (drift && !hold && !dragging) { s.x -= (drift * dt) / 1000; apply(); } };
      gsap.ticker.add(tick);
      apply();

      const [d] = Draggable.create(p, {
        trigger: w,
        type: "x",
        inertia: true,
        onPress() { dragging = true; gsap.to(b, { scale: 0.75, duration: 0.3 }); w.style.cursor = "grabbing"; },
        onDrag() { s.x += this.deltaX; apply(); },
        onThrowUpdate() { s.x += this.deltaX; apply(); },
        onRelease() { gsap.to(b, { scale: 1, duration: 0.3 }); w.style.cursor = "grab"; gsap.delayedCall(0.8, () => (dragging = false)); },
      });
      api.current = { nudge: (dx) => gsap.to(s, { x: s.x + dx, duration: 0.9, ease: "power3.out", onUpdate: apply }) };

      const fine = window.matchMedia("(pointer: fine)").matches;
      const enter = () => { hold = true; if (fine) gsap.to(b, { autoAlpha: 1, scale: 1, duration: 0.45 }); };
      const leave = () => { hold = false; gsap.to(b, { autoAlpha: 0, scale: 0.3, duration: 0.45 }); };
      const qx = gsap.quickTo(b, "x", { duration: 0.4 }), qy = gsap.quickTo(b, "y", { duration: 0.4 });
      const move = (e: MouseEvent) => { const r = w.getBoundingClientRect(); qx(e.clientX - r.left); qy(e.clientY - r.top); };
      w.addEventListener("mouseenter", enter); w.addEventListener("mouseleave", leave); w.addEventListener("mousemove", move);
      window.addEventListener("resize", fade);
      return () => {
        gsap.ticker.remove(tick); d.kill();
        w.removeEventListener("mouseenter", enter); w.removeEventListener("mouseleave", leave); w.removeEventListener("mousemove", move);
        window.removeEventListener("resize", fade);
      };
    },
    { scope: root }
  );

  return (
    <section ref={root} id="testimonials" className="py-20 md:py-32">
      <div className="container-page mb-12 flex items-end justify-between gap-8 md:mb-16">
        <SectionHeader index="08" label="Testimonials" title="Don’t take my word for it." />
        <div className="flex shrink-0 items-center gap-2">
          <button onClick={() => api.current?.nudge(520)} aria-label="Previous testimonials" className="cursor-hover rounded-full bg-line px-4 py-2.5 font-mono text-xs transition-colors duration-500 hover:bg-accent hover:text-on-accent">&#8592;</button>
          <button onClick={() => api.current?.nudge(-520)} aria-label="Next testimonials" className="cursor-hover rounded-full bg-line px-4 py-2.5 font-mono text-xs transition-colors duration-500 hover:bg-accent hover:text-on-accent">&#8594;</button>
          <Link href="/testimonials" className="cursor-hover ml-3 hidden font-mono text-label uppercase underline underline-offset-4 md:block">All &#8594;</Link>
        </div>
      </div>

      <div ref={wrap} className="relative cursor-grab overflow-hidden">
        <div ref={track} className="flex w-max select-none">
          {[0, 1].map((copy) =>
            testimonials.map((t, i) => {
              const PlatformIcon = platformIcons[t.platform];
              return (
                <figure
                  key={`${copy}-${t.name}-${t.platform}`}
                  data-card
                  aria-hidden={copy === 1 || undefined}
                  className="mr-10 flex w-[min(90vw,46rem)] shrink-0 items-start gap-5 md:mr-20 md:gap-9"
                >
                  <div className={`relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl sm:h-44 sm:w-44 md:h-52 md:w-52 ${t.image ? "bg-line" : PANELS[i % PANELS.length]}`}>
                    {t.image ? (
                      <Image src={t.image} alt={`${t.name}`} fill sizes="208px" quality={90} className="object-cover" />
                    ) : (
                      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-[clamp(3rem,9vw,6rem)] font-black" style={{ fontVariationSettings: "'wdth' 110" }}>
                        {t.initials}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 pt-1">
                    <p className="text-[clamp(1.6rem,3.2vw,2.6rem)] leading-none font-bold tracking-tight uppercase">{t.name}</p>
                    <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase">
                      <span>{t.role}, {t.company}</span>
                      <span className="flex items-center gap-1.5 text-accent-text">
                        {PlatformIcon && <PlatformIcon size={12} />}
                        {t.platform}
                        <span className="flex" aria-label={`${t.rating} out of 5 stars`}>
                          {Array.from({ length: 5 }).map((_, j) => (
                            <Star key={j} size={11} fill={j < t.rating ? "currentColor" : "none"} strokeWidth={j < t.rating ? 0 : 1.5} />
                          ))}
                        </span>
                      </span>
                    </p>
                    <blockquote className="mt-5 text-[15px] leading-relaxed md:text-base">&ldquo;{t.quote}&rdquo;</blockquote>
                  </div>
                </figure>
              );
            })
          )}
        </div>
        <div ref={proxy} aria-hidden="true" className="pointer-events-none absolute h-0 w-0 opacity-0" />
        <div ref={bubble} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-10 -mt-11 -ml-11 flex h-[88px] w-[88px] items-center justify-center rounded-full bg-accent font-mono text-xs tracking-[0.1em] text-on-accent opacity-0">
          DRAG
        </div>
      </div>
    </section>
  );
}
