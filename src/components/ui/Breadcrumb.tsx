
"use client";

import Link from "next/link";
import { ChevronRight, House } from "lucide-react";

export type Crumb = {
  label: string;
  href?: string;
};

const SITE = "https://www.acubeai.com";

export default function Breadcrumb({
  items = [],
  className = "",
}: {
  items?: Crumb[];
  className?: string;
}) {
  const trail: Crumb[] = [
    { label: "Home", href: "/" },
    ...items,
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: `${SITE}${crumb.href ?? ""}`,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="inline-flex max-w-full items-center gap-1 overflow-x-auto whitespace-nowrap rounded-full border border-border bg-surface/80 py-1.5 pl-2 pr-4 text-sm shadow-sm backdrop-blur [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

        {trail.map((crumb, index) => {
          const last = index === trail.length - 1;

          return (
            <li
              key={`${crumb.label}-${index}`}
              className="flex shrink-0 items-center gap-1"
            >
              {index > 0 && (
                <ChevronRight
                  size={14}
                  aria-hidden
                  className="text-gold"
                />
              )}

              {last ? (
                <span
                  aria-current="page"
                  className="rounded-full bg-gold/20 px-3 py-1 font-bold"
                >
                  {crumb.label}
                </span>
              ) : (
                <Link
                  href={crumb.href ?? "/"}
                  className="flex items-center gap-1.5 rounded-full px-3 py-1 font-medium text-muted transition hover:bg-surface-secondary hover:text-accent"
                >
                  {index === 0 && <House size={14} aria-hidden />}
                  {crumb.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </nav>
  );
}
