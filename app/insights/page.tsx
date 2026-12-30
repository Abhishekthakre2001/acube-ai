import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumb from "@/src/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Insights | Acube AI",
  description: "Read Acube AI blog articles and enterprise case studies.",
};

const items = [
  { title: "Blog", desc: "Perspectives on AI, Analytics, Automation, and Enterprise Engineering.", href: "/insights/blog" },
  { title: "Case Studies", desc: "Real-world enterprise implementations and measurable outcomes.", href: "/insights/case-studies" },
];

export default function InsightsIndexPage() {
  return (
    <div className="pb-20">
      {/* <Breadcrumb items={[{ label: "Insights", href: "/insights" }]} className="m-8" /> */}
      <header className="bg-surface-secondary py-14 text-center">
        <div className="container-main">
          <p className="text-sm font-bold uppercase text-accent">Insights</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Ideas, research &amp; <span className="gradient-text">case studies</span>
          </h1>
        </div>
      </header>
      <section className="container-main mt-12 grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="group rounded-3xl border border-border bg-surface p-7 transition hover:-translate-y-1 hover:border-gold">
            <h2 className="flex items-center justify-between text-xl font-bold group-hover:text-accent">
              {item.title}
              <ArrowUpRight size={18} />
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">{item.desc}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
