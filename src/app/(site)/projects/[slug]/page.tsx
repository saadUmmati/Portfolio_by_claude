import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { projectStories } from "@/data/projectStories";
import { galleryFor } from "@/lib/projectGallery";
import { site } from "@/data/site";
import { breadcrumbLd } from "@/lib/breadcrumb";
import ProjectDetailClient from "./ProjectDetailClient";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  const ogTitle = `${project.title} - ${site.name}`;
  const images = project.image ? [{ url: project.image, alt: `${project.title}: ${project.category.toLowerCase()} project` }] : undefined;
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: ogTitle, description: project.description, type: "article", url: `/projects/${project.slug}`, images },
    twitter: { card: "summary_large_image", title: ogTitle, description: project.description, images: project.image ? [project.image] : undefined },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const nextP = projects[(index + 1) % projects.length];
  const story = projectStories[project.slug];
  const gallery = galleryFor(project.slug, story?.galleryCaptions);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.description,
    url: `${site.url}/projects/${project.slug}`,
    ...(project.href.includes("github.com") ? { codeRepository: project.href } : {}),
    image: project.image ? `${site.url}${project.image}` : undefined,
    keywords: project.tags.join(", "),
    genre: project.category,
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: "Projects", path: "/projects" }, { name: project.title, path: `/projects/${project.slug}` }])) }} />
      <ProjectDetailClient
        project={project}
        story={story}
        gallery={gallery}
        next={{ slug: nextP.slug, title: nextP.title, category: nextP.category, image: nextP.image }}
      />
    </>
  );
}
