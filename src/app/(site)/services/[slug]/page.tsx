import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { categoryLabel, isMainService, relatedServices } from "@/data/serviceMeta";
import { serviceGallery, bestImage } from "@/lib/serviceImages";
import { site } from "@/data/site";
import { breadcrumbLd } from "@/lib/breadcrumb";
import ServiceDetailClient from "./ServiceDetailClient";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  const ogTitle = `${service.title} - ${site.name}`;
  const img = bestImage(service.gallery.find((g) => g.src)?.src);
  return {
    title: service.title,
    description: service.shortDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: ogTitle,
      description: service.shortDescription,
      type: "website",
      url: `/services/${service.slug}`,
      images: img ? [{ url: img, alt: service.title }] : undefined,
    },
    twitter: { card: "summary_large_image", title: ogTitle, description: service.shortDescription, images: img ? [img] : undefined },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const gallery = serviceGallery(service);
  const related = relatedServices(service, 3).map((s) => ({
    slug: s.slug,
    title: s.title,
    blurb: s.shortDescription,
    category: categoryLabel(s.category),
    image: bestImage(s.gallery.find((g) => g.src)?.src),
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    serviceType: categoryLabel(service.category),
    url: `${site.url}/services/${service.slug}`,
    image: gallery[0] ? `${site.url}${gallery[0].src}` : undefined,
    provider: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: "Services", path: "/services" }, { name: service.title, path: `/services/${service.slug}` }])) }} />
      <ServiceDetailClient
        service={{
          slug: service.slug,
          title: service.title,
          category: categoryLabel(service.category),
          shortDescription: service.shortDescription,
          longDescription: service.longDescription,
          tags: service.tags,
          whatsIncluded: service.whatsIncluded,
          deliveryDays: service.deliveryDays,
          revisions: service.revisions,
          faqs: service.faqs,
        }}
        gallery={gallery}
        related={related}
        main={isMainService(service)}
      />
    </>
  );
}
