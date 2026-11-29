import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import SectionHeader from "@/components/kit/SectionHeader";

const FEATURED = 5; // the rest live on /projects

/* Selected work as big picture cards that STACK: each card sticks near the top as you scroll and the next one
   slides over it. Title top-left, category top-right, "View project" in the middle of the bottom edge. */
export default function Work() {
  const list = projects.slice(0, FEATURED);

  return (
    <section id="work" className="scroll-mt-20 pt-20 md:pt-32">
      <div className="container-page flex items-end justify-between gap-8 pb-10 md:pb-16">
        <SectionHeader index="01" label="Selected work" title="Things I’ve built" />
        <Link href="/projects" className="cursor-hover hidden shrink-0 font-mono text-label uppercase underline underline-offset-4 md:block">
          All {projects.length} projects &#8594;
        </Link>
      </div>

      <div className="container-page">
        {list.map((p, i) => (
          <div key={p.slug} className="sticky pb-5 md:pb-8" style={{ top: `calc(5.25rem + ${i * 0.8}rem)` }}>
            <Link
              href={`/projects/${p.slug}`}
              aria-label={`${p.title}: view project`}
              className="cursor-hover group relative block h-[min(72svh,660px)] min-h-[420px] overflow-hidden rounded-[1.75rem] bg-line md:rounded-[2.25rem]"
            >
              {p.image && (
                <Image
                  src={p.image}
                  alt={`Screenshot of ${p.title}, a ${p.category.toLowerCase()} project`}
                  fill
                  sizes="(min-width: 1024px) 1180px, 100vw"
                  quality={92}
                  priority={i === 0}
                  className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                />
              )}
              <span aria-hidden="true" className="absolute inset-0 bg-black/35 transition-colors duration-700 group-hover:bg-black/15" />

              <span className="absolute inset-x-5 top-5 flex items-start justify-between gap-4 md:inset-x-9 md:top-8">
                <span className="text-[clamp(2rem,6vw,5.5rem)] leading-[0.95] font-black tracking-tight text-paper uppercase" style={{ fontVariationSettings: "'wdth' 100" }}>
                  {p.title}
                </span>
                <span className="hidden shrink-0 text-right font-mono text-label text-paper uppercase md:block">
                  {String(i + 1).padStart(2, "0")} / {p.category}
                </span>
              </span>

              <span className="absolute bottom-5 left-5 hidden gap-2 md:flex">
                {p.tags.slice(0, 3).map((t) => (
                  <span key={t} className="glass rounded-full px-3 py-1 font-mono text-[11px] text-paper uppercase">{t}</span>
                ))}
              </span>

              <span className="glass absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full px-7 py-3 font-mono text-xs tracking-[0.1em] whitespace-nowrap text-paper uppercase transition-colors duration-700 group-hover:bg-accent group-hover:text-on-accent">
                View project &#9670;
              </span>
            </Link>
          </div>
        ))}

        <div className="pt-4 pb-6 md:pb-10">
          <Link href="/projects" className="cursor-hover glass inline-flex items-center gap-3 rounded-full px-7 py-3.5 font-mono text-xs tracking-[0.1em] uppercase transition-colors duration-500 hover:bg-accent hover:text-on-accent">
            All {projects.length} projects &#8594;
          </Link>
        </div>
      </div>
    </section>
  );
}
