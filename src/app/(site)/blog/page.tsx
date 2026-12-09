import type { Metadata } from "next";
import { blogPosts } from "@/data/blog";
import SectionHeader from "@/components/kit/SectionHeader";
import BlogExplorer from "@/components/BlogExplorer";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insights on AI, automation, and software engineering.",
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
