"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Plus, ArrowUpRight, MessagesSquare } from "lucide-react";
import Link from "next/link";

const faqs = [
  { q: "What type of AI solutions does Acube AI develop?", a: "Enterprise GPT, RAG applications, AI assistants, multi-agent systems, computer vision, predictive analytics and intelligent document solutions designed around business workflows." },
  { q: "Does Acube AI provide on-premise AI deployment?", a: "Yes. Depending on security, data residency and performance needs, solutions can be deployed on-premise, in a private or public cloud, or in a hybrid environment." },
  { q: "Can Acube AI integrate AI with SAP or existing ERP systems?", a: "Yes. Integration is planned through secure APIs, data services and controlled workflows so AI capabilities complement rather than disrupt core enterprise systems." },
  { q: "Does Acube AI develop Power BI and Microsoft Fabric solutions?", a: "Yes. Capabilities include Power BI dashboards, Microsoft Fabric architectures, data warehousing, forecasting, data models and KPI monitoring." },
  { q: "Which industries does Acube AI serve?", a: "Manufacturing, government, healthcare, retail, education and fintech." },
  { q: "How does Acube AI ensure enterprise data security?", a: "Through appropriate deployment architecture, data controls, role-based access, traceability and governance aligned to each organization’s security policies." },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section-padding" aria-labelledby="faq">
      <div className="container-main grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28">
          <p className="text-sm font-bold text-accent">FREQUENTLY ASKED</p>
          <h2 id="faq" className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Enterprise AI, <span className="gradient-text">clarified.</span>
          </h2>
          <p className="mt-5 leading-8 text-muted">
            Practical answers for teams evaluating a secure data and AI transformation partner.
          </p>
          <span className="btn-gold mt-8 hidden h-24 w-[84px] items-center justify-center [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)] lg:flex">
            <MessagesSquare size={36} />
          </span>
          <Link
            href="/contact" className="btn-gold mt-8 inline-flex items-center gap-2 rounded-full px-6 py-4 shadow-lg shadow-gold/30 transition hover:-translate-y-1">
            Ask our specialists <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="space-y-3">
          {faqs.map(({ q, a }, i) => {
            const active = open === i;
            return (
              <div key={q} className={`rounded-3xl border bg-surface transition-[border-color,box-shadow] ${active ? "border-gold shadow-xl shadow-gold/15" : "border-border hover:border-gold/60"}`}>
                <h3>
                  <button id={`faq-q${i}`} onClick={() => setOpen(active ? -1 : i)} aria-expanded={active} aria-controls={`faq-a${i}`}
                    className="flex w-full items-center gap-4 p-5 text-left font-bold sm:p-6 sm:text-lg">
                    <span className="flex-1">{q}</span>
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${active ? "btn-gold rotate-45" : "bg-surface-secondary text-accent"}`}>
                      <Plus size={20} />
                    </span>
                  </button>
                </h3>
                <motion.div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`}
                  initial={false}
                  animate={{ height: active ? "auto" : 0, opacity: active ? 1 : 0, visibility: active ? "visible" : "hidden" }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden">
                  <p className="px-5 pb-6 text-sm leading-7 text-muted sm:px-6 sm:text-base">{a}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}