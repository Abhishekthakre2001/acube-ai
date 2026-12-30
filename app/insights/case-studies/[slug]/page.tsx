
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers3,
  Target,
  Workflow,
  Sparkles,
} from "lucide-react";

import Breadcrumb from "@/src/components/ui/Breadcrumb";
import data from "@/src/data/case-studies.json";

export function generateStaticParams() {
  return data.studies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const study = data.studies.find((item) => item.slug === slug);

  if (!study) {
    return { title: "Case Study Not Found | Acube AI" };
  }

  return {
    title: `${study.title} | Acube AI Case Study`,
    description: study.description,
  };
}

export default async function CaseStudyDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const study = data.studies.find((item) => item.slug === slug);

  if (!study) {
    notFound();
  }

  return (
    <main className="min-h-screen overflow-hidden bg-surface">

      {/* HERO */}
      <header className="relative isolate overflow-hidden border-b border-border bg-surface-secondary">

        {/* Decorative background */}
        <div
          aria-hidden
          className="absolute -right-28 -top-28 h-[430px] w-[430px] rotate-12 bg-gold/10 [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]"
        />

        <div
          aria-hidden
          className="absolute -bottom-32 -left-20 h-72 w-72 bg-accent/5 blur-3xl"
        />

        <div className="container-main relative py-14 sm:py-20 lg:py-28">

          {/* <Breadcrumb
            items={[
              { label: "Case Studies", href: "/case-studies" },
              { label: study.industry },
            ]}
          /> */}

          <div className="mt-16 grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">

            {/* Hero content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2">
                <Sparkles size={14} className="text-accent" />
                <span className="text-xs font-bold tracking-[0.16em] text-accent">
                  {study.category}
                </span>
              </div>

              <h1 className="mt-7 max-w-4xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                {study.title}
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                {study.description}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="btn-gold inline-flex items-center gap-3 rounded-full px-7 py-4 font-semibold transition hover:-translate-y-1"
                >
                  Discuss Your Project
                  <ArrowUpRight size={19} />
                </Link>

                {/* <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-4 font-semibold transition hover:border-gold hover:text-accent"
                >
                  Explore More
                  <ArrowRight size={18} />
                </Link> */}
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative mx-auto w-full max-w-md">

              <div className="absolute -inset-5 rotate-3 rounded-[2.5rem] border border-gold/20" />

              <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-8 shadow-2xl sm:p-10">

                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-accent">
                    <Layers3 size={25} />
                  </div>

                  <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-[10px] font-bold tracking-widest text-accent">
                    CASE STUDY
                  </span>
                </div>

                <p className="mt-12 text-xs font-bold tracking-[0.2em] text-muted">
                  ACUBE AI
                </p>

                <h2 className="mt-3 text-3xl font-bold leading-tight">
                  Turning complexity into clarity.
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted">
                  Connecting strategy, technology and execution to create
                  meaningful business outcomes.
                </p>

                <div className="mt-10 space-y-4">
                  {[
                    "Business strategy",
                    "Technology integration",
                    "Measurable outcomes",
                  ].map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-border bg-surface-secondary p-3"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold/15 text-xs font-bold text-accent">
                        0{index + 1}
                      </div>
                      <span className="text-sm font-semibold">{item}</span>
                      <CheckCircle2
                        size={17}
                        className="ml-auto text-accent"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-t border-border pt-6">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-muted">
                    {study.brand}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* CAPABILITY OVERVIEW */}
      <section className="relative border-b border-border bg-surface">
        <div className="container-main py-20 sm:py-24">

          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">

            <div>
              <div className="flex items-center gap-3">
                <div className="h-px w-9 bg-gold" />
                <p className="text-xs font-bold tracking-[0.2em] text-accent">
                  CAPABILITY OVERVIEW
                </p>
              </div>

              <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">
                Built around what matters most.
              </h2>
            </div>

            <div>
              <p className="text-xl font-medium leading-relaxed sm:text-2xl sm:leading-relaxed">
                {study.description}
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Strategy", icon: Target },
                  { label: "Engineering", icon: Layers3 },
                  { label: "Outcomes", icon: Workflow },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-2xl border border-border bg-surface-secondary p-4 transition hover:-translate-y-1 hover:border-gold/50"
                    >
                      <Icon size={20} className="text-accent" />
                      <span className="text-sm font-semibold">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BUSINESS CHALLENGE */}
      <section className="section-padding">
        <div className="container-main">

          <div className="grid gap-10 lg:grid-cols-2">

            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-3">
                <div className="h-px w-9 bg-gold" />
                <p className="text-xs font-bold tracking-[0.2em] text-accent">
                  THE BUSINESS CHALLENGE
                </p>
              </div>

              <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">
                {study.challenge.heading}
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-muted">
                {study.challenge.description}
              </p>

              <div className="mt-9 flex items-center gap-3 text-sm font-semibold text-accent">
                <Target size={19} />
                Understanding the problem before engineering the solution.
              </div>
            </div>

            {/* Services */}
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface-secondary p-8 sm:p-10">

              <div
                aria-hidden
                className="absolute -right-12 -top-12 h-40 w-40 bg-gold/10 [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]"
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-accent">
                    <Layers3 size={24} />
                  </div>

                  <span className="text-xs font-bold tracking-widest text-muted">
                    OUR EXPERTISE
                  </span>
                </div>

                <h3 className="mt-8 text-2xl font-bold">
                  Services applied
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  The capabilities used to address the business challenge.
                </p>

                <ul className="mt-8 space-y-3">
                  {study.services.map((service, index) => (
                    <li
                      key={service}
                      className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition hover:border-gold/50 hover:shadow-md"
                    >
                      <span className="text-sm font-bold text-accent">
                        0{index + 1}
                      </span>

                      <span className="flex-1 font-semibold">
                        {service}
                      </span>

                      <ArrowUpRight
                        size={18}
                        className="text-muted transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* DELIVERY APPROACH */}
      <section className="relative overflow-hidden border-y border-border bg-surface-secondary">

        <div
          aria-hidden
          className="absolute -right-24 top-20 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
        />

        <div className="container-main relative py-20 sm:py-24">

          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <div className="h-px w-9 bg-gold" />
              <p className="text-xs font-bold tracking-[0.2em] text-accent">
                DELIVERY APPROACH
              </p>
            </div>

            <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">
              {study.deliveryApproach.heading}
            </h2>

            <p className="mt-6 text-base leading-8 text-muted">
              {study.deliveryApproach.description}
            </p>
          </div>

          {/* Process steps */}
          <div className="mt-16 grid gap-5 sm:grid-cols-2">

            {study.deliveryApproach.steps.map((step, index) => (
              <div
                key={step}
                className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl sm:p-9"
              >
                <div className="flex items-start justify-between">
                  <span className="text-5xl font-bold tracking-tight text-accent/25 transition group-hover:text-accent/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 text-accent transition group-hover:bg-gold/20">
                    <ArrowUpRight size={21} />
                  </div>
                </div>

                <p className="mt-8 max-w-md text-lg font-semibold leading-8">
                  {step}
                </p>

                <div className="mt-7 h-1 w-12 rounded-full bg-gold transition-all duration-300 group-hover:w-24" />
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* BUSINESS OUTCOMES */}
      <section className="section-padding">
        <div className="container-main">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>
              <div className="flex items-center gap-3">
                <div className="h-px w-9 bg-gold" />
                <p className="text-xs font-bold tracking-[0.2em] text-accent">
                  BUSINESS OUTCOMES
                </p>
              </div>

              <h2 className="mt-6 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
                Designed for sustained operational value.
              </h2>

              <p className="mt-5 max-w-2xl leading-8 text-muted">
                Creating a stronger foundation for measurable improvements,
                better decisions and long-term business growth.
              </p>
            </div>

            <div className="hidden h-20 w-20 items-center justify-center rounded-3xl border border-gold/30 bg-gold/10 text-accent md:flex">
              <Sparkles size={35} />
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">

            {study.outcomes.map((outcome, index) => (
              <div
                key={outcome}
                className="group flex items-start gap-5 rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl sm:p-8"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold/10 text-accent transition group-hover:bg-gold/20">
                  <CheckCircle2 size={23} />
                </div>

                <div>
                  <span className="text-xs font-bold tracking-widest text-accent">
                    OUTCOME 0{index + 1}
                  </span>

                  <p className="mt-3 text-base font-semibold leading-7">
                    {outcome}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden border-t border-border bg-surface-secondary">

        <div
          aria-hidden
          className="absolute -right-20 -top-24 h-80 w-80 bg-gold/10 [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]"
        />

        <div className="container-main relative py-20 sm:py-24">

          <div className="mx-auto max-w-4xl text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/30 bg-gold/10 text-accent">
              <Sparkles size={26} />
            </div>

            <p className="mt-7 text-xs font-bold tracking-[0.2em] text-accent">
              START THE CONVERSATION
            </p>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Ready to create your next business success story?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-muted">
              Let&apos;s explore how the right combination of strategy,
              engineering and technology can move your organization forward.
            </p>

            <Link
              href="/contact"
              className="btn-gold mt-9 inline-flex items-center gap-3 rounded-full px-9 py-4 font-semibold transition hover:-translate-y-1"
            >
              Start a Conversation
              <ArrowUpRight size={20} />
            </Link>

          </div>

          <div className="mt-16 flex flex-col justify-between gap-5 border-t border-border pt-8 sm:flex-row sm:items-center">

            {/* <Link
              href="/case-studies"
              className="inline-flex items-center gap-3 font-semibold text-muted transition hover:text-accent"
            >
              <ArrowLeft size={19} />
              Back to all case studies
            </Link> */}

            <p className="text-xs font-bold tracking-[0.18em] text-muted">
              ACUBE AI · STRATEGY · ENGINEERING · OUTCOMES
            </p>

          </div>

        </div>
      </section>

    </main>
  );
}
