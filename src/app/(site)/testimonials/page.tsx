import type { Metadata } from "next";
import Link from "next/link";
import { testimonials, testimonialWho } from "@/data/testimonials";
import SectionHeader from "@/components/kit/SectionHeader";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What clients say about working with me on AI, automation and mobile projects, each linked to the project it is about.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <div className="container-page py-10 sm:py-12 md:py-16">
      <SectionHeader index="00" label="Testimonials" title="Kind words" intro="What clients and colleagues have said about working together." />

      <ul className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
        {testimonials.map((t, i) => {
          return (
            <li key={i}>
              <Reveal delay={(i % 2) * 90} className="h-full">
                <figure className="flex h-full flex-col rounded-[1.75rem] bg-line p-7 transition-colors duration-700 hover:bg-accent/15 md:p-9">
                  <Link href={`/projects/${t.projectSlug}`} className="cursor-hover w-fit rounded-full bg-line px-3 py-1 font-mono text-[11px] uppercase transition-colors duration-500 hover:bg-accent hover:text-on-accent">
                    {t.project} &#8599;
                  </Link>
                  <blockquote className="mt-6 flex-1 text-lg leading-relaxed md:text-xl">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-xs font-semibold text-bg">{t.initials}</span>
                    <span>
                      <span className="block font-semibold">{t.name}</span>
                      {testimonialWho(t) && <span className="block text-sm">{testimonialWho(t)}</span>}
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
