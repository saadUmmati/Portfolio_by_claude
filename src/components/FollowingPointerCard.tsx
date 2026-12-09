"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { MousePointer2 } from "lucide-react";
import { useDesktopFx } from "@/lib/usePointerFine";

/* A box with its own pointer: inside it the normal cursor is replaced by a small violet arrow and a
   label that follow the mouse with a soft spring. Desktop mice only; everywhere else it is just a box. */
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
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 420, damping: 34, mass: 0.4 });

  const move = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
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
      {desktop && inside && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-30"
          style={{ x: sx, y: sy }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
        >
          <MousePointer2 size={20} className="fill-accent text-accent" />
          <span className="ml-4 -mt-1 inline-block rounded-full bg-accent px-3 py-1 font-mono text-[11px] whitespace-nowrap text-on-accent uppercase">
            {title}
          </span>
        </motion.div>
      )}
      {children}
    </div>
  );
}
