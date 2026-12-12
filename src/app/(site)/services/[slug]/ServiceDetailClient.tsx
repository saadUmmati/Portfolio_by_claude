"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Clock, RefreshCw } from "lucide-react";
import { site } from "@/data/site";
import { display } from "@/components/hero/fonts";
import FaqAccordion from "@/components/FaqAccordion";
import ProjectGallery, { type GalleryItem } from "@/components/ProjectGallery";

interface ServiceView {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  longDescription: string;
  tags: string[];
  whatsIncluded: string[];
  deliveryDays: number;
  revisions: string;
  faqs: { question: string; answer: string }[];
}

interface Related {
  slug: string;
  title: string;
  blurb: string;
  category: string;
  image?: string;
}

function Block({ n, label, children }: { n: string; label: string; children: React.ReactNode }) {
  return (
    <section className="mt-14 first:mt-0 md:mt-20">
      <p className="flex items-center gap-3 font-mono text-label uppercase">
        <span>{n}</span>
        <span className="h-px w-10 bg-ink" />
        <span>{label}</span>
      </p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function ServiceDetailClient({
  service,
  gallery,
  related,
  main,
}: {
  service: ServiceView;
  gallery: GalleryItem[];
  related: Related[];
  main: boolean;
}) {
  // The steps come straight from this service's own data: call, quote, delivery time, revisions.
  const steps = [
    { title: "A quick call", text: "We talk through your project and its scope." },
    { title: "A custom quote", text: "Every project is priced on its own scope." },
    { title: service.deliveryDays > 0 ? "Delivery" : "Ongoing work", text: service.deliveryDays > 0 ? `Typical delivery: ${service.deliveryDays} days.` : "An ongoing engagement, not a fixed delivery." },
    { title: "Revisions", text: `${service.revisions} included.` },
  ];
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <div className="container-page py-8 sm:py-10 md:py-14">
      <Link href="/services" className="cursor-hover inline-flex items-center gap-1.5 font-mono text-label uppercase underline-offset-4 hover:underline">
        <ArrowLeft size={14} /> All services
      </Link>

      {/* Hero: title and a one-line promise */}
      <header className="mt-8 md:mt-12">
        <p className="flex flex-wrap items-center gap-3 font-mono text-label uppercase">
          <span>{service.category}</span>
          {main && <span className="rounded-full bg-accent px-3 py-1 text-[11px] text-on-accent">Main service</span>}
        </p>
        <h1 className={`${display.className} mt-5 max-w-5xl text-[clamp(2.1rem,5.6vw,4.6rem)] leading-[1] font-black tracking-tight uppercase`}>
          {service.title}
        </h1>
        <p className="mt-6 max-w-2xl text-xl">{service.shortDescription}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {service.tags.map((t) => (
            <li key={t} className="rounded-full bg-line px-3 py-1 text-xs">
              {t}
            </li>
          ))}
        </ul>
        <Link
          href="/#contact"
          className="cursor-hover mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-mono text-xs tracking-[0.08em] text-on-accent uppercase transition-opacity duration-500 hover:opacity-85"
        >
          Start a project <ArrowUpRight size={14} />
        </Link>
      </header>

      <div className="mt-14 flex flex-col gap-10 lg:mt-20 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        {/* Side column */}
        <aside className="order-first lg:order-last lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl bg-line p-6">
            <p className="font-mono text-[11px] uppercase opacity-70">Pricing</p>
            <p className="mt-1 text-2xl font-semibold">Custom quote</p>
            <p className="mt-2 text-sm opacity-85">Every project&apos;s scope is different. Let&apos;s talk about yours on a quick call.</p>
            <div className="mt-5 space-y-3 pt-5 text-sm">
              <div className="flex items-center gap-2">
                <Clock size={15} aria-hidden="true" />
                {service.deliveryDays > 0 ? `Typical delivery: ${service.deliveryDays} days` : "Ongoing engagement"}
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw size={15} aria-hidden="true" />
                {service.revisions}
              </div>
            </div>
            <Link
              href="/schedule"
              className="cursor-hover mt-6 block rounded-full bg-ink px-4 py-3 text-center text-sm font-medium text-bg transition-colors duration-500 hover:bg-accent hover:text-on-accent"
            >
              Book a call
            </Link>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="cursor-hover mt-3 block rounded-full bg-line px-4 py-3 text-center text-sm font-medium transition-colors duration-500 hover:bg-accent/15"
            >
              Message on WhatsApp
            </a>
          </div>
        </aside>

        <div className="min-w-0">
          <Block n={num()} label="Overview">
            <p className="text-body max-w-2xl">{service.longDescription}</p>
          </Block>

          <Block n={num()} label="What you get">
            <ul className="grid gap-3 sm:grid-cols-2">
              {service.whatsIncluded.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-3xl bg-line p-5 text-sm">
                  <Check size={16} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Block>

          <Block n={num()} label="How it works">
            <ol className="grid gap-3 sm:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s.title} className="rounded-3xl bg-line p-5">
                  <p className="font-mono text-[11px] uppercase opacity-70">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-2 font-semibold">{s.title}</p>
                  <p className="mt-1 text-sm opacity-85">{s.text}</p>
                </li>
              ))}
            </ol>
          </Block>

          {gallery.length > 0 && (
            <Block n={num()} label="Example deliverables">
              <p className="mb-5 max-w-2xl text-sm opacity-80">Illustrative examples of what this kind of work can look like. They are not screenshots of client work.</p>
              <ProjectGallery items={gallery} />
            </Block>
          )}

          {service.faqs.length > 0 && (
            <Block n={num()} label="Questions">
              <FaqAccordion items={service.faqs} />
            </Block>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20 md:mt-28">
          <p className="flex items-center gap-3 font-mono text-label uppercase">
            <span className="h-px w-10 bg-ink" />
            <span>Related services</span>
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/services/${r.slug}`}
                  className="cursor-hover group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-line transition-colors duration-700 hover:bg-accent/15"
                >
                  <span className="relative block aspect-[16/10] w-full overflow-hidden">
                    {r.image && (
                      <Image
                        src={r.image}
                        alt=""
                        fill
                        quality={90}
                        sizes="(min-width: 768px) 380px, 100vw"
                        className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                      />
                    )}
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="font-mono text-[11px] uppercase opacity-70">{r.category}</span>
                    <span className="mt-2 font-semibold">{r.title}</span>
                    <span className="mt-2 text-sm opacity-85">{r.blurb}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-16 rounded-[1.75rem] bg-line p-8 text-center md:mt-24 md:rounded-[2.25rem] md:p-14">
        <p className={`${display.className} text-[clamp(1.6rem,4vw,3rem)] leading-[1] font-black uppercase`}>Have this in mind?</p>
        <p className="mx-auto mt-4 max-w-lg text-sm opacity-85">Tell me what you want to build and I will reply with a clear scope and a custom quote.</p>
        <Link
          href="/#contact"
          className="cursor-hover mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-mono text-xs tracking-[0.08em] text-on-accent uppercase transition-opacity duration-500 hover:opacity-85"
        >
          Start a project <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
