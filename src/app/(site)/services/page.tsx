import type { Metadata } from "next";
import { services } from "@/data/services";
import { categoryLabel, isMainService } from "@/data/serviceMeta";
import { bestImage } from "@/lib/serviceImages";
import { site } from "@/data/site";
import SectionHeader from "@/components/kit/SectionHeader";
import GlobeSection from "@/components/GlobeSection";
import ServicesExplorer, { type ServiceCard } from "@/components/ServicesExplorer";

const description = "AI agents, workflow automation, on-device AI, Android and full-stack web services, each with a clear scope and a custom quote.";

export const metadata: Metadata = {
  title: "Services",
  description,
  alternates: { canonical: "/services" },
  openGraph: { title: `Services - ${site.name}`, description, url: "/services", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Muhammad Saad Ahmed - AI Engineer" }] },
};

export default function ServicesPage() {
  const cards: ServiceCard[] = services
    .map((s) => ({
      slug: s.slug,
      title: s.title,
      category: categoryLabel(s.category),
      blurb: s.shortDescription,
      tags: s.tags,
      image: bestImage(s.gallery.find((g) => g.src)?.src),
      main: isMainService(s),
    }))
    .sort((a, b) => Number(b.main) - Number(a.main)); // stable: the 4 main services first, the rest keep their order

  return (
    <div className="container-page py-10 sm:py-12 md:py-16">
      <SectionHeader
        index="00"
        label="Services"
        title="What I can build for you"
        typewriter
        intro={`${services.length} services across AI agents and automation, on-device AI, mobile, web and consulting. Every one is scoped on a short call and quoted for your project.`}
      />
      <ServicesExplorer services={cards} />
      <GlobeSection />
    </div>
  );
}
