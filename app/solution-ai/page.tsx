import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumb from "@/src/components/ui/Breadcrumb";
import { serviceGroups, slugify } from "@/src/lib/services";

export const metadata: Metadata = {
  title: "Artificial Intelligence Solutions | Acube AI",
  description:
    "Generative AI, Agentic AI, AI Assistants, Enterprise RAG, and Computer Vision solutions.",
};

export default function SolutionAiPage() {
  const group = serviceGroups.find((g) => g.label === "Artificial Intelligence")!;

  return (
    <div className="pb-20">
      {/* <Breadcrumb items={[{ label: "Artificial Intelligence", href: "/solution-ai" }]} className="m-8" /> */}
      <header className="bg-surface-secondary py-14 text-center">
        <div className="container-main">
          <p className="text-sm font-bold uppercase text-accent">Solutions · Artificial Intelligence</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Production-grade <span className="gradient-text">AI &amp; Generative AI</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-muted">
            Build secure, dependable AI assistants, Enterprise RAG systems, Agentic workflows, and Computer Vision capabilities.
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
