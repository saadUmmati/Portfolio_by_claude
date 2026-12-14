import type { Metadata } from "next";
import { blogPosts } from "@/data/blog";
import SectionHeader from "@/components/kit/SectionHeader";
import BlogExplorer from "@/components/BlogExplorer";

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical articles on AI agents, automation, on-device AI and freelancing, written from real project experience.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <div className="container-page py-10 sm:py-12 md:py-16">
      <SectionHeader index="00" label="Journal" title="Blog" intro="Insights on AI, automation, and software engineering." />
      <BlogExplorer posts={blogPosts} />
    </div>
  );
}
