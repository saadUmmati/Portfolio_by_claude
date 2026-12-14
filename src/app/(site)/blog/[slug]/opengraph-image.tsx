import { ImageResponse } from "next/og";
import { blogPosts } from "@/data/blog";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Blog article";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

// Each article gets its own share picture: category, title, date and your name.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug) ?? blogPosts[0];
  const title = post.title.length > 90 ? post.title.slice(0, 87) + "..." : post.title;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#000000", color: "#e2e8f0", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 28, letterSpacing: 3, textTransform: "uppercase" }}>
          <div style={{ width: 24, height: 24, background: "#8b5cf6" }} />
          <div>{post.tags[0] ?? "Article"}</div>
          <div style={{ color: "#8b5cf6" }}>{post.date}</div>
        </div>
        <div style={{ fontSize: title.length > 60 ? 64 : 76, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
          <div>{site.name}</div>
          <div style={{ color: "#8b5cf6" }}>{site.url.replace("https://", "")}</div>
        </div>
      </div>
    ),
    size
  );
}
