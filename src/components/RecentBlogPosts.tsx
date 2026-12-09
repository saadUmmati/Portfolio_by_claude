import Link from "next/link";
import { blogPosts } from "@/data/blog";
import Reveal from "@/components/Reveal";
import BlogCard from "@/components/BlogCard";
import SectionHeader from "@/components/kit/SectionHeader";

export default function RecentBlogPosts() {
  const recent = blogPosts.slice(0, 3);

  return (
    <section className=" py-20 md:py-32">
      <div className="container-page">
        <div className="flex items-end justify-between gap-8">
          <SectionHeader
            index="05"
            label="Journal"
            title="Recent writing"
            intro="Latest insights on AI, mobile, and software engineering."
          />
          <Link href="/blog" className="cursor-hover hidden shrink-0 font-mono text-label uppercase underline underline-offset-4 md:block">
            All posts &#8594;
          </Link>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {recent.map((post, i) => (
            <Reveal key={post.slug} delay={i * 100} className="h-full">
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>

        <Link href="/blog" className="mt-8 block font-mono text-label uppercase underline underline-offset-4 md:hidden">
          All posts &#8594;
        </Link>
      </div>
    </section>
  );
}
