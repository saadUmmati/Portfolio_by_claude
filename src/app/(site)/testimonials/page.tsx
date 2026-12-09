import type { Metadata } from "next";
import { Star } from "lucide-react";
import { testimonials, platformIcons } from "@/data/testimonials";
import SectionHeader from "@/components/kit/SectionHeader";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What clients and colleagues say about working together.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <div className="container-page py-10 sm:py-12 md:py-16">
      <SectionHeader index="00" label="Testimonials" title="Kind words" intro="What clients and colleagues have said about working together." />

      <ul className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
        {testimonials.map((t, i) => {
          const PlatformIcon = platformIcons[t.platform];
          return (
            <li key={i}>
              <Reveal delay={(i % 2) * 90} className="h-full">
                <figure className="flex h-full flex-col rounded-[1.75rem] bg-line p-7 transition-colors duration-700 hover:bg-accent/15 md:p-9">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-mono text-[11px] uppercase">
                      {PlatformIcon && <PlatformIcon size={14} />}
                      {t.platform}
                    </span>
                    <span className="flex text-accent-text" role="img" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} size={14} fill={j < t.rating ? "currentColor" : "none"} strokeWidth={j < t.rating ? 0 : 1.5} />
                      ))}
                    </span>
                  </div>
                  <blockquote className="mt-6 flex-1 text-lg leading-relaxed md:text-xl">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-xs font-semibold text-bg">{t.initials}</span>
                    <span>
                      <span className="block font-semibold">{t.name}</span>
                      <span className="block text-sm">{t.role}, {t.company}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
