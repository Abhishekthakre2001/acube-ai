"use client";

import { Children, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = { items: string[][]; intro: React.ReactNode; children: React.ReactNode };

export default function PolicyPager({ items, intro, children }: Props) {
  const [page, setPage] = useState(0);
  const top = useRef<HTMLElement>(null);
  const pages = Children.toArray(children);
  const last = pages.length - 1;

  // Keep the page in step with the address, e.g. /privacy-policy#security
  useEffect(() => {
    const sync = () => {
      const index = items.findIndex(([id]) => `#${id}` === window.location.hash);
      setPage(Math.max(0, index));
    };
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [items]);

  const go = (index: number) => {
    setPage(index);
    window.history.pushState(null, "", `#${items[index][0]}`);
    top.current?.scrollIntoView({ block: "start" });
  };

  const arrow = "flex h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-bold transition enabled:hover:border-gold enabled:hover:text-accent disabled:opacity-35";

  return (
    <div className="contents">
      <nav aria-label="Policy sections" className="lg:sticky lg:top-28 print:hidden">
        <p className="mb-3 text-sm font-bold">Contents</p>
        <ol className="hidden gap-1 lg:grid">
          {items.map(([id, label], i) => (
            <li key={id}>
              <button onClick={() => go(i)} aria-current={page === i ? "page" : undefined}
                className={`flex w-full gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${page === i ? "bg-[#0f0e0b] font-bold text-white shadow-lg dark:bg-surface-secondary" : "text-muted hover:bg-surface-secondary hover:text-accent"}`}>
                <span className={`w-5 tabular-nums ${page === i ? "text-[#f5cf45]" : "text-accent"}`}>{String(i + 1).padStart(2, "0")}</span>
                {label}
              </button>
            </li>
          ))}
        </ol>
        {/* Phones and tablets get a dropdown */}
        <select aria-label="Choose a section" value={page} onChange={(e) => go(Number(e.target.value))}
          className="w-full rounded-xl border border-border bg-surface p-4 text-sm font-bold lg:hidden">
          {items.map(([id, label], i) => <option key={id} value={i}>{i + 1}. {label}</option>)}
        </select>
      </nav>

      <article ref={top} className="min-w-0 scroll-mt-28 overflow-hidden break-words rounded-2xl border border-border bg-surface shadow-xl shadow-black/5">
        {/* Progress through the policy */}
        <div aria-hidden className="h-1 bg-surface-secondary print:hidden">
          <div className="h-full bg-gradient-to-r from-gold to-gold-light transition-all duration-500" style={{ width: `${((page + 1) / pages.length) * 100}%` }} />
        </div>

        <div className={page === 0 ? "" : "hidden print:block"}>{intro}</div>
        <div className="lg:min-h-[340px]">
          {pages.map((child, i) => (
            <div key={items[i][0]} className={i === page ? "" : "hidden print:block"}>{child}</div>
          ))}
        </div>

        <div className="border-t border-border p-4 sm:px-10 sm:py-6 print:hidden">
          <nav aria-label="Pagination" className="flex flex-wrap items-center justify-between gap-4">
            <button onClick={() => go(page - 1)} disabled={page === 0} className={arrow}>
              <ChevronLeft size={17} /> Previous
            </button>
            <ol className="order-first grid w-full grid-cols-5 justify-items-center gap-2 md:order-none md:flex md:w-auto">
              {items.map(([id, label], i) => (
                <li key={id}>
                  <button onClick={() => go(i)} aria-label={`Page ${i + 1}: ${label}`} aria-current={page === i ? "page" : undefined}
                    className={`h-10 w-10 rounded-full text-sm font-bold tabular-nums transition ${page === i ? "btn-gold shadow-md shadow-gold/40" : "text-muted hover:bg-surface-secondary"}`}>
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>
            <button onClick={() => go(page + 1)} disabled={page === last} className={arrow}>
              Next <ChevronRight size={17} />
            </button>
          </nav>
          <p aria-live="polite" className="mt-3 text-center text-xs text-muted">Page {page + 1} of {pages.length}</p>
        </div>
      </article>
    </div>
  );
}