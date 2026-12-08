import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import SectionHeader from "@/components/kit/SectionHeader";
import ProjectsExplorer from "@/components/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Projects",
  description: "Real projects across on-device AI, computer vision, mobile, and full-stack web.",
  alternates: { canonical: "/projects" },
  openGraph: { title: `Projects - ${site.name}`, description: "Real projects across on-device AI, computer vision, mobile, and full-stack web.", url: "/projects" },
};

export default function ProjectsPage() {
  const cards = projects.map(({ slug, title, category, description, tags, image }) => ({ slug, title, category, description, tags, image }));
  return (
    <div className="container-page py-10 sm:py-12 md:py-16">
      <SectionHeader
        index="00"
        label="Projects"
        title="Things I’ve built"
        intro={`${projects.length} projects across on-device AI, computer vision, mobile and full-stack web. Open any of them for the story, the architecture and the code.`}
      />
      <ProjectsExplorer projects={cards} />

      <div className="mt-14 rounded-3xl bg-line p-6 text-center">
        <p className="text-sm">More projects and experiments live on GitHub.</p>
        <a
          href={site.socials.github}
          target="_blank"
          rel="noreferrer"
          className="cursor-hover mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text hover:underline"
        >
          github.com/saadummati <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  );
}
