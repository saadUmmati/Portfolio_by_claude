import {
  FaLinkedin,
  FaGithub,
  FaWhatsapp,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import {
  Home,
  User,
  Briefcase,
  BookOpen,
  Star,
  CalendarDays,
  MessageCircle,
  Mail,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import { site } from "./site";
import type { ComponentType } from "react";

export type LinkIcon = ComponentType<{ size?: number; className?: string }>;

export const techStack: string[][] = [
  ["Kotlin", "Android", "MVVM", "XML", "Jetpack", "WorkManager", "Hilt", "Room"],
  [
    "ONNX",
    "DINOv2",
    "CLIP",
    "TensorFlow Lite",
    "Python",
    "PyTorch",
    "Machine Learning",
    "Computer Vision",
  ],
  [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Firebase",
    "REST APIs",
    "Git",
  ],
];

export const faqs = [
  {
    question: "Do you build on-device AI features, not just cloud-based AI?",
    answer:
      "Yes. On-device AI is my specialty: I optimize models (ONNX, TFLite, quantization) to run directly on the phone, so features are faster, more private and work offline. Most teams bolt AI onto a backend; I build it into the app itself.",
  },
  {
    question: "Can you build AI chatbots and automation systems?",
    answer:
      "Yes, this is a core part of my work: RAG-based chatbots, LLM-powered agents, and workflow automation (n8n, API integrations) that connect your tools and remove repetitive manual work.",
  },
  {
    question: "Can you build a full Android app from scratch?",
    answer:
      "Yes. I build native Android apps in Kotlin with MVVM architecture, from the first screens to a finished, tested app that another developer can maintain.",
  },
  {
    question: "Do you also do full-stack web development?",
    answer:
      "Yes. I work across React and Next.js front ends and Node.js backends, especially for AI-integrated products, and I handle both sides rather than just one.",
  },
  {
    question: "Are you available for new projects and roles?",
    answer:
      "Yes. I am open to freelance projects, contract work and full-time roles. Tell me what you have in mind and I will reply with a clear next step and a custom quote.",
  },
];


export interface QuickLink {
  label: string;
  description?: string;
  href: string;
  Icon: LinkIcon;
  external?: boolean;
  brandColor?: string; // real platform brand color, for external links with an actual brand identity
}

export const linksPage = {
  intro: "All my links in one place — explore the site, book a call, or reach out directly.",
  groups: [
    {
      heading: "Explore",
      items: [
        { label: "Home", description: "Portfolio overview", href: "/", Icon: Home },
        { label: "About Me", description: "My background & specialties", href: "/#about", Icon: User },
        { label: "Services", description: "What I can build for you", href: "/services", Icon: Briefcase },
        { label: "Projects", description: "Real projects I've shipped", href: "/projects", Icon: Sparkles },
        { label: "Work Experience", description: "My professional journey", href: "/#experience", Icon: Sparkles },
        { label: "Blog", description: "Writing on AI & mobile dev", href: "/blog", Icon: BookOpen },
        { label: "Testimonials", description: "What clients say", href: "/testimonials", Icon: Star },
        { label: "FAQ", description: "Common questions answered", href: "/#faq", Icon: HelpCircle },
      ] as QuickLink[],
    },
    {
      heading: "Connect",
      items: [
        { label: "Schedule a Call", description: "Book a 1-1 meeting", href: "/schedule", Icon: CalendarDays },
        { label: "Chat with my AI Assistant", description: "Instant answers, 24/7", href: "/chat", Icon: MessageCircle },
        { label: "WhatsApp", description: "Message me directly", href: `https://wa.me/${site.whatsapp}`, Icon: FaWhatsapp, external: true },
        { label: "Email", description: site.email, href: `mailto:${site.email}`, Icon: Mail },
      ] as QuickLink[],
    },
    {
      heading: "Follow",
      items: [
        { label: "LinkedIn", description: "12,000+ followers", href: site.socials.linkedin, Icon: FaLinkedin, external: true },
        { label: "GitHub", description: "Code & open-source work", href: site.socials.github, Icon: FaGithub, external: true },
      ] as QuickLink[],
    },
  ],
};

export interface FooterLink {
  label: string;
  href: string;
  placeholder?: boolean; // true = not a real destination yet, replace before launch
}

// Mirrors the reference site's 4-column footer structure exactly. Items that don't
// map to something you actually have yet are marked placeholder: true (href="#").
export const footerColumns: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About Me", href: "/#about" },
      { label: "Services", href: "/services" },
      { label: "Projects", href: "/projects" },
      { label: "Experience", href: "/#experience" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    heading: "More",
    links: [
      { label: "Testimonials", href: "/testimonials" },
      { label: "Schedule a Call", href: "/schedule" },
      { label: "FAQ", href: "/#faq" },
      { label: "All Links", href: "/links" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Email", href: `mailto:${site.email}` },
      { label: "WhatsApp", href: `https://wa.me/${site.whatsapp}` },
      { label: "LinkedIn", href: site.socials.linkedin },
      { label: "GitHub", href: site.socials.github },
    ],
  },
];

export interface SocialIconLink {
  label: string;
  href: string;
  Icon: IconType;
  placeholder?: boolean;
}

export const footerSocials: SocialIconLink[] = [
  { label: "LinkedIn", href: site.socials.linkedin, Icon: FaLinkedin },
  { label: "GitHub", href: site.socials.github, Icon: FaGithub },
];
