
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumb from "@/src/components/ui/Breadcrumb";
import { serviceGroups, slugify } from "@/src/lib/services";

export const metadata: Metadata = {
  title: "Services | Acube AI",
  description:
    "Explore Acube AI services across Analytics, Artificial Intelligence, Automation, Product Engineering, and Cloud & Security.",
};

const categoryImages: Record<string, string> = {
  Analytics: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  "Artificial Intelligence": "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
  Automation: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  "Product Engineering": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
  "Cloud & Security": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
};

const categoryDescriptions: Record<string, string> = {
  Analytics:
    "Turn complex business data into actionable insights with advanced analytics, reporting, and intelligent dashboards.",
  "Artificial Intelligence":
    "Unlock new possibilities with AI, machine learning, and generative AI solutions designed for real-world business challenges.",
  Automation:
    "Simplify workflows, reduce manual effort, and improve operational efficiency through intelligent automation.",
  "Product Engineering":
    "Design, develop, and scale reliable digital products tailored to your business goals and customer needs.",
  "Cloud & Security":
    "Build secure, scalable, and resilient digital infrastructure with modern cloud and cybersecurity solutions.",
};

export default function ServicesPage() {
  return (
    <div className="pb-20">
      {/* <Breadcrumb
        items={[{ label: "Services", href: "/services" }]}
        className="m-8"
      /> */}

      <header className="bg-surface-secondary py-14 text-center">
        <div className="container-main">
          <p className="text-sm font-bold uppercase text-accent">
            Our Services
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Technology services{" "}
            <span className="gradient-text">
              built for enterprise scale
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-muted">
            From data platforms and generative AI to cloud security and product
            engineering, explore our full suite of capabilities.
          </p>
        </div>
      </header>

      <section className="container-main mt-14 space-y-8">
        {serviceGroups.map((group) => {
          const Icon = group.icon;
          const id = group.href.split("#")[1] || slugify(group.label);

          return (
            <div
              key={group.label}
              id={id}
              className="scroll-mt-24 rounded-3xl border border-border bg-surface p-6 transition duration-300 hover:border-gold/60 hover:shadow-xl hover:shadow-gold/5 sm:p-9"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-accent">
                      <Icon size={24} />
                    </span>

                    <h2 className="text-2xl font-bold">
                      {group.label}
                    </h2>
                  </div>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
                    {categoryDescriptions[group.label]}
                  </p>
                </div>

                <img
                  src={categoryImages[group.label]}
                  alt={group.label}
                  className="h-36 w-full rounded-2xl object-cover sm:h-28 sm:w-48"
                />
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <Link
                    key={item}
                    href={`/services/${slugify(item)}`}
                    className="group flex items-center justify-between rounded-2xl border border-border bg-surface-secondary px-5 py-4 text-sm font-semibold transition duration-300 hover:-translate-y-1 hover:border-gold hover:bg-gold/5 hover:text-accent"
                  >
                    <span>{item}</span>

                    <ArrowUpRight
                      size={16}
                      className="text-muted transition group-hover:translate-x-1 group-hover:text-accent"
                    />
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
