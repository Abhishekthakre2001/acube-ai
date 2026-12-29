"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Plus, ArrowUpRight, BookOpen, Sparkles, Gauge, IdCard, Cctv, Car, Landmark, QrCode, GraduationCap } from "lucide-react";

const hexagon = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";
const filters = ["All", "Artificial Intelligence", "Analytics", "Automation", "Computer Vision", "Enterprise Platforms"];

// group controls the filter; label is shown on the card
const products = [
  {
    name: "Acube KnowledgeAssist",
    group: "Artificial Intelligence",
    icon: BookOpen,
    tags: ["LLM", "RAG", "Enterprise AI"],
    intro: "A multilingual enterprise knowledge assistant grounded in approved organizational content.",
    more: "It helps employees find, understand and apply policies, manuals and business information faster.",
    image: "/images/products/acubeknowledge.webp",
  },
  {
    name: "Enterprise GPT",
    group: "Artificial Intelligence",
    label: "Generative AI",
    icon: Sparkles,
    tags: ["Private AI", "Search", "Governance"],
    intro: "A secure generative-AI workspace grounded in private business documents, systems and workflows.",
    more: "It enables governed research, drafting and decision support within enterprise controls.",
    image: "/images/products/enterprisegpt.png",
  },
  {
    name: "Digital Command Centre",
    group: "Analytics",
    icon: Gauge,
    tags: ["Power BI", "Real-time", "KPI"],
    intro: "A unified operational picture combining critical KPIs, alerts and decisions across functions or locations.",
    more: "Role-specific views help leaders focus on exceptions and action.",
    image: "/images/products/digitalcommandcenter.png",
  },
  {
    name: "AI Visitor Management",
    group: "Automation",
    icon: IdCard,
    tags: ["Automation", "Access", "AI"],
    intro: "A policy-aware visitor platform for registration, approvals, identity verification and controlled access.",
    more: "It simplifies arrival while preserving security and auditability.",
    image: "/images/products/ai-visitormanagement.png",
  },
  {
    name: "AI Surveillance Platform",
    group: "Computer Vision",
    icon: Cctv,
    tags: ["Vision AI", "Alerts", "CCTV"],
    intro: "Real-time computer-vision intelligence for safety, security and operational events across existing cameras.",
    more: "Configurable alerts help teams respond to exceptions sooner.",
    image: "/images/products/AI-Surveillance-Platform.png",
  },
  {
    name: "Vehicle Intelligence Platform",
    group: "Computer Vision",
    icon: Car,
    tags: ["ANPR", "Tracking", "Integration"],
    intro: "ANPR, movement analytics and gate automation for secure, efficient vehicle operations.",
    more: "It connects vehicle events with access rules and operational systems.",
    image: "/images/products/vehicle-intteligence.png",
  },
  {
    name: "Acube CitizenFlow",
    group: "Enterprise Platforms",
    label: "Citizen Platform",
    icon: Landmark,
    tags: ["Web", "Analytics", "Workflow"],
    intro: "A unified citizen engagement and service-delivery platform for programs, requests and field workflows.",
    more: "It improves accessibility, transparency and response tracking across departments.",
    image: "/images/products/citizen.webp",
  },
  {
    name: "Asset QR Management",
    group: "Enterprise Platforms",
    icon: QrCode,
    tags: ["QR", "Mobile", "Assets"],
    intro: "A QR-led platform for identifying, inspecting and tracking distributed assets throughout their lifecycle.",
    more: "Mobile workflows keep ownership, condition and service history visible.",
    image: "/images/products/qr-assets-management.png",
  },
  {
    name: "Training Management System",
    group: "Enterprise Platforms",
    icon: GraduationCap,
    tags: ["Learning", "Reports", "Workflow"],
    intro: "A structured platform for learning delivery, competency tracking and compliance-ready reporting.",
    more: "It connects training plans, attendance, assessments and certifications.",
    image: "/images/products/lms.png",
  },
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
            {visible.map(({ name, group, label, icon: Icon, tags, intro, more, image }) => (
              <motion.article layout key={name}
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                className="group overflow-hidden rounded-3xl border border-border bg-surface transition-[border-color,box-shadow] hover:border-gold hover:shadow-2xl hover:shadow-gold/15">
                {/* Dark banner with network lines */}
                {/* Product Image Banner */}
                <div className="relative h-44 overflow-hidden bg-surface-secondary sm:h-48">
                  <img
                    src={image}
                    alt={`${name} product preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                  {/* Product Icon */}
                  <span
                    className={`absolute bottom-4 left-5 flex h-14 w-12 items-center justify-center btn-gold shadow-lg ${hexagon}`}
                  >
                    <Icon size={24} aria-hidden="true" />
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