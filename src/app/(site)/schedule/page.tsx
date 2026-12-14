import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { meetingTypes, scheduleStats } from "@/data/meetings";
import { site } from "@/data/site";
import SectionHeader from "@/components/kit/SectionHeader";
import Reveal from "@/components/Reveal";
import ProjectContactSection from "@/components/ProjectContactSection";

export const metadata: Metadata = {
  title: "Schedule a Meeting",
  description: "Book a 15, 30 or 45 minute video call to talk through your project, get technical advice or ask a quick question.",
  alternates: { canonical: "/schedule" },
};

export default function SchedulePage() {
  return (
    <>
      <div className="container-page py-10 sm:py-12 md:py-16">
        <p className="mb-8 inline-flex items-center gap-2 rounded-full bg-line px-4 py-2 text-xs">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
          {site.availability}
        </p>
        <SectionHeader
          index="00"
          label="Schedule"
          title="Book a meeting"
          intro="Book a 1-1 session to discuss your project, get expert advice, or learn from my experience in on-device AI, automation and full-stack engineering."
        />

        <Reveal>
          <ul className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {scheduleStats.map((s) => (
              <li key={s.label} className="rounded-3xl bg-line px-4 py-5 text-center">
                <div className="text-2xl font-semibold sm:text-3xl">{s.value}</div>
                <div className="mt-1 text-xs">{s.label}</div>
              </li>
            ))}
          </ul>
        </Reveal>

        <h2 className="mt-16 text-2xl font-semibold tracking-tight">Choose your meeting type</h2>
        <p className="mt-2 max-w-xl">Select the format that fits your needs. All sessions are held by video call.</p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {meetingTypes.map((m, i) => (
            <li key={m.slug}>
              <Reveal delay={i * 60} className="h-full">
                <Link
                  href={`/schedule/${m.slug}`}
                  className="cursor-hover group flex h-full flex-col rounded-[1.75rem] bg-line p-6 transition-colors duration-700 hover:bg-accent/15"
                >
                  <span className="flex w-fit items-center gap-1.5 rounded-full bg-line px-3 py-1 text-xs">
                    <Clock size={11} />
                    {m.duration}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{m.title}</h3>
                  <p className="mt-2 flex-1 text-sm">{m.description}</p>
                  <span className="mt-5 flex items-center gap-1 font-mono text-label uppercase">
                    Schedule now
                    <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm">
          Choose a meeting type to see available time slots and book instantly. Prefer WhatsApp?{" "}
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="cursor-hover underline underline-offset-4">
            Message me directly
          </a>
          .
        </p>
      </div>

      <ProjectContactSection />
    </>
  );
}
