"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowUpRight, ArrowLeft, Play, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "@/data/projects";
import type { ProjectStory } from "@/data/projectStories";

import { useDelayedFlag } from "@/lib/useDelayedFlag";
import ArchitectureFlow from "@/components/ArchitectureFlow";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import ProjectGallery, { type GalleryItem } from "@/components/ProjectGallery";
import { display } from "@/components/hero/fonts";

// Only needed after the visitor presses "Explain this project", so they load on demand.
const ReactMarkdown = dynamic(() => import("react-markdown"), { ssr: false });
const AiThinking = dynamic(() => import("@/components/AiThinking"), { ssr: false });
const MultiStepLoader = dynamic(() => import("@/components/fx/MultiStepLoader"), { ssr: false });

interface NextProject {
  slug: string;
  title: string;
  category: string;
  image?: string;
}

function Block({ n, label, children }: { n: string; label: string; children: React.ReactNode }) {
  return (
    <section className="mt-14 first:mt-0 md:mt-20">
      <p className="flex items-center gap-3 font-mono text-label uppercase">
        <span>{n}</span>
        <span className="h-px w-10 bg-ink" />
        <span>{label}</span>
      </p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function ProjectDetailClient({
  project,
  story,
  gallery,
  next,
}: {
  project: Project;
  story?: ProjectStory;
  gallery: GalleryItem[];
  next: NextProject;
}) {
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);
  const slow = useDelayedFlag(loading, 900);

  async function handleExplain() {
    if (loading) return;
    setLoading(true);
    setExplanation(null);
    try {
      const res = await fetch("/api/explain-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: project.title,
          description: project.description,
          longDescription: project.longDescription,
          tags: project.tags,
          code: project.codeSnippet.code,
        }),
      });
      const data = await res.json();
      setExplanation(data.explanation);
    } catch {
      setExplanation("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const story3 = story
    ? [
        { label: "The problem", text: story.problem },
        { label: "My approach", text: story.approach },
        { label: "The result", text: story.result },
      ]
    : [];
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <div className="container-page py-8 sm:py-10 md:py-14">
      {slow && <MultiStepLoader open title="Explaining this project" steps={["Opening the project notes", "Reading the code idea", "Picking the parts that matter", "Writing it in plain words"]} />}
      <Link href="/projects" className="cursor-hover inline-flex items-center gap-1.5 font-mono text-label uppercase underline-offset-4 hover:underline">
        <ArrowLeft size={14} /> All projects
      </Link>

      {/* Hero picture */}
      <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] bg-line sm:aspect-[16/9] md:rounded-[2.25rem]">
        {project.image && (
          <Image
            src={project.image}
            alt={`${project.title}: ${project.category.toLowerCase()} project`}
            fill
            priority
            quality={90}
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="hero-zoom object-cover"
          />
        )}
      </div>

      {/* Title */}
      <div className="mt-8 md:mt-12">
        <p className="font-mono text-label uppercase">{project.category}</p>
        <h1 className={`${display.className} mt-4 max-w-5xl text-[clamp(2.25rem,6vw,5rem)] leading-[0.98] font-black tracking-tight uppercase`}>
          {project.title}
        </h1>
        <p className="text-body mt-6 max-w-2xl">{project.description}</p>
      </div>

      <div className="mt-12 flex flex-col gap-10 lg:mt-16 lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
        {/* Side column: stays in view on desktop */}
        <aside className="order-first lg:order-last lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl bg-line p-6">
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase opacity-70">Category</dt>
                <dd className="mt-1">{project.category}</dd>
              </div>
              {story?.status && (
                <div>
                  <dt className="font-mono text-[11px] uppercase opacity-70">Status</dt>
                  <dd className="mt-1">{story.status}</dd>
                </div>
              )}
              <div>
                <dt className="font-mono text-[11px] uppercase opacity-70">Stack</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span key={t} className="rounded-full bg-line px-3 py-1 text-xs">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-col gap-2">
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="cursor-hover inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-bg transition-colors duration-500 hover:bg-accent hover:text-on-accent"
              >
                {project.href.includes("github.com") ? <FaGithub size={14} /> : <Play size={14} />} {project.hrefLabel ?? "View code"}
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cursor-hover inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-on-accent transition-opacity duration-500 hover:opacity-85"
                >
                  Live demo <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
        </aside>

        {/* Story */}
        <div className="min-w-0">
          {story3.map((s) => (
            <Block key={s.label} n={num()} label={s.label}>
              <p className="text-body max-w-2xl">{s.text}</p>
            </Block>
          ))}

          {project.longDescription && !story && (
            <Block n={num()} label="About the project">
              <div className="text-body max-w-2xl space-y-4">
                {project.longDescription.split("\n\n").map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Block>
          )}

          {story && story.architecture.length > 0 && (
            <Block n={num()} label="Architecture">
              <ArchitectureFlow nodes={story.architecture} />
            </Block>
          )}

          {story?.video && (
            <Block n={num()} label="Video walkthrough">
              <YouTubeEmbed id={story.video.youtubeId} title={story.video.title} />
            </Block>
          )}

          {gallery.length > 0 && (
            <Block n={num()} label="Visuals">
              <p className="mb-5 max-w-2xl text-sm opacity-80">Illustrative renderings of the project, based on its real screens and structure.</p>
              <ProjectGallery items={gallery} />
            </Block>
          )}

          {project.roleHighlights && project.roleHighlights.length > 0 && (
            <Block n={num()} label="My role">
              <div className="grid gap-4 sm:grid-cols-2">
                {project.roleHighlights.map((r) => (
                  <div key={r.title} className="rounded-3xl bg-line p-5">
                    <p className="text-sm font-semibold text-accent-text">{r.title}</p>
                    <p className="mt-2 text-sm">{r.detail}</p>
                  </div>
                ))}
              </div>
            </Block>
          )}

          <Block n={num()} label="Code, illustrated">
            <p className="max-w-2xl text-sm opacity-80">
              An illustrative snippet of the core approach. It is written to match the stack, not copied from the repository.
            </p>
            <div data-lenis-prevent className="mt-4 overflow-x-auto rounded-3xl bg-line p-5">
              <p className="mb-3 font-mono text-xs uppercase opacity-70">{project.codeSnippet.language}</p>
              <pre className="font-mono text-[13px] leading-relaxed">
                <code>{project.codeSnippet.code}</code>
              </pre>
            </div>
          </Block>

          <Block n={num()} label="Explain this project">
            <div className="rounded-3xl bg-line p-6">
              {!explanation && !loading && (
                <button
                  onClick={handleExplain}
                  className="cursor-hover inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-on-accent transition-opacity duration-500 hover:opacity-85"
                >
                  <Sparkles size={15} /> Explain this project
                </button>
              )}
              {loading && (
                <AiThinking
                  steps={["Reading the project notes", "Picking the parts that matter", "Writing it in plain words"]}
                />
              )}
              {explanation && !loading && (
                <div aria-live="polite">
                  <p className="flex items-center gap-2 font-mono text-label text-accent-text uppercase">
                    <Sparkles size={13} /> AI explanation
                  </p>
                  <div className="chat-markdown mt-3 text-sm leading-relaxed">
                    <ReactMarkdown>{explanation}</ReactMarkdown>
                  </div>
                  <button onClick={handleExplain} className="cursor-hover mt-4 text-xs text-accent-text hover:underline">
                    Regenerate
                  </button>
                </div>
              )}
            </div>
          </Block>
        </div>
      </div>

      {/* Next project */}
      <Link
        href={`/projects/${next.slug}`}
        aria-label={`Next project: ${next.title}`}
        className="cursor-hover group relative mt-20 block h-[min(48svh,420px)] min-h-[260px] overflow-hidden rounded-[1.75rem] bg-line md:mt-28 md:rounded-[2.25rem]"
      >
        {next.image && (
          <Image
            src={next.image}
            alt=""
            fill
            quality={90}
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
          />
        )}
        <span aria-hidden="true" className="absolute inset-0 bg-black/40 transition-colors duration-700 group-hover:bg-black/20" />
        <span className="absolute top-5 left-5 font-mono text-label text-paper uppercase md:top-8 md:left-9">Next project</span>
        <span className={`${display.className} absolute bottom-5 left-5 max-w-[80%] text-[clamp(1.75rem,5vw,4rem)] leading-[0.98] font-black text-paper uppercase md:bottom-8 md:left-9`}>
          {next.title}
        </span>
        <span className="glass absolute right-5 bottom-5 rounded-full px-5 py-2.5 font-mono text-xs text-paper uppercase transition-colors duration-700 group-hover:bg-accent group-hover:text-on-accent md:right-9 md:bottom-8">
          View &#8594;
        </span>
      </Link>
    </div>
  );
}
