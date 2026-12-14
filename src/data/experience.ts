export type ExperienceCategory =
  | "AI"
  | "Mobile Apps"
  | "Websites"
  | "ChatBots"
  | "Content Creation"
  | "Consultations";

export interface GalleryImage {
  label: string;
  src?: string; // real screenshot path -- falls back to a flat placeholder tile if omitted
}

export interface ExperienceEntry {
  id: string;
  company: string;
  companyUrl?: string; // link for the "Visit Company" button, omit if none yet
  logoSrc?: string; // real logo image URL -- falls back to the letter badge if omitted
  logoBg?: "light" | "dark"; // "dark" for logos that are white/light and invisible on a white badge
  location: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
  categories: ExperienceCategory[];
  logoInitial: string; // fallback letter logo when logoSrc isn't set
  logoColor?: string; // legacy (unused by the front end; badges use the accent token)
  gallery: GalleryImage[];
}

export const experience: ExperienceEntry[] = [
  {
    id: "hashdev",
    company: "HashDev Solutions",
    companyUrl: "https://hashdevsol.com",
    logoSrc: "/images/hashdev-logo.png",
    logoBg: "light",
    location: "Onsite",
    role: "AI Automation Engineer",
    period: "July 2026 - Present",
    description:
      "Building AI automation systems and workflow integrations as an AI Automation Engineer, onsite.",
    tags: ["AI Automation", "Workflow Automation", "AI Agents"],
    categories: ["AI", "Consultations"],
    logoInitial: "H",
    gallery: [], // Experience cards now use company logos instead of pictures
  },
  {
    id: "cloudgate",
    company: "CloudGate Technologies",
    companyUrl: "https://www.cloudgatetechnologies.com",
    logoSrc: "/images/logos/cloudgate.png",
    logoBg: "light",
    location: "Onsite",
    role: "AI Systems Engineer",
    period: "March 2026 - July 2026",
    description:
      "Embedding AI solutions directly into mobile applications: researching a hybrid ARCore + Depth Anything V2 (ONNX) measurement feature, building ClipGallery — an on-device gallery app with DINOv2-based semantic clustering — and shipping Taskeen, a full Kotlin/XML music player with MediaSession, a foreground service, and notification controls.",
    tags: ["On-Device AI", "ONNX", "Android", "Kotlin", "ARCore", "MVVM"],
    categories: ["AI", "Mobile Apps"],
    logoInitial: "C",
    gallery: [], // Experience cards now use company logos instead of pictures
  },
  {
    id: "shs-creators",
    company: "SHS Creators",
    companyUrl: "https://shscreators.com",
    logoSrc: "/images/logos/shscreators.png",
    location: "Onsite",
    role: "Co-Founder & COO",
    period: "2025 - 2026",
    description:
      "Co-founded and help operate SHS Creators, an AI automation & digital marketing agency — overseeing product direction, AI chatbot and workflow automation delivery, and day-to-day operations.",
    tags: ["Leadership", "AI Agents", "Automation", "Operations"],
    categories: ["Consultations", "AI"],
    logoInitial: "S",
    logoBg: "light",
    gallery: [], // Experience cards now use company logos instead of pictures
  },
  {
    id: "naano",
    company: "Naano",
    companyUrl: "https://www.naano.xyz",
    logoSrc: "/images/logos/naano.png",
    location: "Remote",
    role: "LinkedIn Creator",
    period: "June 2026 - Present",
    description:
      "Active creator on Naano, a B2B LinkedIn creator marketplace — partnering with B2B SaaS brands on sponsored LinkedIn content, with clicks, leads, and pipeline tracked back to each post.",
    tags: ["LinkedIn", "Content Creation", "B2B Marketing"],
    categories: ["Content Creation"],
    logoInitial: "N",
    gallery: [], // the old pictures were AI mock-ups with invented numbers; add real screenshots here when you have them
  },
  {
    id: "optiexperts",
    company: "OptiExperts",
    companyUrl: "https://optiexperts.com",
    logoSrc: "/images/logos/optiexperts.png",
    logoBg: "light",
    location: "Remote",
    role: "Prompt Engineer",
    period: "September 2024 - March 2025",
    description:
      "Designed and refined prompts for AI-powered product description generation and customer support chatbots deployed across Shopify Plus storefronts at a UK-based e-commerce agency, improving output consistency and cutting manual content review time.",
    tags: ["Prompt Engineering", "LLMs", "Chatbots"],
    categories: ["AI", "ChatBots"],
    logoInitial: "O",
    gallery: [], // Experience cards now use company logos instead of pictures
  },
];

export const experienceFilters: ("All" | ExperienceCategory)[] = [
  "All",
  "AI",
  "Mobile Apps",
  "Content Creation",
  "Consultations",
];
