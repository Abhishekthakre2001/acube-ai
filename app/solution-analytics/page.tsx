import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumb from "@/src/components/ui/Breadcrumb";
import { serviceGroups, slugify } from "@/src/lib/services";

export const metadata: Metadata = {
  title: "Analytics Solutions | Acube AI",
  description:
    "Business Intelligence, Data Engineering, Advanced Analytics, Predictive Analytics, and Cloud Data Platforms.",
};

export default function SolutionAnalyticsPage() {
  const group = serviceGroups.find((g) => g.label === "Analytics")!;

  return (
    <div className="pb-20">
      {/* <Breadcrumb items={[{ label: "Analytics Solutions", href: "/solution-analytics" }]} className="m-8" /> */}
      <header className="bg-surface-secondary py-14 text-center">
        <div className="container-main">
          <p className="text-sm font-bold uppercase text-accent">Solutions · Analytics</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Turn enterprise data into <span className="gradient-text">actionable intelligence</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-muted">
            Modernize data pipelines, unify reporting, and unlock predictive insights across your organization.
          </p>
        </div>
      </header>

      <section className="container-main mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {group.items.map((item) => (
          <Link
            key={item}
            href={`/services/${slugify(item)}`}
            className="group flex items-center justify-between rounded-3xl border border-border bg-surface p-6 font-bold transition hover:-translate-y-1 hover:border-gold hover:text-accent"
          >
            <span>{item}</span>
            <ArrowUpRight size={18} className="text-muted group-hover:text-accent" />
          </Link>
        ))}
      </section>
    </div>
  );
}
