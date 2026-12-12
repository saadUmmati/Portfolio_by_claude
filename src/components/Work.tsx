"use client";

import Link from "next/link";
import { projects, homeProjectSlugs } from "@/data/projects";
import SectionHeader from "@/components/kit/SectionHeader";
import ProjectCard from "@/components/ProjectCard";

/* Selected work: every project is a card that shows only its name. On hover (or the first tap on a phone)
   the picture appears through a pixel transition (React Bits Pixel Transition). */
export default function Work() {
  return (
    <section id="work" className="scroll-mt-20 pt-20 md:pt-32">
      <div className="container-page flex items-end justify-between gap-8 pb-10 md:pb-16">
        <SectionHeader index="01" label="Selected work" title="Things I’ve built" />
        <Link href="/projects" className="cursor-hover hidden shrink-0 font-mono text-label uppercase underline underline-offset-4 md:block">
          All {projects.length} projects &#8594;
        </Link>
      </div>

      <div className="container-page">
        <ul className="grid gap-5 md:grid-cols-2 md:gap-6">
          {homeProjectSlugs.map((slug) => projects.find((p) => p.slug === slug)!).map((p, i) => (
            <li key={p.slug}>
              <ProjectCard slug={p.slug} title={p.title} category={p.category} tags={p.tags} image={p.image} index={i} priority={i < 2} />
            </li>
          ))}
        </ul>
        <div className="pt-8 pb-6 md:pb-10">
          <Link href="/projects" className="cursor-hover glass inline-flex items-center gap-3 rounded-full px-7 py-3.5 font-mono text-xs tracking-[0.1em] uppercase transition-colors duration-500 hover:bg-accent hover:text-on-accent">
            All {projects.length} projects &#8594;
          </Link>
        </div>
      </div>
    </section>
  );
}
