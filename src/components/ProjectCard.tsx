"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PixelTransition from "@/components/rb/PixelTransition/PixelTransition";
import { display } from "@/components/hero/fonts";
import { useCanHover } from "@/lib/useCanHover";

// One project card: only the name is shown; hover (or the first tap on a phone) reveals the picture
// through a fine pixel transition (React Bits Pixel Transition). Used on the home page AND on /projects.
export default function ProjectCard({ slug, title, category, tags, image, index, priority }: {
  slug: string; title: string; category: string; tags: string[]; image?: string; index: number; priority: boolean;
}) {
  const canHover = useCanHover();
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [tapped, setTapped] = useState(false);

  return (
    <Link
      href={`/projects/${slug}`}
      aria-label={`${title}: view project`}
      className="cursor-hover block rounded-[32px]"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHover(true); }}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setFocus(true); }}
      onBlur={() => { setFocus(false); setTapped(false); }}
      onClick={(e) => {
        // On touch screens the first tap shows the picture, the second tap opens the project.
        if (!canHover && !tapped) { e.preventDefault(); setTapped(true); }
      }}
    >
      <PixelTransition
        active={hover || focus || tapped}
        focusable={false}
        aspectRatio="4 / 3"
        gridSize={90}
        pixelColor="#8b5cf6"
        animationStepDuration={0.55}
        style={{ width: "100%", borderRadius: 32 }}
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
