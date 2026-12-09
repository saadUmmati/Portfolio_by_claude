"use client";

import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  text: string;
}

// Table of contents for an article (desktop). The section you are reading is highlighted.
export default function ArticleToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  if (items.length < 2) return null;
  return (
    <nav aria-label="Table of contents">
      <p className="font-mono text-label uppercase">On this page</p>
      <ol className="mt-4 space-y-1">
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              className={`cursor-hover block rounded-2xl px-3 py-2 text-sm transition-colors duration-500 ${active === it.id ? "bg-accent text-on-accent" : "hover:bg-line"}`}
            >
              {it.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
