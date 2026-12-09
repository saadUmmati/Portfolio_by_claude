"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Portal from "@/components/fx/Portal";

/* Full-screen "AI is working" loader: a canvas of small square pixels. A bright band scans down the screen,
   the area it has passed stays lit, and a word is spelled out in pixels. One flat violet colour, no gradients. */
function PixelCanvas({ text }: { text: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    const cell = w < 700 ? 5 : 6;
    const gap = w < 700 ? 2 : 3;
    const step = cell + gap;
    const cols = Math.ceil(w / step);
    const rows = Math.ceil(h / step);

    // text mask (which cells belong to the word)
    const m = document.createElement("canvas");
    m.width = cols;
    m.height = rows;
    const mc = m.getContext("2d")!;
    mc.fillStyle = "#000";
    mc.fillRect(0, 0, cols, rows);
    mc.fillStyle = "#e2e8f0";
    mc.textAlign = "center";
    mc.textBaseline = "middle";
    const lines = text.toUpperCase().split("\n");
    const fs = Math.min(rows * 0.2, (cols / Math.max(...lines.map((l) => l.length))) * 1.5);
    mc.font = `900 ${fs}px monospace`;
    lines.forEach((l, i) => mc.fillText(l, cols / 2, rows / 2 + (i - (lines.length - 1) / 2) * fs * 1.15));
    const md = mc.getImageData(0, 0, cols, rows).data;

    const duration = 3400;
    const bandH = h * 0.14;
    let raf = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const t = reduced ? 0.6 : ((now - start) % duration) / duration;
      const bandY = -bandH + t * (h + bandH * 2);
      ctx.clearRect(0, 0, w, h);
      for (let r = 0; r < rows; r++) {
        const cy = r * step + cell / 2;
        const d = cy - bandY;
        const inBand = Math.abs(d) < bandH / 2;
        const passed = d < 0;
        for (let c = 0; c < cols; c++) {
          const isText = md[(r * cols + c) * 4] > 128;
          let a = passed ? 0.14 : 0.05;
          let s = cell;
          if (isText) a = passed ? 0.95 : 0.3;
          if (inBand) {
            const k = Math.cos((d / bandH) * Math.PI);
            const wave = 0.5 + 0.5 * Math.sin(c * 0.35 + now * 0.004);
            a = Math.min(1, 0.35 + 0.65 * k * (0.6 + 0.4 * wave));
            s = cell * (0.6 + 0.9 * k * wave);
          }
          ctx.fillStyle = `rgba(139,92,246,${a.toFixed(3)})`;
          ctx.fillRect(c * step + (cell - s) / 2, r * step + (cell - s) / 2, s, s);
        }
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [text]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

export default function ImageGenLoader({ open, text = "READING", caption }: { open: boolean; text?: string; caption?: string }) {
  return (
    <Portal>
    <AnimatePresence>
      {open && (
        <motion.div
          role="status"
          aria-live="polite"
          data-lenis-prevent
          className="fixed inset-0 z-[96] bg-black/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <PixelCanvas text={text} />
          {caption && <p className="absolute bottom-10 left-1/2 -translate-x-1/2 font-mono text-label text-paper uppercase">{caption}</p>}
        </motion.div>
      )}
    </AnimatePresence>
    </Portal>
  );
}
