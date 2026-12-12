import { services, type Service } from "@/data/services";

// The 4 main services (shown first on /services and in the home Services section).
// Matched by the start of the title so small wording changes do not break it.
export const MAIN_SERVICE_PREFIXES = [
  "On-Device ML Model Integration",
  "Multi-Step Autonomous Agent Systems",
  "n8n / Zapier / Make Workflow Automation",
  "Android Application Development",
];

export const isMainService = (s: Pick<Service, "title">) => MAIN_SERVICE_PREFIXES.some((p) => s.title.startsWith(p));

/** "🧠 AI Agents & Automation" -> "AI Agents & Automation" (the emoji stay in the data, not on screen). */
export const categoryLabel = (c: string) => c.replace(/^[^\p{L}\p{N}]+/u, "").trim();

/** Same category first, then the most shared tags. Never the service itself. */
export function relatedServices(service: Service, count = 3): Service[] {
  return services
    .filter((s) => s.slug !== service.slug)
    .map((s) => ({
      s,
      score: (s.category === service.category ? 10 : 0) + s.tags.filter((t) => service.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((x) => x.s);
}
