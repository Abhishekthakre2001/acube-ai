"use client";

import { useEffect, useRef } from "react";
import { Menu, Search, X } from "lucide-react";
import ThemeToggle from "../ui/theme-toggle"; // adjust the path

type Props = {
  title: string;
  showSearch: boolean;
  query: string;
  onQuery: (value: string) => void;
  onMenu: () => void;
};

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-gold";

export default function AdminHeader({ title, showSearch, query, onQuery, onMenu }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Press "/" to jump to search
  useEffect(() => {
    if (!showSearch) return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.key !== "/" || e.ctrlKey || e.metaKey || el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showSearch]);

  return (
    <header className="sticky top-0 z-30 flex flex-wrap items-center gap-3 bg-background/80 px-4 py-3 backdrop-blur-xl sm:px-8 sm:py-4">
      <button type="button" onClick={onMenu} aria-label="Open menu"
        className={`grid h-11 w-11 place-items-center rounded-2xl border border-border bg-surface text-muted transition-colors hover:border-gold/50 hover:text-accent lg:hidden ${focusRing}`}>
        <Menu size={20} aria-hidden />
      </button>

      <h1 className="min-w-0 flex-1 truncate text-xl font-bold capitalize tracking-tight sm:text-2xl">{title}</h1>

      {showSearch && (
        <div className="group relative order-last w-full sm:order-none sm:w-80">
          <Search size={16} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted transition-colors group-focus-within:text-accent" />
          <input ref={inputRef} type="search" aria-label="Search records" value={query}
            onChange={(e) => onQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && onQuery("")}
            placeholder="Search records"
            className="h-11 w-full rounded-2xl border border-border bg-surface pl-11 pr-12 text-sm shadow-sm outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/15 [&::-webkit-search-cancel-button]:hidden" />
          {query ? (
            <button type="button" aria-label="Clear search" onClick={() => { onQuery(""); inputRef.current?.focus(); }}
              className={`absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-muted hover:bg-surface-secondary hover:text-foreground ${focusRing}`}>
              <X size={16} aria-hidden />
            </button>
          ) : (
            <kbd aria-hidden className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-border bg-surface-secondary px-2 py-0.5 text-xs text-muted sm:block">/</kbd>
          )}
        </div>
      )}

      <ThemeToggle />

      {/* Gold hairline, same as the sidebar divider */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-gold/50 via-border to-border" />
    </header>
  );
}