import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { linksPage } from "@/data/misc";
import { site } from "@/data/site";
import { display } from "@/components/hero/fonts";

export const metadata: Metadata = {
  title: "Links",
  description: "All my links in one place: projects, services, resume, LinkedIn, GitHub and how to book a call.",
  alternates: { canonical: "/links" },
};

// Link-in-bio page: one column, big soft buttons.
export default function LinksPage() {
  return (
    <div className="container-page mx-auto max-w-xl py-10 sm:py-12 md:py-16">
      <div className="text-center">
        <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full bg-line">
          <Image src="/images/profile-image.jpg" alt={site.name} fill sizes="224px" quality={95} className="object-cover" priority />
        </div>
        <h1 className={`${display.className} mt-6 text-[clamp(2rem,6vw,3rem)] leading-[1] font-black tracking-tight uppercase`}>{site.name}</h1>
        <p className="mt-3 font-mono text-label uppercase">{site.title}</p>
        <p className="mx-auto mt-4 max-w-sm text-sm">{linksPage.intro}</p>
        <p className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full bg-line px-4 py-2 text-xs">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
          {site.availability}
        </p>
      </div>

      <div className="mt-12 space-y-10">
        {linksPage.groups.map((group) => (
          <section key={group.heading} aria-label={group.heading}>
            <p className="mb-4 font-mono text-label uppercase">{group.heading}</p>
            <ul className="space-y-3">
              {group.items.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    className="cursor-hover group flex items-center gap-4 rounded-3xl bg-line px-5 py-4 transition-colors duration-700 hover:bg-accent hover:text-on-accent"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-line"><item.Icon size={18} /></span>
                    <span className="flex-1">
                      <span className="block font-medium">{item.label}</span>
                      {item.description && <span className="block text-xs opacity-80">{item.description}</span>}
                    </span>
                    <ArrowUpRight size={17} className="shrink-0 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
