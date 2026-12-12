export interface MeetingType {
  slug: string;
  title: string;
  duration: string;
  description: string;
  active: boolean;
}

// Each active meeting type gets its own /schedule/[slug] booking page with a Calendly embed.
// The slug MUST match the last part of the matching Calendly event link: calendly.com/<your-name>/<slug>
export const meetingTypes: MeetingType[] = [
  {
    slug: "project-discussion",
    title: "Project Discussion",
    duration: "30 min",
    description: "Tell me about your project: what you want to build, the timeline, and what it should cost. You leave with a clear next step and a quote.",
    active: true,
  },
  {
    slug: "technical-consultation",
    title: "Technical Consultation",
    duration: "45 min",
    description: "Expert advice on your AI, Android, automation or web project: architecture, tech stack and the best way to get it built.",
    active: true,
  },
  {
    slug: "quick-questions",
    title: "Quick Questions",
    duration: "15 min",
    description: "A short call for a quick question and immediate guidance.",
    active: true,
  },
];

export const scheduleStats = [
  { label: "1-1 Meetings", value: "30+" },
  { label: "Happy Clients", value: "12+" },
  { label: "Years Experience", value: "2+" },
];
