"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, BrainCircuit, ChartNoAxesCombined, Server, ShieldCheck, Cpu, Blocks } from "lucide-react";

const reasons = [
  { icon: BrainCircuit, title: "AI-First Engineering", text: "Production-minded AI systems designed for real workflows, governed data and measurable adoption." },
  { icon: ChartNoAxesCombined, title: "Enterprise Data Analytics", text: "Decision-ready data estates, dashboards and predictive models that make performance visible." },
  { icon: Server, title: "On-Premise AI Infrastructure", text: "Private AI environments that keep sensitive knowledge under enterprise control." },
  { icon: ShieldCheck, title: "Secure Enterprise Deployment", text: "Role-based access, auditable workflows and deployment patterns aligned to IT policy." },
  { icon: Cpu, title: "Microsoft & NVIDIA Ecosystem", text: "Modern solutions across Azure, Fabric, Power BI and accelerated AI infrastructure." },
  { icon: Blocks, title: "Custom AI Development", text: "Purpose-built models, assistants and platforms integrated with existing enterprise systems." },
];

export default function WhyAcube() {
  return (
    <section className="section-padding" aria-labelledby="why-acube">
      <div className="container-main">
        <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="mb-4 flex items-center gap-3 text-sm font-bold text-accent">
              <span className="h-[2px] w-10 bg-gold" /> WHY ACUBE AI
            </p>
            <h2 id="why-acube" className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Why Leading Organizations <span className="gradient-text">Choose Acube AI</span>
            </h2>
          </div>
          <p className="text-base leading-8 text-muted">
            Specialized teams align technology, governance and deployment around the business outcome—not the latest trend.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.12 }}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
              }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-gold hover:shadow-2xl hover:shadow-gold/15 sm:p-8"
            >
              {/* Gold spotlight that follows the cursor */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(260px_circle_at_var(--x,50%)_var(--y,0%),rgba(233,189,58,0.18),transparent_70%)] opacity-0 transition-opacity group-hover:opacity-100" />
              {/* Faded cube outline */}
              <div aria-hidden className="absolute -right-8 -top-8 h-32 w-28 bg-gold/10 transition-transform duration-500 [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)] group-hover:rotate-90" />

              <div className="btn-gold relative flex h-14 w-12 items-center justify-center [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]">
                <Icon size={23} />
              </div>
              <h3 className="relative mt-6 text-xl font-bold">{title}</h3>
              <p className="relative mt-3 flex-1 text-sm leading-7 text-muted">{text}</p>
              <Link
                href="/contact"
                className="group relative mt-6 inline-flex items-center gap-2 self-start text-sm font-bold text-accent"
              >
                Discuss capability
                <span className="sr-only">: {title}</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}