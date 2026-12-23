"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Clock } from "lucide-react";

const topics = ["All", "Enterprise AI", "Analytics", "Automation", "Power BI", "Computer Vision", "LLMs", "Industry 4.0", "Government AI"];

// topics decides which filters show each article
const articles = [
  { category: "Enterprise AI", topics: ["Enterprise AI"], minutes: 6, slug: "enterprise-ai-roadmap", title: "From AI experiments to governed enterprise capability", text: "A practical roadmap for grounding, integrating and scaling AI across business workflows." },
  { category: "Analytics", topics: ["Analytics"], minutes: 5, slug: "executive-dashboards", title: "Designing executive dashboards for action", text: "Why decision context matters as much as data visualization." },
  { category: "Computer Vision", topics: ["Computer Vision"], minutes: 7, slug: "vision-ai-operations", title: "Vision AI beyond security monitoring", text: "Operational use cases for safer, smarter industrial environments." },
  { category: "Automation", topics: ["Automation"], minutes: 6, slug: "intelligent-workflows", title: "Building intelligent workflows that people adopt", text: "How to combine automation, judgment and integration in real enterprise processes." },
  { category: "Microsoft Fabric", topics: ["Analytics"], minutes: 6, slug: "microsoft-fabric-foundation", title: "Building a business-led data foundation with Microsoft Fabric", text: "How to align data architecture, ownership and analytics around decisions that matter." },
];

export default function Insights() {
  const [topic, setTopic] = useState("All");
  const visible = articles.filter((a) => topic === "All" || a.topics.includes(topic));

  return (
    <section className="section-padding" aria-labelledby="insights">
      <div className="container-main">
        <p className="text-sm font-bold text-accent">IDEAS & PERSPECTIVES</p>
        <h2 id="insights" className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
          Insights From the <span className="gradient-text">Data and AI Ecosystem</span>
        </h2>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2 lg:flex-wrap">
          {topics.map((t) => (
            <button key={t} onClick={() => setTopic(t)} aria-pressed={topic === t}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${topic === t ? "btn-gold border-transparent" : "border-border bg-surface hover:border-gold"}`}>
              {t}
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {visible.map((article, i) => {
              const { category, minutes, slug, title, text } = article;
              // First two cards are wider than the rest
              const wide = i < 2;
              return (
                <motion.li layout key={slug}
                  initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                  className={wide ? "lg:col-span-3" : "lg:col-span-2"}>
                  <a href={`https://acubeai.com/${slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 transition hover:-translate-y-2 hover:border-gold hover:shadow-2xl hover:shadow-gold/15 sm:p-8">
                    <div aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-light transition-transform duration-500 group-hover:scale-x-100" />
                    <span aria-hidden className="gradient-text text-6xl font-black opacity-40 transition-opacity group-hover:opacity-100">
                      {String(articles.indexOf(article) + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-6 text-xs font-bold uppercase text-accent">{category}</p>
                    <h3 className={`mt-3 font-bold leading-snug ${wide ? "text-2xl sm:text-3xl" : "text-xl"}`}>{title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-muted">{text}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                      <span className="flex items-center gap-2 text-xs text-muted"><Clock size={14} /> {minutes} min</span>
                      <span className="flex items-center gap-3 text-sm font-bold">
                        Read More
                        <span className="btn-gold flex h-10 w-10 items-center justify-center rounded-full transition-transform group-hover:rotate-45">
                          <ArrowUpRight size={18} />
                        </span>
                      </span>
                    </div>
                  </a>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>

        {visible.length === 0 && (
          <p className="rounded-3xl border border-dashed border-gold/50 p-10 text-center text-muted">
            No articles on {topic} yet. Choose “All” to see every insight.
          </p>
        )}
      </div>
    </section>
  );
}