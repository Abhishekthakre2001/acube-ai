
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Breadcrumb from "@/src/components/ui/Breadcrumb";
import ArticlePages from "@/src/components/ArticlePages";
import { blogsService } from "@/src/services/blogs.service";
import type { BlogRecord } from "@/src/types/blogs";

export default function Article() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || "";

  const [blog, setBlog] = useState<BlogRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!slug) return;

    let active = true;

    setLoading(true);
    setBlog(null);
    setError(false);

    blogsService
      .getBySlug(slug)
      .then((record) => {
        if (!active) return;

        if (!record) {
          setError(true);
          return;
        }

        setBlog(record);
      })
      .catch((err) => {
        console.error("Failed to fetch article:", err);
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm text-muted">Loading article...</p>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h1 className="text-2xl font-bold">Article not found</h1>
        <Link
          href="/insights/blog"
          className="mt-4 inline-block text-sm font-bold text-accent"
        >
          ← Back to insights
        </Link>
      </div>
    );
  }

  const formattedDate = blog.created_at
    ? new Date(blog.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <article>
      {/* <Breadcrumb
        items={[{ label: "Blog", href: "/insights/blog" }]}
        className="m-8"
      /> */}

      <header className="border-b border-border bg-surface-secondary py-12">
        <div className="mx-auto max-w-7xl px-5">
          <Link
            href="/insights/blog"
            className="text-sm font-bold text-accent"
          >
            ← Back to insights
          </Link>

          <p className="mt-8 text-xs font-bold tracking-widest text-accent">
            {blog.blog_type}
          </p>

          <h1 className="mt-3 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {blog.title}
          </h1>

          <p className="mt-5 text-sm text-muted">
            {blog.read_time} read
            {formattedDate ? ` · ${formattedDate}` : ""}
          </p>
        </div>
      </header>

      <ArticlePages
        key={blog.slug}
        title={blog.title}
        content={blog.content || ""}
      />
    </article>
  );
}
