"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Search } from "lucide-react";

export interface ServiceCard {
  slug: string;
  title: string;
  category: string; // already without emoji
  blurb: string;
  tags: string[];
  image?: string;
  main: boolean;
}

// /services: search + category pills + soft rounded cards. The 4 main services come first.
export default function ServicesExplorer({ services }: { services: ServiceCard[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(services.map((s) => s.category)))], [services]);
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");

  const list = services.filter((s) => {
    if (cat !== "All" && s.category !== cat) return false;
    const needle = q.trim().toLowerCase();
    return !needle || `${s.title} ${s.blurb} ${s.tags.join(" ")}`.toLowerCase().includes(needle);
  });

  return (
    <>
      <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter services">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`cursor-hover rounded-full px-4 py-2 font-mono text-label uppercase transition-colors duration-500 ${
                cat === c ? "bg-accent text-on-accent" : "bg-line hover:bg-ink hover:text-bg"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="relative block md:w-72">
          <span className="sr-only">Search services</span>
          <Search size={15} aria-hidden="true" className="absolute top-1/2 left-4 -translate-y-1/2" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search services"
            className="w-full rounded-full bg-line py-2.5 pr-4 pl-10 text-sm outline-none placeholder:opacity-60 focus-visible:ring-2 focus-visible:ring-accent"
          />
        </label>
      </div>

      <p className="mt-6 font-mono text-label uppercase" aria-live="polite">
        {list.length} {list.length === 1 ? "service" : "services"}
      </p>

      <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((s, i) => (
          <li key={s.slug}>
            <Link
              href={`/services/${s.slug}`}
              className="cursor-hover group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-line transition-colors duration-700 hover:bg-accent/15"
            >
              <span className="relative block aspect-[16/10] w-full overflow-hidden bg-line">
                {s.image && (
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    quality={90}
                    priority={i < 3}
                    sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                  />
                )}
                {s.main && (
                  <span className="absolute top-4 left-4 rounded-full bg-accent px-3 py-1 font-mono text-[11px] text-on-accent uppercase">
                    Main service
                  </span>
                )}
              </span>
              <span className="flex flex-1 flex-col p-6">
                <span className="font-mono text-[11px] uppercase opacity-70">{s.category}</span>
                <span className="mt-2 text-lg font-semibold">{s.title}</span>
                <span className="mt-2 flex-1 text-sm opacity-85">{s.blurb}</span>
                <span className="mt-5 flex flex-wrap gap-2">
                  {s.tags.slice(0, 3).map((t) => (
                    <span key={t} className="rounded-full bg-line px-3 py-1 text-xs">
                      {t}
                    </span>
                  ))}
                </span>
                <span className="mt-5 inline-flex items-center gap-1 font-mono text-label uppercase">
                  View details <ArrowUpRight size={14} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="mt-10 text-center opacity-80">No service matches that search. Try a shorter word.</p>}
    </>
  );
}
