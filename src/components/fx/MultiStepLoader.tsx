"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Portal from "@/components/fx/Portal";
import { Check } from "lucide-react";

/* Full-screen loader for clicks that take a while. It walks through short, honest steps
   (the last step stays on until the real work is done). */
export default function MultiStepLoader({
  open,
  steps,
  stepMs = 1400,
  title,
}: {
  open: boolean;
  steps: string[];
  stepMs?: number;
  title?: string;
}) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- start from the first step next time
      setI(0);
      return;
    }
    const id = window.setInterval(() => setI((v) => Math.min(v + 1, steps.length - 1)), stepMs);
    return () => window.clearInterval(id);
  }, [open, steps.length, stepMs]);

  return (
    <Portal>
    <AnimatePresence>
      {open && (
        <motion.div
          role="status"
          aria-live="polite"
          data-lenis-prevent
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-6 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="w-full max-w-md">
            {title && <p className="mb-6 font-mono text-label text-paper uppercase">{title}</p>}
            <ul className="space-y-4">
              {steps.map((s, idx) => {
                const done = idx < i;
                const active = idx === i;
                return (
                  <motion.li
                    key={s}
                    className="flex items-center gap-4 text-lg text-paper"
                    animate={{ opacity: done ? 0.45 : active ? 1 : 0.25, x: active ? 6 : 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${done ? "bg-accent text-on-accent" : active ? "bg-paper/15" : "bg-paper/10"}`}>
                      {done ? <Check size={15} /> : active ? <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-accent" /> : null}
                    </span>
                    {s}
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </Portal>
  );
}
