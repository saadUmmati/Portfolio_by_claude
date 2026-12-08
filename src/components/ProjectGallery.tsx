"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useMotion } from "@/components/motion/MotionProvider";

export interface GalleryItem {
  src: string;
  label: string;
}

// Screenshot grid. Click (or Enter) opens a full-screen viewer: arrows and Esc work from the keyboard.
export default function ProjectGallery({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const { lenisRef } = useMotion();

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (open === null) return;
    const lenis = lenisRef.current;
    lenis?.stop();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      openerRef.current?.focus();
    };
  }, [open, close, step, lenisRef]);

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map((g, i) => (
          <li key={g.src}>
            <button
              type="button"
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setOpen(i);
              }}
              aria-label={`Enlarge: ${g.label}`}
              className="cursor-hover group block w-full overflow-hidden rounded-3xl bg-line text-left"
            >
              <span className="relative block aspect-[4/3] w-full">
                <Image
                  src={g.src}
                  alt={g.label}
                  fill
                  quality={90}
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 45vw, 100vw"
                  className="object-contain transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
                />
              </span>
              <span className="block p-4 font-mono text-[11px] uppercase">{g.label}</span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={items[open].label}
          data-lenis-prevent
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 md:p-10"
          onClick={close}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close viewer"
            className="cursor-hover glass absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full text-paper"
          >
            <X size={18} />
          </button>
          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className="cursor-hover glass absolute left-3 flex h-11 w-11 items-center justify-center rounded-full text-paper md:left-8"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                aria-label="Next screenshot"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className="cursor-hover glass absolute right-3 flex h-11 w-11 items-center justify-center rounded-full text-paper md:right-8"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
          <div className="relative h-full w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <Image src={items[open].src} alt={items[open].label} fill quality={92} sizes="100vw" className="object-contain" />
          </div>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs text-paper uppercase">
            {items[open].label} &middot; {open + 1} / {items.length}
          </p>
        </div>
      )}
    </>
  );
}
