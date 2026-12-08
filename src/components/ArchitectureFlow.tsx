import type { ArchNode } from "@/data/projectStories";

// Simple architecture / data-flow diagram built from the project's own stages.
// Reads left to right on desktop and top to bottom on phones.
export default function ArchitectureFlow({ nodes }: { nodes: ArchNode[] }) {
  return (
    <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-stretch md:gap-0">
      {nodes.map((n, i) => (
        <li key={n.label} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row md:gap-0">
          <div className="w-full flex-1 rounded-3xl bg-line px-5 py-5 md:h-full">
            <p className="font-mono text-[11px] uppercase opacity-70">{String(i + 1).padStart(2, "0")}</p>
            <p className="mt-2 text-base font-semibold">{n.label}</p>
            <p className="mt-1 text-sm opacity-80">{n.detail}</p>
          </div>
          {i < nodes.length - 1 && (
            <span aria-hidden="true" className="px-2 font-mono text-lg text-accent-text md:px-3">
              <span className="md:hidden">&#8595;</span>
              <span className="hidden md:inline">&#8594;</span>
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
