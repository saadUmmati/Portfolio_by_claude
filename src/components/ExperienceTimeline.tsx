"use client";

import { useMemo, useState } from "react";
import ChromaGrid, { type ChromaItem } from "@/components/rb/ChromaGrid/ChromaGrid";
import { experience, experienceFilters, ExperienceCategory } from "@/data/experience";
import SectionHeader from "@/components/kit/SectionHeader";

// A palette-only monogram, used when a role has no screenshot to show on its card.
const monogram = (ch: string, i: number) => {
  const [bg, fg] = [["#8b5cf6", "#000000"], ["#000000", "#8b5cf6"], ["#e2e8f0", "#000000"]][i % 3];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='640'><rect width='640' height='640' fill='${bg}'/><text x='50%' y='54%' text-anchor='middle' dominant-baseline='middle' font-family='Arial Black, sans-serif' font-size='380' font-weight='900' fill='${fg}'>${ch}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

/* Experience as a grid of cards. Move the mouse over the grid: a hard-edged circle follows it and reveals each card in
   full colour (the rest stays greyscale). Click a card for the details underneath. */
export default function ExperienceTimeline() {
  const [filter, setFilter] = useState<"All" | ExperienceCategory>("All");
  const [selected, setSelected] = useState<string | null>(experience[0]?.id ?? null);

  const items = useMemo(() => (filter === "All" ? experience : experience.filter((e) => e.categories.includes(filter))), [filter]);
  // Each card shows the company logo whole on a flat dark or light tile (a letter tile if the logo cannot load).
  const cards: ChromaItem[] = items.map((e, i) => ({
    image: e.logoSrc ?? monogram(e.company.charAt(0).toUpperCase(), i),
    fit: e.logoSrc ? "contain" : "cover",
    mediaBg: "white", // the logos come on white squares
    fallback: monogram(e.company.charAt(0).toUpperCase(), i),
    title: e.company,
    subtitle: `${e.role} · ${e.period}`,
    accent: "#8b5cf6",
    url: `#${e.id}`,
    alt: `${e.company}: ${e.role}`,
  }));
  const active = items.find((e) => e.id === selected) ?? items[0];

  return (
    <section className="py-20 md:py-32">
      <div className="container-page">
        <SectionHeader index="07" label="Experience" title="Where I’ve worked" intro="My professional journey and the roles I’ve held throughout my career." />

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter experience">
          {experienceFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`cursor-hover rounded-full px-4 py-2 font-mono text-label uppercase transition-colors duration-500 ${filter === f ? "bg-accent text-on-accent" : "bg-line hover:bg-ink hover:text-bg"}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div
          className="mt-12"
          onClickCapture={(e) => {
            const a = (e.target as HTMLElement).closest("a");
            if (!a) return;
            e.preventDefault();
            const id = a.getAttribute("href")?.slice(1);
            if (id) setSelected(id);
          }}
        >
          <ChromaGrid items={cards} columns={3} minCardWidth={260} gap={16} radius={260} softness={0} grayscale={1} dim={0.5} glow={0} borderGlow={0} reveal="spotlight" aspectRatio="4 / 3" cardRadius={24} showInfo={false} frame={false} />
        </div>

        {active && (
          <article key={active.id} className="mt-8 rounded-3xl bg-line p-6 md:p-10" aria-live="polite">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                {active.logoSrc ? (
                  <span className={`flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl p-1.5 ${active.logoBg === "dark" ? "bg-black" : "bg-paper"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- external company logo */}
                    <img src={active.logoSrc} alt={`${active.company} logo`} className="h-full w-full object-contain" />
                  </span>
                ) : (
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent text-lg font-black text-on-accent">{active.logoInitial}</span>
                )}
                <div>
                  <h3 className="text-2xl font-bold">{active.company}</h3>
                  <p className="font-mono text-label uppercase">{active.period}</p>
                </div>
              </div>
              {active.companyUrl && (
                <a href={active.companyUrl} target="_blank" rel="noreferrer" className="cursor-hover font-mono text-label uppercase underline underline-offset-4">
                  Visit {active.company} &#8599;
                </a>
              )}
            </div>
            <p className="mt-6 text-xl font-semibold">{active.role}</p>
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed">{active.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {active.tags.map((t) => (
                <li key={t} className="rounded-full bg-line px-3 py-1 font-mono text-[11px] uppercase">{t}</li>
              ))}
            </ul>
          </article>
        )}
      </div>
    </section>
  );
}
