import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /api and the CMS are not pages. Internal pages (/design, /style-guide, /resume, /chat) carry their own
      // "noindex" tag, which search engines can only read if they are allowed to open the page.
      disallow: ["/api/", "/studio"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
