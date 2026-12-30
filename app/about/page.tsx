import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumb from "@/src/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "About | Acube AI",
  description: "Learn about Acube AI, our culture, and career opportunities.",
};

const links = [
  { title: "About Acube AI", desc: "Our mission, leadership, and enterprise technology focus.", href: "/about/about-acubeai" },
  { title: "Life at Acube AI", desc: "How we collaborate, learn, and build together.", href: "/about/life-at-acube-ai" },
  { title: "Careers", desc: "Explore open roles and internships at Acube AI.", href: "/about/Career" },
];

export default function AboutIndexPage() {
  return (
    <div className="pb-20">
      {/* <Breadcrumb items={[{ label: "About", href: "/about" }]} className="m-8" /> */}
      <header className="bg-surface-secondary py-14 text-center">
        <div className="container-main">
          <p className="text-sm font-bold uppercase text-accent">About Us</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Intelligence. Insight. <span className="gradient-text">Action.</span>
          </h1>
        </div>
      </header>
      <section className="container-main mt-12 grid gap-6 md:grid-cols-3">
        {links.map((item) => (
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
