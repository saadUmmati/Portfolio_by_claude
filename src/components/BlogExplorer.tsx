"use client";

import { useMemo, useState } from "react";
import type { BlogPost } from "@/data/blog";
import BlogCard, { blogCategory } from "@/components/BlogCard";

// Blog with categories: category tabs, one large featured article, then a grid of the rest.
export default function BlogExplorer({ posts }: { posts: BlogPost[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(posts.map(blogCategory)))], [posts]);
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? posts : posts.filter((p) => blogCategory(p) === cat);
  const [first, ...rest] = list;

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter articles">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className={`cursor-hover rounded-full px-4 py-2 font-mono text-label uppercase transition-colors duration-500 ${
              cat === c ? "bg-accent text-on-accent" : "bg-line hover:bg-ink hover:text-bg"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {first && (
        <div className="mt-10">
          <BlogCard post={first} featured />
        </div>
      )}
      {rest.length > 0 && (
        <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <li key={p.slug}>
              <BlogCard post={p} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
