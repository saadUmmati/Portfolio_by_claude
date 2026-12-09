"use client";

import type { ComponentType } from "react";

export interface LogoItem {
  label: string;
  Icon: ComponentType<{ size?: number }>;
}

/* Rows of logo chips that scroll forever, each row in the opposite direction.
   Hover pauses the row. Hard edges (no fade overlays). Reduced motion: the rows stop. */
export default function LogoScroller({ rows, durations = [60, 75] }: { rows: LogoItem[][]; durations?: number[] }) {
  return (
    <div className="logo-scroller overflow-hidden rounded-3xl bg-line py-3" aria-hidden="true">
      {rows.map((row, i) => (
        <div key={i} className="logo-row overflow-hidden py-1.5">
          <div
            className={`logo-track flex w-max ${i % 2 ? "logo-track-rev" : ""}`}
            style={{ ["--dur" as string]: `${durations[i % durations.length]}s` }}
          >
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0">
                {row.map((item) => (
                  <div
                    key={`${copy}-${item.label}`}
                    className="mx-1.5 flex shrink-0 items-center gap-3 rounded-2xl bg-line px-5 py-3.5 transition-colors duration-500 hover:bg-accent hover:text-on-accent"
                  >
                    <item.Icon size={24} />
                    <span className="font-mono text-[11px] whitespace-nowrap uppercase">{item.label}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
