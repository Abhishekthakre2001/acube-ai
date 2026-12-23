"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Plus, ArrowUpRight, BookOpen, Sparkles, Gauge, IdCard, Cctv, Car, Landmark, QrCode, GraduationCap } from "lucide-react";

const hexagon = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";
const filters = ["All", "Artificial Intelligence", "Analytics", "Automation", "Computer Vision", "Enterprise Platforms"];

// group controls the filter; label is shown on the card
const products = [
  { name: "Acube KnowledgeAssist", group: "Artificial Intelligence", icon: BookOpen, tags: ["LLM", "RAG", "Enterprise AI"],
    intro: "A multilingual enterprise knowledge assistant grounded in approved organizational content.",
    more: "It helps employees find, understand and apply policies, manuals and business information faster." },
  { name: "Enterprise GPT", group: "Artificial Intelligence", label: "Generative AI", icon: Sparkles, tags: ["Private AI", "Search", "Governance"],
    intro: "A secure generative-AI workspace grounded in private business documents, systems and workflows.",
    more: "It enables governed research, drafting and decision support within enterprise controls." },
  { name: "Digital Command Centre", group: "Analytics", icon: Gauge, tags: ["Power BI", "Real-time", "KPI"],
    intro: "A unified operational picture combining critical KPIs, alerts and decisions across functions or locations.",
    more: "Role-specific views help leaders focus on exceptions and action." },
  { name: "AI Visitor Management", group: "Automation", icon: IdCard, tags: ["Automation", "Access", "AI"],
    intro: "A policy-aware visitor platform for registration, approvals, identity verification and controlled access.",
    more: "It simplifies arrival while preserving security and auditability." },
  { name: "AI Surveillance Platform", group: "Computer Vision", icon: Cctv, tags: ["Vision AI", "Alerts", "CCTV"],
    intro: "Real-time computer-vision intelligence for safety, security and operational events across existing cameras.",
    more: "Configurable alerts help teams respond to exceptions sooner." },
  { name: "Vehicle Intelligence Platform", group: "Computer Vision", icon: Car, tags: ["ANPR", "Tracking", "Integration"],
    intro: "ANPR, movement analytics and gate automation for secure, efficient vehicle operations.",
    more: "It connects vehicle events with access rules and operational systems." },
  { name: "Acube CitizenFlow", group: "Enterprise Platforms", label: "Citizen Platform", icon: Landmark, tags: ["Web", "Analytics", "Workflow"],
    intro: "A unified citizen engagement and service-delivery platform for programs, requests and field workflows.",
    more: "It improves accessibility, transparency and response tracking across departments." },
  { name: "Asset QR Management", group: "Enterprise Platforms", icon: QrCode, tags: ["QR", "Mobile", "Assets"],
    intro: "A QR-led platform for identifying, inspecting and tracking distributed assets throughout their lifecycle.",
    more: "Mobile workflows keep ownership, condition and service history visible." },
  { name: "Training Management System", group: "Enterprise Platforms", icon: GraduationCap, tags: ["Learning", "Reports", "Workflow"],
    intro: "A structured platform for learning delivery, competency tracking and compliance-ready reporting.",
    more: "It connects training plans, attendance, assessments and certifications." },
];

export default function Products() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<string | null>(null);
  const visible = products.filter((p) => filter === "All" || p.group === filter);

  return (
    <section className="section-padding" aria-labelledby="products">
      <div className="container-main">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold text-accent">PRODUCTS & PLATFORMS</p>
          <h2 id="products" className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            AI Products and <span className="gradient-text">Enterprise Platforms</span>
          </h2>
          <p className="mt-5 leading-8 text-muted">
            Deployment-ready foundations, adapted around your systems, users and governance model.
          </p>
        </div>

        <div className="mt-9 flex gap-2 overflow-x-auto pb-2 lg:flex-wrap lg:justify-center">
          {filters.map((f) => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${filter === f ? "btn-gold border-transparent" : "border-border bg-surface hover:border-gold"}`}>
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map(({ name, group, label, icon: Icon, tags, intro, more }) => (
              <motion.article layout key={name}
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                className="group overflow-hidden rounded-3xl border border-border bg-surface transition-[border-color,box-shadow] hover:border-gold hover:shadow-2xl hover:shadow-gold/15">
                {/* Dark banner with network lines */}
                <div className="relative flex h-36 items-center justify-center overflow-hidden bg-[#0f0e0b]">
                  <svg aria-hidden viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-30 transition-transform duration-700 group-hover:scale-125">
                    <path d="M0 30L50 70L95 20L150 60L205 15L250 75L300 35M0 100L50 70L110 105L150 60L195 100L250 75L300 110M95 20L205 15M110 105L195 100" fill="none" stroke="#e9bd3a" />
                  </svg>
                  <span className={`btn-gold relative flex h-20 w-[70px] items-center justify-center transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110 ${hexagon}`}>
                    <Icon size={30} />
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold text-accent">{label ?? group}</p>
                  <h3 className="mt-2 text-xl font-bold">{name}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {intro} {open === name && more}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-border bg-surface-secondary px-3 py-1 text-xs font-medium">{tag}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm font-bold">
                    <button onClick={() => setOpen(open === name ? null : name)} aria-expanded={open === name} className="flex items-center gap-2 text-accent">
                      <Plus size={16} className={`transition-transform ${open === name ? "rotate-45" : ""}`} />
                      {open === name ? "Show less" : "Read more"}
                    </button>
                    <Link href="/contact" aria-label={`Enquire about ${name}`} className="flex items-center gap-1 hover:text-accent">
                      Enquire <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}