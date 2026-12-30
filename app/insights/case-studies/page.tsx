
import type { Metadata } from "next";
import {
  Factory,
  Landmark,
  HeartPulse,
  Wallet,
  Briefcase,
} from "lucide-react";
import Breadcrumb from "@/src/components/ui/Breadcrumb";
import data from "@/src/data/case-studies.json";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case Studies | Acube AI",
  description: data.header.description,
};

const HEX =
  "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";

const icons: Record<string, typeof Factory> = {
  Manufacturing: Factory,
  Government: Landmark,
  Healthcare: HeartPulse,
  Fintech: Wallet,
};

export default function CaseStudies() {
  const { header, studies } = data;

  return (
    <>
      {/* HEADER */}
      <header className="relative overflow-hidden border-b border-border bg-surface-secondary py-10">
        <div
          aria-hidden
          className={`absolute -right-10 -top-16 h-72 w-64 bg-gold/15 ${HEX}`}
        />

        <div className="container-main relative">
          {/* <Breadcrumb items={[{ label: header.eyebrow }]} /> */}

          <h1 className="mt-8 max-w-3xl text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {header.title}{" "}
            <span className="gradient-text">
              {header.highlight}
            </span>
          </h1>

          <p className="mt-4 max-w-2xl leading-8 text-muted">
            {header.description}
          </p>

          <p className="mt-4 text-xs font-bold tracking-widest text-accent">
            {header.tagline}
          </p>
        </div>
      </header>

      {/* CASE STUDIES */}
      <section className="section-padding" aria-label="Case studies">
        <div className="container-main grid gap-6 md:grid-cols-2">
          {studies.map(
            ({ slug, industry, title, summary }) => {
              const Icon = icons[industry] ?? Briefcase;

              return (
                <Link
                  key={slug}
                  href={`/insights/case-studies/${slug}`}
                  className="group block"
                >
                  <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border border-t-[3px] border-t-gold bg-surface p-8 transition hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold/15 sm:p-10">

                    <div
                      aria-hidden
                      className={`absolute -right-8 -top-8 h-44 w-40 bg-gold/10 transition duration-700 group-hover:rotate-12 ${HEX}`}
                    />

                    <span
                      className={`btn-gold flex h-16 w-14 items-center justify-center ${HEX}`}
                    >
                      <Icon size={24} aria-hidden />
                    </span>

                    <p className="mt-6 text-xs font-bold uppercase tracking-widest text-accent">
                      {industry}
                    </p>

                    <h2 className="mt-3 text-2xl font-bold">
                      {title}
                    </h2>

                    <p className="mt-3 flex-1 leading-8 text-muted">
                      {summary}
                    </p>

                    <span className="mt-8 inline-flex items-center gap-2 font-semibold text-accent transition group-hover:gap-4">
                      View Case Study
                      <span aria-hidden>→</span>
                    </span>

                  </article>
                </Link>
              );
            }
          )}
        </div>
      </section>
    </>
  );
}
