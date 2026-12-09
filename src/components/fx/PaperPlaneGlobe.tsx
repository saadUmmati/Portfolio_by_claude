"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";

/* A small flat globe with a paper plane. Idle: the globe turns slowly and the plane waits.
   Sending: the plane circles the globe. Sent: the plane flies off. Decorative (aria-hidden). */
export default function PaperPlaneGlobe({ state, size = 84, className = "" }: { state: "idle" | "sending" | "sent"; size?: number; className?: string }) {
  const r = size / 2 - 14;
  return (
    <div aria-hidden="true" className={`relative shrink-0 ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="-50 -50 100 100" className="absolute inset-0 h-full w-full text-accent" fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle r="30" />
        <ellipse rx="30" ry="9" />
        <path d="M-27 -14H27M-27 14H27" opacity="0.6" />
        {[0, 1, 2].map((i) => (
          <ellipse key={i} rx="30" ry="30" className="paper-meridian" style={{ animationDelay: `${i * -2.6}s` }} opacity="0.7" />
        ))}
      </svg>
      <motion.div
        className="absolute inset-0"
        animate={state === "sending" ? { rotate: 360 } : { rotate: state === "sent" ? 0 : -35 }}
        transition={state === "sending" ? { repeat: Infinity, duration: 1.6, ease: "linear" } : { duration: 0.6 }}
      >
        <motion.span
          className="absolute top-1/2 left-1/2 -ml-2.5 -mt-2.5 flex h-5 w-5 items-center justify-center text-accent"
          style={{ y: -r }}
          animate={state === "sent" ? { x: 90, y: -r - 90, opacity: 0 } : { x: 0, y: -r, opacity: 1 }}
          transition={{ duration: state === "sent" ? 1.1 : 0.4, ease: "easeIn" }}
        >
          <Send size={18} className="rotate-45 fill-accent" />
        </motion.span>
      </motion.div>
    </div>
  );
}
