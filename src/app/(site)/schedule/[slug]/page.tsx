import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, ArrowLeft } from "lucide-react";
import { meetingTypes } from "@/data/meetings";
import ScheduleEmbed from "@/components/ScheduleEmbed";
import { display } from "@/components/hero/fonts";

export function generateStaticParams() {
  return meetingTypes.filter((m) => m.active).map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = meetingTypes.find((x) => x.slug === slug && x.active);
  if (!m) return {};
  return {
    title: `${m.title} (${m.duration})`,
    description: m.description,
    alternates: { canonical: `/schedule/${m.slug}` },
  };
}

export default async function MeetingTypePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meeting = meetingTypes.find((m) => m.slug === slug && m.active);
  if (!meeting) notFound();

  return (
    <div className="container-page py-10 sm:py-12 md:py-16">
      <Link href="/schedule" className="cursor-hover inline-flex items-center gap-1.5 font-mono text-label uppercase underline-offset-4 hover:underline">
        <ArrowLeft size={14} /> All meeting types
      </Link>

      <header className="mt-8 md:mt-10">
        <span className="flex w-fit items-center gap-1.5 rounded-full bg-line px-3 py-1 font-mono text-[11px] uppercase">
          <Clock size={11} />
          {meeting.duration}
        </span>
        <h1 className={`${display.className} mt-5 max-w-4xl text-[clamp(2rem,5vw,4rem)] leading-[1] font-black tracking-tight uppercase`}>{meeting.title}</h1>
        <p className="mt-5 max-w-2xl text-lg">{meeting.description}</p>
      </header>

      {/* the booking widget keeps its own look; only the frame around it is restyled */}
      <div className="mt-10 overflow-hidden rounded-[1.75rem] bg-line p-2 md:rounded-[2.25rem] md:p-3">
        <ScheduleEmbed eventSlug={meeting.slug} />
      </div>
    </div>
  );
}
