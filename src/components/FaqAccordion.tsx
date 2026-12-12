"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import AnimatedList, { type AnimatedListEntry } from "@/components/rb/AnimatedList/AnimatedList";

// Reusable question / answer accordion on the React Bits Animated List (same look as the home FAQ).
export default function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const entries: AnimatedListEntry[] = items.map((f, i) => ({ id: i, title: f.question, description: f.answer }));

  return (
    <AnimatedList
      ariaLabel="Frequently asked questions about this service"
      items={entries}
      animation="slide"
      stagger={0.06}
      animateOnce
      enableArrowNavigation
      selectOnHover={false}
      frame={false}
      displayScrollbar={false}
      width="100%"
      maxHeight="none"
      radius={24}
      gap={10}
      accentColor="#8b5cf6"
      onItemSelect={(_, i) => setOpen((o) => (o === i ? null : i))}
      renderItem={(item, i) => {
        const e = item as AnimatedListEntry;
        const isOpen = open === i;
        return (
          <div className="w-full py-1 text-left">
            <div className="flex items-center justify-between gap-6">
              <span className="text-base font-semibold md:text-lg">{e.title}</span>
              <Plus size={18} className={`shrink-0 transition-transform duration-500 ${isOpen ? "rotate-45 text-accent-text" : ""}`} aria-hidden="true" />
            </div>
            <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="max-w-3xl pt-3 text-[15px] leading-relaxed">{e.description}</p>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
