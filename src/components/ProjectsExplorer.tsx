"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/ProjectCard";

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
            <ProjectCard slug={p.slug} title={p.title} category={p.category} tags={p.tags} image={p.image} index={i} priority={i < 2} />
          </li>
        ))}
      </ul>
    </>
  );
}
