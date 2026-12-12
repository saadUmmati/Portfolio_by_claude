"use client";

import { useRef, useState } from "react";
import { MousePointer2 } from "lucide-react";
import { useDesktopFx } from "@/lib/usePointerFine";

/* A box with its own pointer: inside it the normal cursor is replaced by a small violet arrow and a
   label that follow the mouse with a soft ease. Desktop mice only; everywhere else it is just a box.
   (Plain CSS transform, no animation library, so it adds almost nothing to the page.) */
export default function FollowingPointerCard({
  title,
  className = "",
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  const desktop = useDesktopFx();
  const ref = useRef<HTMLDivElement>(null);
  const [inside, setInside] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const move = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  };

  return (
    <div
      ref={ref}
      data-cursor={desktop ? "own" : undefined}
      onPointerMove={desktop ? move : undefined}
      onPointerEnter={desktop ? () => setInside(true) : undefined}
      onPointerLeave={desktop ? () => setInside(false) : undefined}
      className={`relative ${desktop ? "cursor-none [&_a]:cursor-none [&_button]:cursor-none" : ""} ${className}`}
    >
      {desktop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-30 transition-[transform,opacity] duration-200 ease-out"
          style={{ transform: `translate(${pos.x}px, ${pos.y}px)`, opacity: inside ? 1 : 0 }}
        >
          <MousePointer2 size={20} className="fill-accent text-accent" />
          <span className="ml-4 -mt-1 inline-block rounded-full bg-accent px-3 py-1 font-mono text-[11px] whitespace-nowrap text-on-accent uppercase">
            {title}
          </span>
        </div>
      )}
      {children}
    </div>
  );
}
