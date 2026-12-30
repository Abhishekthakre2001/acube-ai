"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Briefcase, CalendarDays, FileText, LayoutDashboard, LogOut, MessageSquare, Users, X } from "lucide-react";

export type View = "overview" | "enquiries" | "applications" | "openings" | "blogs" | "events";

type Props = {
  view: View;
  onChange: (view: View) => void;
  newEnquiries: number;
  newApplications: number;
  onSignOut?: () => void;
  open: boolean;      // mobile menu
  onClose: () => void;
};

const nav = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "enquiries", label: "Enquiries", icon: MessageSquare },
  { id: "applications", label: "Applications", icon: Users },
  { id: "openings", label: "Openings", icon: Briefcase },
  { id: "blogs", label: "Blogs", icon: FileText },
  { id: "events", label: "Events", icon: CalendarDays },
] as const;

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-gold";

export default function AdminSidebar({ view, onChange, newEnquiries, newApplications, onSignOut, open, onClose }: Props) {
  const counts: Partial<Record<View, number>> = { enquiries: newEnquiries, applications: newApplications };
  const activeIndex = nav.findIndex((item) => item.id === view);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const body = (
    <div className="relative flex h-full flex-col overflow-y-auto p-4">
      {/* Soft gold light behind the logo */}
      <div aria-hidden className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-gold/20 blur-3xl" />

      <div className="relative flex items-center gap-3 px-2 py-2">
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/20 to-transparent">
          <Image src="/acube-mark.png" alt="" width={34} height={40} className="h-8 w-auto" />
        </div>
        <div className="leading-tight">
          <p className="text-lg font-light tracking-[0.15em]">ACUBE <b className="font-bold text-accent">AI</b></p>
          <p className="mt-0.5 text-xs text-muted">Admin console</p>
        </div>
      </div>

      <div aria-hidden className="mx-2 mt-5 h-px bg-gradient-to-r from-gold/50 via-border to-transparent" />

      <nav aria-label="Admin" className="relative mt-5 flex flex-col gap-1">
        {/* Highlight that glides to the selected item */}
        {activeIndex >= 0 && (
          <span aria-hidden
            className="absolute inset-x-0 top-0 h-12 rounded-2xl border border-gold/25 bg-gradient-to-r from-gold/20 to-gold/5 transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{ transform: `translateY(${activeIndex * 3.25}rem)` }}>
            <span className="absolute left-0 top-3 h-6 w-1 rounded-r-full bg-gold" />
          </span>
        )}

        {nav.map(({ id, label, icon: Icon }) => {
          const count = counts[id];
          const active = view === id;
          return (
            <button key={id} type="button" onClick={() => { onChange(id); onClose(); }} aria-current={active ? "page" : undefined}
              className={`group relative flex h-12 w-full items-center gap-3 rounded-2xl px-3 text-sm font-semibold transition-colors ${focusRing} ${active ? "text-foreground" : "text-muted hover:bg-surface-secondary hover:text-foreground"}`}>
              <span className={`grid h-8 w-8 place-items-center rounded-xl transition ${active ? "btn-gold shadow-md shadow-gold/40" : "bg-surface-secondary group-hover:text-accent"}`}>
                <Icon size={16} aria-hidden />
              </span>
              <span className="flex-1 text-left">{label}</span>
              {!!count && (
                <span className="min-w-6 rounded-full bg-gold/25 px-2 py-0.5 text-center text-xs tabular-nums text-accent">
                  {count > 99 ? "99+" : count}<span className="sr-only"> new</span>
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-border pt-3">
        <button type="button" onClick={onSignOut}
          className={`group flex h-12 w-full items-center gap-3 rounded-2xl px-3 text-sm font-semibold text-muted transition-colors hover:bg-red-500/10 hover:text-red-500 ${focusRing}`}>
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-surface-secondary transition group-hover:bg-red-500/10">
            <LogOut size={16} aria-hidden />
          </span>
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="sticky top-0 hidden h-screen border-r border-border bg-surface lg:block">{body}</aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-surface shadow-2xl">
            {body}
            <button type="button" onClick={onClose} aria-label="Close menu"
              className={`absolute right-3 top-7 rounded-lg p-2 text-muted hover:text-foreground ${focusRing}`}>
              <X size={18} aria-hidden />
            </button>
          </aside>
        </div>
      )}
    </>
  );
}