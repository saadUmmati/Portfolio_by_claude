"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/* A YouTube video that loads only when the visitor presses play (no tracking before that).
   Uses the privacy-friendly youtube-nocookie address. */
export default function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[1.75rem] bg-black md:rounded-[2.25rem]">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setOn(true)}
          aria-label={`Play video: ${title}`}
          className="cursor-hover group absolute inset-0 flex flex-col items-center justify-center gap-5 bg-black px-6 text-center text-paper"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-on-accent transition-transform duration-700 group-hover:scale-110">
            <Play size={28} className="ml-1 fill-current" />
          </span>
          <span className="max-w-md font-mono text-label uppercase">{title}</span>
        </button>
      )}
    </div>
  );
}
