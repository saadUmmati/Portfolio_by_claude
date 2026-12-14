import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts, type BlogBlock } from "@/data/blog";
import { site } from "@/data/site";
import { breadcrumbLd } from "@/lib/breadcrumb";
import BlogHeaderArt from "@/components/BlogHeaderArt";
import BlogSummarizeButton from "@/components/BlogSummarizeButton";
import BlogCard, { blogCategory } from "@/components/BlogCard";
import ShareLinks from "@/components/ShareLinks";
import ArticleToc from "@/components/ArticleToc";
import { display } from "@/components/hero/fonts";

function toPlainText(blocks: BlogBlock[]): string {
  return blocks.map((b) => (b.type === "list" ? b.items.join(". ") : b.text)).join("\n\n");
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  const ogTitle = `${post.title} - ${site.name}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: ogTitle, description: post.excerpt, type: "article", url: `/blog/${post.slug}` },
    twitter: { card: "summary_large_image", title: ogTitle, description: post.excerpt },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = blogPosts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const post = blogPosts[index];
  const prev = blogPosts[(index - 1 + blogPosts.length) % blogPosts.length];
  const next = blogPosts[(index + 1) % blogPosts.length];
  const toc = post.content.filter((b) => b.type === "h2").map((b) => ({ id: slugify((b as { text: string }).text), text: (b as { text: string }).text }));
  const url = `${site.url}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    keywords: post.tags.join(", "),
    url,
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <div className="container-page py-10 sm:py-12 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])) }} />
      <Link href="/blog" className="cursor-hover inline-flex items-center gap-1.5 font-mono text-label uppercase underline-offset-4 hover:underline">
        &#8592; All articles
      </Link>

      <header className="mx-auto mt-8 max-w-4xl md:mt-12">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase">
          <span className="rounded-full bg-accent px-3 py-1 text-on-accent">{blogCategory(post)}</span>
          <span>{post.date}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{post.readTime} read</span>
        </div>
        <h1 className={`${display.className} mt-6 text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1] font-black tracking-tight uppercase`}>{post.title}</h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed">{post.excerpt}</p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <ul className="flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <li key={t} className="rounded-full bg-line px-3 py-1 text-xs">{t}</li>
            ))}
          </ul>
          <ShareLinks url={url} title={post.title} />
        </div>
      </header>

      <div className="mx-auto mt-10 h-56 max-w-6xl overflow-hidden rounded-[1.75rem] bg-line md:mt-14 md:h-96 md:rounded-[2.25rem]">
        <BlogHeaderArt slug={post.slug} className="h-full w-full" />
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-10 lg:mt-16 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <ArticleToc items={toc} />
          </div>
        </aside>

        <article className="min-w-0 max-w-3xl">
          <BlogSummarizeButton title={post.title} plainText={toPlainText(post.content)} />

          <div className="mt-10 space-y-6 text-[1.08rem] leading-[1.85]">
            {post.content.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <h2 key={i} id={slugify(block.text)} className={`${display.className} scroll-mt-28 pt-8 text-[clamp(1.5rem,3vw,2.2rem)] leading-[1.05] font-black tracking-tight uppercase`}>
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "list") {
                return (
                  <ul key={i} className="list-disc space-y-2 pl-6 marker:text-accent-text">
                    {block.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={i}>{block.text}</p>;
            })}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-line p-6">
            <p className="font-medium">Found this useful? Share it.</p>
            <ShareLinks url={url} title={post.title} />
          </div>
        </article>
      </div>

      <section className="mx-auto mt-20 max-w-6xl md:mt-28" aria-label="More articles">
        <p className="flex items-center gap-3 font-mono text-label uppercase">
          <span className="h-px w-10 bg-ink" />
          <span>Keep reading</span>
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[prev, next].filter((p, i, a) => p.slug !== post.slug && a.findIndex((x) => x.slug === p.slug) === i).map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
