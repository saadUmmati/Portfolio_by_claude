"use client";

import ThoughtLine from "@/components/rb/ThoughtLine/ThoughtLine";

// One consistent "the AI is working" line, used wherever the site calls an AI API.
export default function AiThinking({ label = "Thinking", steps, className = "" }: { label?: string; steps?: string[]; className?: string }) {
  return (
    <div className={className} role="status" aria-live="polite">
      <ThoughtLine working label={label} steps={steps} glyph="sparkle" shimmer={false} fontSize={14} showTimer />
    </div>
  );
}
