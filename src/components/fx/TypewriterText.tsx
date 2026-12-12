"use client";

import { useEffect, useRef, useState } from "react";

/* Types its text out letter by letter the first time it scrolls into view, with a flat blinking caret.
   Screen readers get the full text at once; reduced-motion users see the text immediately. */
export default function TypewriterText({
  text,
  className = "",
  speed = 55,
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  speed?: number;
  as?: "span" | "h1" | "h2";
}) {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(0);
  const [started, setStarted] = useState(false);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setStarted(true);
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started || reduced) return;
    if (n >= text.length) return;
    const id = window.setTimeout(() => setN((v) => v + 1), speed);
    return () => window.clearTimeout(id);
  }, [started, n, text.length, speed, reduced]);

  const shown = reduced ? text.length : n;
  const done = shown >= text.length;
  return (
    <Tag ref={ref as never} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, shown)}
        <span className={`ml-1 inline-block h-[0.85em] w-[0.08em] translate-y-[0.1em] bg-accent ${done ? "animate-pulse" : ""}`} />
      </span>
      {/* keeps the final height so the page does not jump while typing */}
      <span aria-hidden="true" className="invisible block h-0 overflow-hidden">{text}</span>
    </Tag>
  );
}
