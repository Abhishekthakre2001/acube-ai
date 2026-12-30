
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import DOMPurify from "dompurify";
import { Check } from "lucide-react";

type Heading = {
  id: string;
  title: string;
};

export default function ArticlePages({
  title,
  content,
}: {
  title: string;
  content: string;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState(0);

  const safeContent = DOMPurify.sanitize(content);

  // Automatically generate table of contents from API HTML headings
  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;

    const nodes = Array.from(
      container.querySelectorAll<HTMLElement>("h1, h2, h3")
    );

    const usedIds = new Set<string>();

    const items = nodes.map((node, index) => {
      const baseId =
        node.textContent
          ?.trim()
          .toLowerCase()
          .replace(/[^\w\s-]/g, "")
          .replace(/\s+/g, "-") || `section-${index + 1}`;

      let id = baseId;
      let count = 1;

      while (usedIds.has(id)) {
        id = `${baseId}-${count++}`;
      }

      usedIds.add(id);
      node.id = id;

      return {
        id,
        title: node.textContent?.trim() || `Section ${index + 1}`,
      };
    });

    setHeadings(items);
    setActive(0);

    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      const passed = nodes.filter(
        (node) => node.getBoundingClientRect().top <= 180
      ).length;

      setActive(
        atBottom
          ? Math.max(0, items.length - 1)
          : Math.max(0, passed - 1)
      );
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [safeContent]);

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[280px_1fr]">

      {/* Table of Contents */}
      <nav
        aria-label="On this page"
        className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto"
      >
        <p className="font-bold">On this page</p>

        {headings.length > 0 ? (
          <ol className="mt-4 border-l border-border">
            {headings.map((heading, index) => (
              <li key={heading.id}>
                <Link
                  href={`#${heading.id}`}
                  aria-current={
                    active === index ? "location" : undefined
                  }
                  className={`-ml-px flex gap-3 border-l-2 py-2.5 pl-5 text-sm transition ${
                    active === index
                      ? "border-gold font-bold text-accent"
                      : "border-transparent text-muted hover:text-accent"
                  }`}
                >
                  <span className="text-xs leading-5 opacity-60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {heading.title}
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-4 text-sm text-muted">
            No sections available.
          </p>
        )}
      </nav>

      {/* API Blog Content */}
      <div className="mx-auto w-full max-w-[800px]">
        <div className="flex min-h-[600px] flex-col border border-border bg-surface px-6 py-8 shadow-xl sm:px-16 sm:py-12">

          <p className="flex justify-between gap-4 border-b border-border pb-3 text-xs text-muted">
            <span>{title}</span>
            <span className="shrink-0">Acube AI</span>
          </p>

          <div
            ref={contentRef}
            className="
              prose prose-invert mt-8 max-w-none flex-1 leading-8
              [&_h1]:mb-5 [&_h1]:mt-10 [&_h1]:text-3xl [&_h1]:font-bold
              [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold
              [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-bold
              [&_p]:my-5 [&_p]:leading-8
              [&_ul]:my-5 [&_ul]:list-disc [&_ul]:pl-6
              [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:pl-6
              [&_li]:my-2
              [&_a]:text-accent [&_a]:underline
              [&_blockquote]:border-l-4 [&_blockquote]:border-gold
              [&_blockquote]:bg-surface-secondary [&_blockquote]:p-5
              [&_img]:my-6 [&_img]:rounded-xl
            "
            dangerouslySetInnerHTML={{ __html: safeContent }}
          />

          <p className="mt-10 border-t border-border pt-3 text-center text-xs text-muted">
            Acube AI
          </p>
        </div>
      </div>
    </div>
  );
}
