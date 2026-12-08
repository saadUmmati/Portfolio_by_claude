"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { display } from "@/components/hero/fonts";

export interface ProjectCard {
  slug: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image?: string;
}

// /projects list: category filter pills + big soft picture cards (same language as the home Work section).
export default function ProjectsExplorer({ projects }: { projects: ProjectCard[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={`cursor-hover rounded-full px-4 py-2 font-mono text-label uppercase transition-colors duration-500 ${
              filter === c ? "bg-accent text-on-accent" : "bg-line hover:bg-ink hover:text-bg"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-5 md:grid-cols-2 md:gap-6">
        {list.map((p, i) => (
          <li key={p.slug}>
            <Link
              href={`/projects/${p.slug}`}
              aria-label={`${p.title}: view project`}
              className="cursor-hover group relative block aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-line md:rounded-[2.25rem]"
            >
              {p.image && (
                <Image
                  src={p.image}
                  alt={`${p.title}: ${p.category.toLowerCase()} project`}
                  fill
                  quality={90}
                  priority={i < 2}
                  sizes="(min-width: 768px) 580px, 100vw"
                  className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                />
              )}
              <span aria-hidden="true" className="absolute inset-0 bg-black/40 transition-colors duration-700 group-hover:bg-black/20" />
              <span className="absolute top-5 left-5 font-mono text-label text-paper uppercase md:top-7 md:left-7">{p.category}</span>
              <span className={`${display.className} absolute bottom-16 left-5 max-w-[88%] text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[0.98] font-black text-paper uppercase md:left-7`}>
                {p.title}
              </span>
              <span className="absolute bottom-5 left-5 flex flex-wrap gap-2 md:left-7">
                {p.tags.slice(0, 3).map((t) => (
                  <span key={t} className="glass rounded-full px-3 py-1 font-mono text-[11px] text-paper uppercase">
                    {t}
                  </span>
                ))}
              </span>
              <span className="glass absolute right-5 bottom-5 flex h-10 w-10 items-center justify-center rounded-full text-paper transition-colors duration-700 group-hover:bg-accent group-hover:text-on-accent md:right-7">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
