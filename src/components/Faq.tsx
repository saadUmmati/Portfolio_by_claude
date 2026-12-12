"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import AnimatedList, { type AnimatedListEntry } from "@/components/rb/AnimatedList/AnimatedList";
import SectionHeader from "@/components/kit/SectionHeader";
import { faqs } from "@/data/misc";

// FAQ as an animated list: rows slide into view as you scroll, arrow keys move between them, click or Enter opens one.
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  // Magic UI "animated list" entrance: the questions pop in one after another (spring), the first time the section is seen.
  const [count, setCount] = useState(0);
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- show everything at once
      setCount(faqs.length);
      return;
    }
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      timer = window.setInterval(() => setCount((c) => (c >= faqs.length ? (window.clearInterval(timer), c) : c + 1)), 320);
    }, { threshold: 0.15 });
    io.observe(el);
    return () => { io.disconnect(); window.clearInterval(timer); };
  }, []);
  const items: AnimatedListEntry[] = faqs.slice(0, count).map((f, i) => ({ id: i, title: f.question, description: f.answer }));

  return (
    <section ref={section} className="py-20 md:py-32">
      <div className="container-page">
        <SectionHeader index="09" label="FAQ" title="Questions, answered." intro="Straight answers on how I work, what it costs to get started, and what to expect." />
        <div className="mt-12 max-w-4xl">
          <AnimatedList
              ariaLabel="Frequently asked questions"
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
                <motion.div
                  className="w-full py-1 text-left"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <div className="flex items-center justify-between gap-6">
                    <span className="text-[clamp(1.05rem,1.7vw,1.3rem)] font-semibold">{e.title}</span>
                    <Plus size={20} className={`shrink-0 transition-transform duration-500 ${isOpen ? "rotate-45 text-accent-text" : ""}`} aria-hidden="true" />
                  </div>
                  <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="max-w-3xl pt-4 text-[15px] leading-relaxed">{e.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
}
