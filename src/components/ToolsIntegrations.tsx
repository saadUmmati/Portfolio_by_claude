"use client";

import { techIconRows } from "@/data/techIcons";
import SectionHeader from "@/components/kit/SectionHeader";
import LogoScroller from "@/components/fx/LogoScroller";


const EXPERTISE = ["On-device AI", "LLM agents", "Automation", "Agentic AI"];
// Short, factual one-liners for tools that are already in the stack above.
const SYSTEMS: [string, string][] = [
  ["LangGraph", "Orchestrates multi-step agents so every step runs in order."],
  ["n8n", "Connects apps and automates the work between them."],
  ["MLflow", "Tracks experiments and keeps deployments reproducible."],
  ["Kotlin", "Native Android apps with models running on the device."],
  ["Android Studio", "Builds, debugs and profiles the apps that host the models."],
  ["TensorFlow", "Trains models and converts them to run on mobile hardware."],
];
const all = techIconRows.flat();
const icon = (label: string) => all.find((t) => t.label === label)?.Icon;

/* Skills block, Desyres-style: statement on the left, and the tools panel anchored to the right corner. */
export default function ToolsIntegrations() {
  return (
    <section id="stack" className=" py-20 md:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeader index="06" label="Skills" title="The right tools change everything." />
          <p className="font-mono text-label mt-12 uppercase">/ Expertise</p>
          <ul className="mt-5 border-t border-line">
            {EXPERTISE.map((e) => (
              <li key={e} className="flex items-center gap-4 border-b border-line py-4 text-xl font-semibold">
                <span aria-hidden="true" className="h-3 w-3 bg-accent" />
                {e}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 lg:text-right">
          <p className="font-mono text-label uppercase">/ Tools &amp; integrations</p>

          <ul className="sr-only">
            {all.map((t) => (<li key={t.label}>{t.label}</li>))}
          </ul>

          <div className="mt-5">
            <LogoScroller rows={techIconRows} durations={[70, 90]} />
          </div>
          <p className="text-body mt-5 lg:ml-auto lg:max-w-sm">The latest and most advanced technologies and tools, picked for what ships.</p>

          <p className="font-mono text-label mt-12 uppercase">/ Systems</p>
          <ul className="mt-5 border-t border-line text-left">
            {SYSTEMS.map(([name, line]) => {
              const Icon = icon(name);
              return (
                <li key={name} className="grid grid-cols-[3rem_1fr] items-center gap-4 border-b border-line py-4 sm:grid-cols-[3rem_8rem_1fr]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-line">{Icon && <Icon size={20} />}</span>
                  <span className="font-semibold">{name}</span>
                  <span className="col-span-2 text-sm sm:col-span-1">{line}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
