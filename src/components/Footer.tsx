"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Sparkles } from "lucide-react";
import { site } from "@/data/site";
import { footerColumns, footerSocials } from "@/data/misc";
import BackToTop from "@/components/BackToTop";
import NewsletterForm from "@/components/NewsletterForm";
import FollowingPointerCard from "@/components/FollowingPointerCard";
import Cubes from "@/components/rb/Cubes/Cubes";
import { useDesktopFx } from "@/lib/usePointerFine";
import { useIsDark } from "@/lib/useIsDark";

const linkCls = "cursor-hover inline-block transition-all duration-500 hover:translate-x-1 hover:text-accent-text";

/* Footer: left side logo, tagline and contact; right side four link columns (pages, more, contact, socials);
   a thin line; then the copyright. The background is React Bits Cubes (flat violet edges on black or slate).
   Cubes is a canvas, so it is desktop only; phones get the plain footer. */
export default function Footer() {
  const desktop = useDesktopFx();
  const dark = useIsDark();

  return (
    <footer className="relative isolate mt-20 overflow-hidden bg-bg pt-20 pb-10">
      {desktop && (
        <div aria-hidden="true" className="absolute top-1/2 left-1/2 z-0 aspect-square w-full -translate-x-1/2 -translate-y-1/2 opacity-70 blur-[1.5px]">
          <Cubes
            key={dark ? "dark" : "light"}
            gridSize={20}
            gap={4}
            faceColor={dark ? "#000000" : "#e2e8f0"}
            edgeColor="#8b5cf6"
            edgeWidth={1}
            edgeStyle="solid"
            shading={0}
            maxAngle={32}
            radius={3}
            rippleOnClick
            rippleColor="#8b5cf6"
            autoAnimate={false}
            intro={false}
            dpr={1}
          />
        </div>
      )}

      {/* the content lets the mouse through to the cubes, only links and the box catch it */}
      <div className="container-page pointer-events-none relative z-10 [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
        <FollowingPointerCard title="Follow along" className="pointer-events-auto rounded-3xl bg-line p-6 backdrop-blur-md sm:p-8">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-widest text-accent-text uppercase">
                <Sparkles size={13} /> Stay in the loop
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                Get updates on AI, on-device engineering &amp; freelancing
              </h3>
              <p className="mt-1 text-sm">Follow along on LinkedIn: no spam, just real work and lessons learned.</p>
            </div>
            <NewsletterForm />
          </div>
        </FollowingPointerCard>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                <Image src="/images/profile-image.jpg" alt={site.name} fill sizes="88px" quality={95} className="object-cover" />
              </div>
              <span className="font-semibold">{site.name}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm">{site.tagline}</p>
            <div className="mt-5 space-y-2.5 text-sm">
              <a href={`mailto:${site.email}`} className="group flex items-center gap-2 hover:text-accent-text">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-line"><Mail size={13} /></span>
                {site.email}
              </a>
              <p className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-line"><MapPin size={13} /></span>
                {site.location}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {footerColumns.map((col) => ({ ...col, links: col.heading === "Contact" ? col.links.filter((l) => l.label !== "LinkedIn" && l.label !== "GitHub") : col.links })).map((col) => (
              <div key={col.heading}>
                <h3 className="font-mono text-label uppercase">{col.heading}</h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.href.startsWith("/") ? (
                        <Link href={l.href} className={linkCls}>{l.label}</Link>
                      ) : (
                        <a href={l.href} target="_blank" rel="noreferrer" className={linkCls}>{l.label}</a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="font-mono text-label uppercase">Socials</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {footerSocials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className={`${linkCls} inline-flex items-center gap-2`}>
                      <s.Icon size={14} /> {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="my-10 h-px w-full bg-ink/20" />

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-sm">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
