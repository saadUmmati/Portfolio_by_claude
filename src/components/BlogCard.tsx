import Link from "next/link";
import type { BlogPost } from "@/data/blog";
import BlogHeaderArt from "@/components/BlogHeaderArt";

export const blogCategory = (p: BlogPost) => p.tags[0] ?? "Article";

// One blog card. "featured" is the large card at the top of the list.
export default function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`cursor-hover group flex h-full overflow-hidden rounded-[1.75rem] bg-line transition-colors duration-700 hover:bg-accent/15 ${
        featured ? "flex-col md:flex-row" : "flex-col"
      }`}
    >
      <div className={`overflow-hidden ${featured ? "h-56 md:h-auto md:w-1/2" : "h-44"}`}>
        <BlogHeaderArt slug={post.slug} className="h-full w-full transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]" />
      </div>
      <div className={`flex flex-1 flex-col p-6 ${featured ? "md:w-1/2 md:p-10" : ""}`}>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase">
          <span className="rounded-full bg-accent px-3 py-1 text-on-accent">{blogCategory(post)}</span>
          <span>{post.date}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{post.readTime} read</span>
        </div>
        <h3 className={`mt-5 leading-snug font-semibold ${featured ? "text-2xl md:text-3xl" : "text-xl"}`}>{post.title}</h3>
        <p className="mt-3 text-sm leading-relaxed">{post.excerpt}</p>
        <span className="mt-auto pt-6 font-mono text-label uppercase underline underline-offset-4">Read article &#8594;</span>
      </div>
    </Link>
  );
}
