"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import AnimatedList, { type AnimatedListEntry } from "@/components/rb/AnimatedList/AnimatedList";
import SectionHeader from "@/components/kit/SectionHeader";
import { faqs } from "@/data/misc";

// FAQ as an animated list: rows slide into view as you scroll, arrow keys move between them, click or Enter opens one.
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const items: AnimatedListEntry[] = faqs.map((f, i) => ({ id: i, title: f.question, description: f.answer }));

  return (
    <section id="faq" className="py-20 md:py-32">
      <div className="container-page">
        <SectionHeader index="09" label="FAQ" title="Questions, answered." intro="Straight answers on how I work, what it costs to get started, and what to expect." />
        <div className="mt-12 max-w-4xl">
          <AnimatedList
            items={items}
            animation="slide"
            stagger={0.06}
            animateOnce={false}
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
                    <span className="text-[clamp(1.05rem,1.7vw,1.3rem)] font-semibold">{e.title}</span>
                    <Plus size={20} className={`shrink-0 transition-transform duration-500 ${isOpen ? "rotate-45 text-accent-text" : ""}`} aria-hidden="true" />
                  </div>
                  <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="max-w-3xl pt-4 text-[15px] leading-relaxed">{e.description}</p>
                    </div>
                  </div>
                </div>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
}
