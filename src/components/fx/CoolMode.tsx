"use client";

import { useRef } from "react";

const COLORS = ["#8b5cf6", "#e2e8f0", "#8b5cf6", "#8b5cf6"];

interface P { x: number; y: number; vx: number; vy: number; r: number; rot: number; vr: number; life: number; c: string; kind: number }

/* Wrap any button: on click a burst of small flat particles (violet and slate shapes) pops out of it and falls away. */
export default function CoolMode({ children, count = 22 }: { children: React.ReactNode; count?: number }) {
  const busy = useRef(false);

  const burst = (e: React.MouseEvent) => {
    if (busy.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    busy.current = true;
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999";
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d")!;
    ctx.scale(dpr, dpr);

    const ps: P[] = Array.from({ length: count }, () => {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3;
      const s = 4 + Math.random() * 7;
      return {
        x: e.clientX, y: e.clientY, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
        r: 4 + Math.random() * 6, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, life: 1,
        c: COLORS[Math.floor(Math.random() * COLORS.length)], kind: Math.floor(Math.random() * 3),
      };
    });

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      let alive = 0;
      for (const p of ps) {
        p.vy += 0.38; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 0.012;
        if (p.life <= 0) continue;
        alive++;
        ctx.save();
        ctx.globalAlpha = Math.min(1, p.life * 1.6);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        if (p.kind === 0) ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r);
        else if (p.kind === 1) { ctx.beginPath(); ctx.arc(0, 0, p.r / 2, 0, 6.3); ctx.fill(); }
        else { ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.lineTo(p.r, p.r); ctx.lineTo(-p.r, p.r); ctx.closePath(); ctx.fill(); }
        ctx.restore();
      }
      if (alive) raf = requestAnimationFrame(tick);
      else { cancelAnimationFrame(raf); canvas.remove(); busy.current = false; }
    };
    raf = requestAnimationFrame(tick);
  };

  return <span className="contents" onClickCapture={burst}>{children}</span>;
}
