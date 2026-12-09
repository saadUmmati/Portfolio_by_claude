"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import SectionHeader from "@/components/kit/SectionHeader";
import PixelTransition from "@/components/rb/PixelTransition/PixelTransition";
import { display } from "@/components/hero/fonts";
import { useCanHover } from "@/lib/useCanHover";

function Card({ slug, title, category, tags, image, index, priority }: {
  slug: string; title: string; category: string; tags: string[]; image?: string; index: number; priority: boolean;
}) {
  const canHover = useCanHover();
  const revealed = useRef(false);
  const wasRevealed = useRef(false);

  return (
    <Link
      href={`/projects/${slug}`}
      aria-label={`${title}: view project`}
      className="cursor-hover block"
      onPointerDownCapture={() => { wasRevealed.current = revealed.current; }}
      onClick={(e) => {
        // On touch screens the first tap shows the picture, the second tap opens the project.
        if (!canHover && !wasRevealed.current) e.preventDefault();
      }}
    >
      <PixelTransition
        aspectRatio="4 / 3"
        gridSize={9}
        pixelColor="#8b5cf6"
        animationStepDuration={0.55}
        style={{ width: "100%", borderRadius: 32 }}
        onActiveChange={(v) => { revealed.current = v; }}
        firstContent={
          <div className="flex h-full w-full flex-col justify-between bg-line p-6 md:p-8">
            <p className="flex items-center justify-between font-mono text-label uppercase">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{category}</span>
            </p>
            <h3 className={`${display.className} text-[clamp(1.9rem,4vw,3.4rem)] leading-[0.98] font-black tracking-tight uppercase`}>{title}</h3>
            <p className="flex flex-wrap gap-2">
              {tags.slice(0, 3).map((t) => (
                <span key={t} className="rounded-full bg-line px-3 py-1 font-mono text-[11px] uppercase">{t}</span>
              ))}
            </p>
          </div>
        }
        secondContent={
          <div className="relative h-full w-full bg-black">
            {image && (
              <Image
                src={image}
                alt={`${title}: ${category.toLowerCase()} project`}
                fill
                quality={90}
                priority={priority}
                sizes="(min-width: 768px) 580px, 100vw"
                className="object-cover"
              />
            )}
            <span aria-hidden="true" className="absolute inset-0 bg-black/30" />
            <span className={`${display.className} absolute top-5 left-5 max-w-[80%] text-xl leading-tight font-black text-paper uppercase md:top-7 md:left-7 md:text-2xl`}>{title}</span>
            <span className="glass absolute right-5 bottom-5 rounded-full px-5 py-2.5 font-mono text-xs text-paper uppercase md:right-7 md:bottom-7">View project &#8599;</span>
          </div>
        }
      />
    </Link>
  );
}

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
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Card slug={p.slug} title={p.title} category={p.category} tags={p.tags} image={p.image} index={i} priority={i < 2} />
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
