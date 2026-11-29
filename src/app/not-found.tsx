import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "404 - Page not found",
  robots: { index: false, follow: false },
};

const LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Journal" },
  { href: "/resume", label: "Resume" },
];

// A calm 404: a clear message, three ways forward, and your portrait on a violet panel.
export default function NotFound() {
  return (
    <main className="relative min-h-svh overflow-hidden bg-black text-paper">
      <header className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-6 md:px-10">
        <Link href="/" className="text-lg font-extrabold tracking-wide" style={{ fontVariationSettings: "'wdth' 125" }}>
          SAAD
        </Link>
        <Link href="/#contact" className="glass rounded-full px-5 py-2.5 font-mono text-xs tracking-[0.06em] uppercase">
          Contact
        </Link>
      </header>

      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 pt-6 pb-20 md:min-h-[calc(100svh-6rem)] md:grid-cols-12 md:px-10 md:pb-0">
        <div className="md:col-span-7">
          <p className="font-mono text-label uppercase">Error 404</p>
          <h1 className="mt-6 text-[clamp(2.6rem,6.6vw,5.75rem)] leading-[0.98] font-black tracking-tight" style={{ fontVariationSettings: "'wdth' 100" }}>
            This page took a different route.
          </h1>
          <p className="text-body mt-6 max-w-lg">
            The page you’re looking for doesn’t exist or has moved. Here’s where to go next.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/" className="rounded-full bg-accent px-7 py-3.5 font-mono text-xs tracking-[0.08em] text-on-accent uppercase">
              Back to home
            </Link>
            <Link href="/#work" className="rounded-full bg-line px-7 py-3.5 font-mono text-xs tracking-[0.08em] uppercase transition-colors hover:bg-paper hover:text-black">
              See my work
            </Link>
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 font-mono text-label uppercase">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="underline underline-offset-4 hover:text-accent-text">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5">
          <div className="relative mx-auto aspect-[928/1152] w-full max-w-[26rem] overflow-hidden rounded-3xl bg-black md:ml-auto">
            <Image
              src="/images/saad-404.webp"
              alt={`${site.name}, shrugging: no idea where this page went`}
              fill
              priority
              quality={95}
              sizes="(min-width: 768px) 416px, 90vw"
              className="object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-5 text-[clamp(5rem,12vw,8.5rem)] leading-none font-black text-paper select-none"
              style={{ fontVariationSettings: "'wdth' 125" }}
            >
              404
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
