"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BrainCircuit, ChartNoAxesCombined, Workflow, Boxes } from "lucide-react";

const hexagon = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";

const capabilities = [
  {
    id: "ai",
    name: "Artificial Intelligence",
    icon: BrainCircuit,
    kicker: "Language, knowledge & vision",
    title: "Make enterprise information and visual signals immediately useful.",
    text: "Combine governed assistants, RAG, agentic workflows and computer vision for traceable knowledge access and real-time operational intelligence.",
    tags: ["Enterprise GPT & RAG", "AI Assistants", "Multi-agent Systems", "Vision AI & CCTV Analytics", "ANPR & Safety Detection", "Visual Quality Inspection"],
  },
  {
    id: "analytics",
    name: "Analytics",
    icon: ChartNoAxesCombined,
    kicker: "Enterprise analytics",
    title: "Give every decision-maker one trusted view of performance.",
    text: "Unify fragmented data into governed analytics, forecasting and actionable management information.",
    tags: ["Microsoft Fabric", "Power BI Dashboards", "Executive Analytics", "Predictive Models", "Data Warehousing", "KPI Governance"],
  },
  {
    id: "automation",
    name: "Automation",
    icon: Workflow,
    kicker: "Intelligent workflows",
    title: "Connect documents, decisions and systems in transparent workflows.",
    text: "Automate repetitive work while preserving human review for exceptions and accountable decisions.",
    tags: ["Workflow Automation", "OCR & Document AI", "Approval Workflows", "Invoice Processing", "Compliance Verification", "ERP Integration"],
  },
  {
    id: "engineering",
    name: "Product Engineering",
    icon: Boxes,
    kicker: "Digital products",
    title: "Build secure digital products across the modern web stack.",
    text: "From UX and frontend engineering to APIs, cloud delivery and DevOps, create products that are useful, scalable and maintainable.",
    tags: ["React, Next.js, Vue & Angular", "Node.js, Python, PHP & Laravel", "SaaS & Enterprise Portals", "Flutter Mobile & Progressive Web Apps", "APIs & Microservices", "Cloud, DevOps & Quality Engineering"],
  },
];

export default function Capabilities() {
  const [active, setActive] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);

  // Track which section is being read, using the anchors (they do not stick)
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let current = 0;
        capabilities.forEach(({ id }, i) => {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 200) current = i;
        });
        setActive(current);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Keep the active tab in view when the tab bar scrolls sideways on phones
  useEffect(() => {
    const bar = tabs.current;
    const tab = bar?.children[active] as HTMLElement | undefined;
    if (bar && tab) bar.scrollTo({ left: tab.offsetLeft - (bar.clientWidth - tab.clientWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <section className="section-padding" aria-labelledby="capabilities">
      <div className="container-main">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold text-accent">BUSINESS OUTCOMES</p>
          <h2 id="capabilities" className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Four Capabilities. <span className="gradient-text">One Transformation Partner.</span>
          </h2>
          <p className="mt-5 leading-8 text-muted">
            Artificial Intelligence, Analytics, Automation and Product Engineering—connected around how your organization works.
          </p>

        </div>

        {/* Tab bar stays under the header while the sections scroll */}
        <nav aria-label="Capabilities" className="sticky top-[95px] z-30 mt-10 flex justify-center">
          <div ref={tabs} className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-surface/85 p-1.5 shadow-xl shadow-black/10 backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {capabilities.map(({ id, name, icon: Icon }, i) => (
              <Link
                key={id}
                href={`#${id}`}
                onClick={() => setActive(i)}
                aria-current={active === i ? "true" : undefined}
                className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${active === i ? "btn-gold shadow-md shadow-gold/40" : "hover:bg-surface-secondary hover:text-accent"}`}
              >
                <Icon size={16} className={active === i ? "" : "text-accent"} /> {name}
              </Link>
            ))}
          </div>
        </nav>

        <div className="mt-8 flex flex-col gap-3">
          {capabilities.map(({ id, name, icon: Icon, kicker, title, text, tags }, i) => (
            <div key={id} className="contents">
              <span id={id} className="block" style={{ scrollMarginTop: 70 }} />
              <article
                className="rounded-[32px] border border-border bg-surface p-6 shadow-[0_-12px_40px_rgba(0,0,0,0.08)] sm:p-10 lg:sticky"
                style={{ top: 170 + i * 18 }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="grid gap-8 lg:min-h-[340px] lg:grid-cols-[1.2fr_1fr] lg:items-center"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className={`btn-gold flex h-14 w-12 shrink-0 items-center justify-center ${hexagon}`}>
                        <Icon size={23} />
                      </span>
                      <span>
                        <span className="block font-bold">{name}</span>
                        <span className="block text-sm text-accent">{kicker}</span>
                      </span>
                    </div>
                    <h3 className="mt-6 text-2xl font-bold leading-snug sm:text-3xl">{title}</h3>
                    <p className="mt-4 leading-8 text-muted">{text}</p>
                  </div>

                  <ul className="grid content-center gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {tags.map((tag) => (
                      <li key={tag} className="flex items-center gap-3 rounded-2xl border border-border bg-surface-secondary px-4 py-3 text-sm font-medium transition hover:-translate-y-1 hover:border-gold">
                        <span className={`h-3.5 w-3 shrink-0 bg-gold ${hexagon}`} />
                        {tag}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}