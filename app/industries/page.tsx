
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumb from "@/src/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Industries | Acube AI",
  description:
    "Explore how Acube AI serves Education, FinTech, Government, Healthcare, Manufacturing, and Retail.",
};

const industries = [
  {
    name: "Education",
    href: "/industries/education",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    description: "Transform learning with intelligent platforms, AI-powered assessments, and digital education solutions.",
  },
  {
    name: "FinTech",
    href: "/industries/fintech",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    description: "Enable smarter financial services through automation, intelligent analytics, and secure digital solutions.",
  },
  {
    name: "Government PSU's",
    href: "/industries/government",
    image: "/images/gov.png",
    description: "Modernize public services with AI-driven governance, digital transformation, and efficient operations.",
  },
  {
    name: "Healthcare",
    href: "/industries/healthcare",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    description: "Improve healthcare delivery through intelligent automation, data insights, and connected solutions.",
  },
  {
    name: "Manufacturing",
    href: "/industries/manufacturing",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    description: "Optimize production, quality, and operations with AI-powered intelligence and smart automation.",
  },
  {
    name: "Retail",
    href: "/industries/retail",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
    description: "Enhance customer experiences, inventory management, and retail operations with intelligent technology.",
  },
];

export default function IndustriesIndexPage() {
  return (
    <div className="pb-20">
      {/* <Breadcrumb
        items={[{ label: "Industries", href: "/industries" }]}
        className="m-8"
      /> */}

      <header className="bg-surface-secondary py-14 text-center">
        <div className="container-main">
          <p className="text-sm font-bold uppercase text-accent">
            Industries
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Domain-focused{" "}
            <span className="gradient-text">enterprise solutions</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted">
            Discover how Acube AI combines artificial intelligence, automation,
            and digital innovation to solve industry-specific challenges.
          </p>
        </div>
      </header>

      <section className="container-main mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((ind) => (
          <Link
            key={ind.href}
            href={ind.href}
            className="group overflow-hidden rounded-3xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl hover:shadow-gold/10"
          >
            <div className="overflow-hidden">
              <img
                src={ind.image}
                alt={ind.name}
                className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold group-hover:text-accent">
                  {ind.name}
                </h2>
                <ArrowUpRight
                  size={20}
                  className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                />
              </div>

              <p className="mt-3 min-h-[72px] text-sm leading-6 text-muted">
                {ind.description}
              </p>

              <span className="mt-4 inline-block text-sm font-semibold text-accent">
                Explore industry →
              </span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
