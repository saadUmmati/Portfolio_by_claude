"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*+=?";

/* Text that starts as scrambled characters and resolves letter by letter, left to right, when it scrolls into view. */
export default function EncryptedText({
  text,
  className = "",
  duration = 2400,
}: {
  text: string;
  className?: string;
  duration?: number; // ms for the whole sentence to resolve
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [out, setOut] = useState<{ ch: string; done: boolean }[]>(() => [...text].map((ch) => ({ ch, done: true })));
  const ran = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || ran.current) return;
      ran.current = true;
      io.disconnect();
      const start = performance.now();
      const letters = [...text];
      let raf = 0;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const solved = Math.floor(t * letters.length);
        setOut(letters.map((ch, i) => (ch === " " || i < solved ? { ch, done: true } : { ch: CHARS[Math.floor(Math.random() * CHARS.length)], done: false })));
        if (t < 1) raf = requestAnimationFrame(tick);
        else setOut(letters.map((ch) => ({ ch, done: true })));
      };
      setOut(letters.map((ch) => (ch === " " ? { ch, done: true } : { ch: CHARS[Math.floor(Math.random() * CHARS.length)], done: false })));
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [text, duration]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {out.map((c, i) => (
          <span key={i} className={c.done ? "" : "text-accent-text"}>{c.ch}</span>
        ))}
      </span>
    </span>
  );
}
