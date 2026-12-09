"use client";

import { Sparkles } from "lucide-react";
import ChatWidget from "@/components/ChatWidget";
import SectionHeader from "@/components/kit/SectionHeader";
import { site } from "@/data/site";

// Full-page assistant: the same chat as the side panel, with the same soft look.
export default function ChatPage() {
  return (
    <div className="container-page py-10 sm:py-12 md:py-16">
      <SectionHeader index="00" label="Assistant" title="Ask me anything" intro="Instant answers about my work, services and experience." />

      <div className="mt-10 max-w-3xl">
        <div className="flex h-[68vh] min-h-[460px] flex-col overflow-hidden rounded-[1.75rem] bg-line sm:h-[620px] md:rounded-[2.25rem]">
          <ChatWidget />
        </div>
        <p className="mt-5 flex items-center gap-2 text-sm">
          <Sparkles size={14} className="shrink-0 text-accent-text" aria-hidden="true" />
          Answers come from the information on this site. For anything exact, write to{" "}
          <a href={`mailto:${site.email}`} className="cursor-hover underline underline-offset-4">{site.email}</a>.
        </p>
      </div>
    </div>
  );
}
