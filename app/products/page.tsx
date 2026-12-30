"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Users, BookOpen, Sparkles, QrCode, Cctv, UserCheck, Car, GraduationCap, MonitorDot, ClipboardList } from "lucide-react";
import Breadcrumb from "../../src/components/ui/Breadcrumb";

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";
const filters = ["All", "Artificial Intelligence", "Analytics", "Automation", "Computer Vision", "Enterprise Platforms"];

const p = (name: string, category: string, group: string, icon: typeof Users, tags: string, first: string, more: string, image: string) =>
    ({ name, category, group, icon, tags: tags.split("|"), first, more, image, });

const products = [
    p(
        "Acube CitizenFlow",
        "Citizen Platform",
        "Enterprise Platforms",
        Users,
        "Web|Analytics|Workflow",
        "A unified citizen engagement and service-delivery platform for programs, requests and field workflows.",
        "It improves accessibility, transparency and response tracking across departments.",
        "/images/products/citizen.webp",
    ),
    p(
        "Acube KnowledgeAssist",
        "Artificial Intelligence",
        "Artificial Intelligence",
        BookOpen,
        "LLM|RAG|Enterprise AI",
        "A multilingual enterprise knowledge assistant grounded in approved organizational content.",
        "It helps employees find, understand and apply policies, manuals and business information faster.",
        "/images/products/acubeknowledge.webp"
    ),
    p(
        "Enterprise GPT",
        "Generative AI",
        "Artificial Intelligence",
        Sparkles,
        "Private AI|Search|Governance",
        "A secure generative-AI workspace grounded in private business documents, systems and workflows.",
        "It enables governed research, drafting and decision support within enterprise controls.",
        "/images/products/enterprisegpt.png"
    ),
    p(
        "Asset QR Management",
        "Enterprise Platforms",
        "Enterprise Platforms",
        QrCode,
        "QR|Mobile|Assets",
        "A QR-led platform for identifying, inspecting and tracking distributed assets throughout their lifecycle.",
        "Mobile workflows keep ownership, condition and service history visible.",
        "/images/products/qr-assets-management.png"
    ),
    p(
        "AI Surveillance Platform",
        "Computer Vision",
        "Computer Vision",
        Cctv,
        "Vision AI|Alerts|CCTV",
        "Real-time computer-vision intelligence for safety, security and operational events across existing cameras.",
        "Configurable alerts help teams respond to exceptions sooner.",
        "/images/products/AI-Surveillance-Platform.png"
    ),
    p(
        "AI Visitor Management",
        "Automation",
        "Automation",
        UserCheck,
        "Automation|Access|AI",
        "A policy-aware visitor platform for registration, approvals, identity verification and controlled access.",
        "It simplifies arrival while preserving security and auditability.",
        "/images/products/ai-visitormanagement.png"
    ),
    p(
        "Vehicle Intelligence Platform",
        "Computer Vision",
        "Computer Vision",
        Car,
        "ANPR|Tracking|Integration",
        "ANPR, movement analytics and gate automation for secure, efficient vehicle operations.",
        "It connects vehicle events with access rules and operational systems.",
        "/images/products/vehicle-intteligence.png"
    ),
    p(
        "Training Management System",
        "Enterprise Platforms",
        "Enterprise Platforms",
        GraduationCap,
        "Learning|Reports|Workflow",
        "A structured platform for learning delivery, competency tracking and compliance-ready reporting.",
        "It connects training plans, attendance, assessments and certifications.",
        "/images/products/lms.png"
    ),
    p(
        "Digital Command Centre",
        "Analytics",
        "Analytics",
        MonitorDot,
        "Power BI|Real-time|KPI",
        "A unified operational picture combining critical KPIs, alerts and decisions across functions or locations.",
        "Role-specific views help leaders focus on exceptions and action.",
        "/images/products/digitalcommandcenter.png"
    ),
    p(
        "Exam Management System",
        "Education Technology",
        "Enterprise Platforms",
        ClipboardList,
        "Examinations|Workflow|Reports",
        "An end-to-end platform for examination planning, candidate administration, centre coordination and result workflows.",
        "It brings control, traceability and timely reporting to complex assessment operations.",
        "/images/products/exam-management.webp"
    ),
];

export default function Products() {
    const [filter, setFilter] = useState("All");
    const [open, setOpen] = useState<string | null>(null);
    const shown = products.filter((x) => filter === "All" || x.group === filter);

    return (
        <>
            <header className="relative overflow-hidden border-b border-border bg-surface-secondary py-10">
                <div aria-hidden className={`absolute -right-10 -top-16 h-72 w-64 bg-gold/15 ${HEX}`} />
                <div className="container-main relative">
                    {/* <Breadcrumb items={[{ label: "Products & Platforms" }]} /> */}
                    <h1 className="mt-8 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                        Enterprise platforms <span className="gradient-text">ready to adapt</span>
                    </h1>
                    <p className="mt-4 max-w-2xl leading-8 text-muted">Product foundations designed around your processes, users, integration landscape and governance model.</p>
                    <p className="mt-4 text-xs font-bold tracking-widest text-accent">STRATEGY · ENGINEERING · OUTCOMES</p>
                </div>
            </header>

            <section className="section-padding" aria-label="Products">
                <div className="container-main">
                    <div className="flex flex-wrap gap-3">
                        {filters.map((f) => (
                            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
                                className={`rounded-full border px-5 py-2 text-sm font-bold transition ${filter === f ? "btn-gold border-gold" : "border-border hover:border-gold"}`}>
                                {f}
                            </button>
                        ))}
                    </div>

                    <div className="mt-10 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {shown.map(({ name, category, icon: Icon, tags, first, more, image }) => (
                            <motion.article
                                key={name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="overflow-hidden rounded-3xl border border-border border-t-[3px] border-t-gold bg-surface transition hover:shadow-2xl hover:shadow-gold/15"
                            >
                                {/* Product Image */}
                                <div className="group relative aspect-[16/9] overflow-hidden bg-surface-secondary">
                                    <img
                                        src={image}
                                        alt={`${name} product preview`}
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        loading="lazy"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                                    <span className={`absolute bottom-4 left-5 btn-gold flex h-12 w-11 items-center justify-center ${HEX}`}>
                                        <Icon size={22} aria-hidden />
                                    </span>
                                </div>

                                {/* Product Details */}
                                <div className="p-7">
                                    <p className="text-xs font-bold uppercase tracking-widest text-accent">
                                        {category}
                                    </p>

                                    <h2 className="mt-2 text-xl font-bold">{name}</h2>

                                    <p className="mt-3 text-sm leading-7 text-muted">
                                        {first}{open === name && ` ${more}`}
                                    </p>

                                    <ul className="mt-4 flex flex-wrap gap-2">
                                        {tags.map((t) => (
                                            <li
                                                key={t}
                                                className="rounded-full border border-border px-3 py-1 text-xs"
                                            >
                                                {t}
                                            </li>
                                        ))}
                                    </ul>

                                    <button
                                        type="button"
                                        aria-expanded={open === name}
                                        onClick={() => setOpen(open === name ? null : name)}
                                        className="mt-5 text-sm font-bold text-accent"
                                    >
                                        {open === name ? "Read less" : "Read more"}
                                    </button>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="border-t border-border bg-surface-secondary py-14">
                <div className="container-main flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div>
                        <p className="text-sm font-bold uppercase text-accent">Start the conversation</p>
                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Explore the right roadmap for your organization.</h2>
                    </div>
                    <Link href="/contact" className="btn-gold inline-flex items-center gap-2 self-start rounded-full px-7 py-3 font-bold">
                        Talk to our team <ArrowUpRight size={17} aria-hidden />
                    </Link>
                </div>
            </section>
        </>
    );
}