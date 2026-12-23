"use client";

import { motion } from "framer-motion";
import { X, Check, ArrowRight, Database, Target, BrainCircuit, Users, Plug, ShieldCheck } from "lucide-react";

const rows = [
  { icon: Database, challenge: "Poor Data Quality", approach: "Assess, structure and govern data before model selection." },
  { icon: Target, challenge: "No Defined Business Goal", approach: "Anchor the roadmap in a measurable operational priority." },
  { icon: BrainCircuit, challenge: "Wrong AI Model", approach: "Evaluate models against fit, risk, cost and performance." },
  { icon: Users, challenge: "Lack of User Adoption", approach: "Co-design workflows and train people around real tasks." },
  { icon: Plug, challenge: "Weak System Integration", approach: "Plan APIs, permissions and exception handling early." },
  { icon: ShieldCheck, challenge: "No Security Governance", approach: "Build access, traceability and deployment controls in." },
];

export default function ResponsibleDelivery() {
  return (
    <section className="section-padding overflow-x-clip" aria-labelledby="responsible">
      <div className="container-main grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28">
          <p className="text-sm font-bold text-accent">RESPONSIBLE DELIVERY</p>
          <h2 id="responsible" className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Why AI Projects Fail—<span className="gradient-text">and How We Prevent It</span>
          </h2>
          <p className="mt-5 leading-8 text-muted">
            Technology is only one part of enterprise AI. Sustainable value requires clear goals, reliable data, safe integration and people who trust the system.
          </p>

          <div className="mt-8 rounded-3xl border border-gold/40 bg-surface p-6 shadow-xl shadow-gold/10">
            <span className="btn-gold flex h-14 w-12 items-center justify-center [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]">
              <ShieldCheck size={23} />
            </span>
            <h3 className="mt-4 text-xl font-bold">Built for adoption</h3>
            <p className="mt-2 text-sm leading-7 text-muted">From business case through governance and operational support.</p>
          </div>
        </div>

        <div className="min-w-0">
          <div aria-hidden className="mb-3 hidden grid-cols-[1fr_44px_1.4fr] gap-3 px-2 text-sm font-bold md:grid">
            <span className="text-muted">Challenge</span>
            <span />
            <span className="text-accent">Acube AI Approach</span>
          </div>

          <ul className="space-y-4">
            {rows.map(({ icon: Icon, challenge, approach }, i) => (
              <motion.li
                key={challenge}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="group grid items-center gap-3 rounded-3xl border border-border bg-surface p-3 transition hover:border-gold hover:shadow-xl hover:shadow-gold/15 md:grid-cols-[1fr_44px_1.4fr]"
              >
                <div className="flex items-center gap-3 rounded-2xl p-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-500">
                    <X size={17} />
                  </span>
                  <span className="sr-only">Challenge:</span>
                  <h3 className="font-bold">{challenge}</h3>
                </div>

                <span aria-hidden className="btn-gold flex h-11 w-11 rotate-90 items-center justify-center justify-self-center rounded-full transition-transform group-hover:scale-110 md:rotate-0">
                  <ArrowRight size={18} />
                </span>

                <div className="flex items-start gap-3 rounded-2xl bg-surface-secondary p-4">
                  <Icon aria-hidden size={22} className="mt-0.5 shrink-0 text-accent" />
                  <p className="flex-1 text-sm leading-6">
                    <span className="sr-only">Acube AI approach: </span>
                    {approach}
                  </p>
                  <Check aria-hidden size={18} className="shrink-0 text-accent" />
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}