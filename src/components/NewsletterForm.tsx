"use client";

import { FaLinkedin } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import Magnet from "@/components/rb/Magnet/Magnet";
import { useDesktopFx } from "@/lib/usePointerFine";

// Note: a true one-click "auto-follow" isn't something any browser or LinkedIn
// itself allows -- following a page requires the visitor's own logged-in action,
// by design. This does the closest honest equivalent: one click opens your LinkedIn
// company page, where they can follow with a single additional click of their own.
export default function NewsletterForm() {
  const desktop = useDesktopFx();
  const link = (
    <a
      href={site.socials.linkedinCompany}
      target="_blank"
      rel="noreferrer"
      className="cursor-hover flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent hover:opacity-90"
    >
      <FaLinkedin size={16} />
      Follow on LinkedIn
      <ArrowUpRight size={14} />
    </a>
  );
  // Magnet: the button leans toward the mouse as it gets close (desktop only)
  return desktop ? (
    <Magnet padding={90} magnetStrength={3} maxOffset={22}>
      {link}
    </Magnet>
  ) : (
    link
  );
}
