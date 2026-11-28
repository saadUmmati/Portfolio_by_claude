"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import MenuOverlay from "@/components/MenuOverlay";
import { display } from "@/components/hero/fonts";
import { services } from "@/data/services";
import { projects } from "@/data/projects";

const FOCUS = ["On-device AI", "LLM agents", "Automation", "Android apps"];
const COMPANY = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Journal" },
  { href: "/resume", label: "Resume ↗", external: true },
];
const topServices = services.slice(0, 4);

/* A floating pill: wordmark, five links, one call to action. Services opens a soft panel underneath.
   On phones it shrinks to the wordmark and a Menu button. */
export default function Navbar() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setMega(false), [pathname]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setMega(false);
    const s = () => setScrolled(window.scrollY > 40);
    window.addEventListener("keydown", k);
    window.addEventListener("scroll", s, { passive: true });
    s();
    return () => { window.removeEventListener("keydown", k); window.removeEventListener("scroll", s); };
  }, []);

  const link = "cursor-hover rounded-full px-4 py-2 text-[15px] transition-colors hover:bg-line";
  const col = "px-4 py-3";
  const item = "block rounded-lg px-3 py-2 text-[17px] font-medium transition-colors hover:bg-line";

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-[60] px-3 md:top-4 md:px-6" onMouseLeave={() => setMega(false)}>
        <div className="relative mx-auto max-w-[1180px]">
          <div
            className={`glass flex h-14 items-center justify-between rounded-full pr-2 pl-6 transition-[background-color] duration-300 md:h-[3.75rem] ${
              scrolled ? "" : "bg-transparent! backdrop-blur-none!"
            }`}
          >
            <Link href="/" className={`${display.className} cursor-hover text-lg font-extrabold tracking-wide`} style={{ fontVariationSettings: "'wdth' 125" }}>
              SAAD
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
              <Link href="/#work" className={link}>Work</Link>
              <button
                aria-expanded={mega}
                aria-controls="mega"
                onMouseEnter={() => setMega(true)}
                onFocus={() => setMega(true)}
                onClick={() => setMega((m) => !m)}
                className={`${link} flex items-center gap-1 ${mega ? "bg-line" : ""}`}
              >
                Services <ChevronDown size={14} className={`transition-transform ${mega ? "rotate-180" : ""}`} />
              </button>
              <Link href="/#about" className={link}>About</Link>
              <Link href="/#experience" className={link}>Experience</Link>
              <Link href="/blog" className={link}>Journal</Link>
            </nav>

            <div className="flex items-center gap-1.5 md:gap-2">
              <div className="hidden sm:block"><ThemeToggle /></div>
              <Link href="/resume" target="_blank" className={`${link} hidden xl:block`}>Resume</Link>
              <Link
                href="/#contact"
                className="cursor-hover inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 font-mono text-xs tracking-[0.06em] text-on-accent uppercase md:px-5"
              >
                <span className="hidden sm:inline">Start a project</span>
                <span className="sm:hidden">Contact</span>
                <ArrowUpRight size={14} />
              </Link>
              <button onClick={() => setMenu(true)} className="cursor-hover rounded-full bg-line px-4 py-2.5 font-mono text-xs tracking-[0.06em] uppercase lg:hidden">
                Menu
              </button>
            </div>
          </div>

          {mega && (
            <div id="mega" className="glass absolute inset-x-0 top-[calc(100%+0.6rem)] hidden rounded-3xl p-3 lg:block" onMouseEnter={() => setMega(true)}>
              <div className="grid grid-cols-[repeat(4,1fr)_1.2fr] gap-2">
                <div className={col}>
                  <p className="px-3 font-mono text-label uppercase">Services</p>
                  <ul className="mt-3">
                    {topServices.map((s) => (<li key={s.slug}><Link href={`/services/${s.slug}`} className={item}>{s.title.replace(/\s*\(.*\)$/, "")}</Link></li>))}
                    <li><Link href="/services" className={`${item} text-accent-text`}>All {services.length} services &#8594;</Link></li>
                  </ul>
                </div>
                <div className={col}>
                  <p className="px-3 font-mono text-label uppercase">Focus areas</p>
                  <ul className="mt-3">{FOCUS.map((f) => (<li key={f}><Link href="/services" className={item}>{f}</Link></li>))}</ul>
                </div>
                <div className={col}>
                  <p className="px-3 font-mono text-label uppercase">Featured projects</p>
                  <ul className="mt-3">
                    {projects.slice(0, 3).map((p) => (<li key={p.slug}><Link href={`/projects/${p.slug}`} className={item}>{p.title}</Link></li>))}
                    <li><Link href="/projects" className={`${item} text-accent-text`}>All {projects.length} projects &#8594;</Link></li>
                  </ul>
                </div>
                <div className={col}>
                  <p className="px-3 font-mono text-label uppercase">Company</p>
                  <ul className="mt-3">
                    {COMPANY.map((c) => (<li key={c.label}><Link href={c.href} target={c.external ? "_blank" : undefined} className={item}>{c.label}</Link></li>))}
                  </ul>
                </div>
                <div className="flex flex-col justify-between gap-6 rounded-2xl bg-accent p-6 text-on-accent">
                  <p className="font-mono text-label uppercase">Open to new projects</p>
                  <p className={`${display.className} text-[1.7rem] leading-[1.08] font-extrabold`}>Got an AI product in mind?</p>
                  <Link href="/#contact" className="inline-flex items-center gap-2 self-start rounded-full bg-black px-5 py-3 font-mono text-xs tracking-[0.06em] text-paper uppercase">
                    Start a project <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* The bar floats over the page, so inner pages get a little room above their content. */}
      {pathname !== "/" && <div aria-hidden="true" className="h-20 md:h-24" />}

      <MenuOverlay open={menu} onClose={() => setMenu(false)} />
    </>
  );
}
