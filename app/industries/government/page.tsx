"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Users, LayoutDashboard, FileSearch, Languages, ClipboardCheck, Workflow, Check } from "lucide-react";
import Breadcrumb from "../../../src/components/ui/Breadcrumb";

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";
const eyebrow = "flex items-center gap-3 text-sm font-bold uppercase text-accent";
const h2 = "mt-3 text-balance text-2xl font-bold leading-tight tracking-tight sm:text-3xl";
const reveal = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
};

const useCases = [
    { title: "Citizen service platforms", icon: Users },
    { title: "Program and scheme dashboards", icon: LayoutDashboard },
    { title: "Intelligent document processing", icon: FileSearch },
    { title: "Multilingual knowledge assistants", icon: Languages },
    { title: "Field inspection applications", icon: ClipboardCheck },
    { title: "Grievance and approval workflows", icon: Workflow },
];
const outcomes = ["More transparent service delivery", "Faster access to program information", "Improved workflow accountability", "Secure, policy-aligned deployment"];
const capabilities = [
    { name: "Enterprise AI", href: "/services#artificial-intelligence" },
    { name: "Analytics", href: "/services#analytics" },
    { name: "Document AI", href: "/services#artificial-intelligence" },
    { name: "Digital Platforms", href: "/services#product-engineering" },
];
const sections = [
    { id: "overview", label: "Capability overview" },
    { id: "use-cases", label: "Priority use cases" },
    { id: "outcomes", label: "Business outcomes" },
];

export default function GovernmentPublicSector() {
    return (
        <>
            {/* Compact inner-page banner */}
            <header className="relative overflow-hidden border-b border-border bg-surface-secondary py-10">
                <div aria-hidden className={`absolute -right-10 -top-16 h-72 w-64 bg-gold/15 ${HEX}`} />
                <div aria-hidden className={`absolute right-48 top-28 h-40 w-36 bg-gold/10 ${HEX}`} />
                <div className="container-main relative">
                    {/* <Breadcrumb items={[{ label: "Industries", href: "/industries" }, { label: "Government & Public Sector" }]} /> */}
                    <h1 className="mt-8 max-w-3xl text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                        Secure digital intelligence for <span className="gradient-text">public-sector outcomes</span>
                    </h1>
                    <p className="mt-4 max-w-2xl leading-8 text-muted">Modernize citizen services, program oversight and institutional workflows with accountable technology.</p>
                </div>
            </header>

            <div className="section-padding">
                <div className="container-main grid gap-12 lg:grid-cols-[260px_1fr]">
                    {/* Side panel */}
                    <aside className="order-2 space-y-8 lg:order-1 lg:sticky lg:top-28 lg:self-start">
                        <nav aria-label="On this page" className="hidden border-l-2 border-border lg:block">
                            {sections.map((s) => (
                                <Link key={s.id} href={`#${s.id}`} className="-ml-[2px] block border-l-2 border-transparent py-2 pl-4 text-sm font-bold transition hover:border-gold hover:text-accent">{s.label}</Link>
                            ))}
                        </nav>
                        <div className="rounded-2xl border border-border border-t-[3px] border-t-gold bg-surface p-6">
                            <h2 className="font-bold">Relevant capabilities</h2>
                            <ul className="mt-2 divide-y divide-border">
                                {capabilities.map((c) => (
                                    <li key={c.name}>
                                        <Link href={c.href} className="flex items-center justify-between gap-2 py-3 text-sm text-muted transition hover:text-accent">
                                            {c.name} <ArrowUpRight size={15} aria-hidden />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>

                    {/* Content */}
                    <div className="order-1 space-y-20 lg:order-2">
                        <motion.section id="overview" {...reveal} className="scroll-mt-28">
                            <p className={eyebrow}><span className="h-px w-10 bg-gold" /> Capability overview</p>
                            <p className="mt-4 text-xl leading-9">Modernize citizen services, program oversight and institutional workflows with accountable technology.</p>
                            <div className="mt-8 grid gap-1 sm:grid-cols-3">
                                {["Strategy", "Engineering", "Outcomes"].map((step) => (
                                    <div key={step} className="btn-gold px-8 py-4 text-center font-bold sm:[clip-path:polygon(0_0,90%_0,100%_50%,90%_100%,0_100%,10%_50%)]">{step}</div>
                                ))}
                            </div>
                            <p className="mt-4 text-xs font-bold tracking-widest text-accent">ACUBE AI · ENTERPRISE TRANSFORMATION</p>
                        </motion.section>

                        <section id="use-cases" className="scroll-mt-28">
                            <p className={eyebrow}><span className="h-px w-10 bg-gold" /> Priority use cases</p>
                            <h2 className={h2}>Technology aligned to <span className="gradient-text">operational priorities</span></h2>
                            <p className="mt-4 max-w-2xl leading-8 text-muted">Start with a well-defined business challenge, validate with real data and deploy into the existing operating model.</p>
                            <ol className="relative mt-8 space-y-4">
                                <div aria-hidden className="absolute bottom-6 left-7 top-6 border-l-2 border-dashed border-gold/60" />
                                {useCases.map(({ title, icon: Icon }, i) => (
                                    <motion.li key={title} {...reveal} className="group relative flex items-center gap-5">
                                        <span className={`btn-gold flex h-16 w-14 shrink-0 items-center justify-center ${HEX}`}><Icon size={22} aria-hidden /></span>
                                        <div className="flex flex-1 items-center justify-between gap-4 rounded-2xl border border-border bg-surface px-6 py-5 transition group-hover:translate-x-1 group-hover:border-gold">
                                            <h3 className="font-bold">{title}</h3>
                                            <span aria-hidden className="text-2xl font-bold text-accent opacity-40">{String(i + 1).padStart(2, "0")}</span>
                                        </div>
                                    </motion.li>
                                ))}
                            </ol>
                        </section>

                        <motion.section id="outcomes" {...reveal} className="scroll-mt-28">
                            <p className={eyebrow}><span className="h-px w-10 bg-gold" /> Business outcomes</p>
                            <h2 className={h2}>Designed to improve <span className="gradient-text">visibility, response and control</span></h2>
                            <ul className="mt-8 grid overflow-hidden rounded-3xl border border-border bg-border gap-px sm:grid-cols-2">
                                {outcomes.map((o) => (
                                    <li key={o} className="flex items-center gap-4 bg-surface p-7 font-bold">
                                        <span className={`flex h-11 w-10 shrink-0 items-center justify-center bg-gold/20 text-accent ${HEX}`}><Check size={18} aria-hidden /></span>{o}
                                    </li>
                                ))}
                            </ul>
                        </motion.section>
                    </div>
                </div>
            </div>

            {/* Closing band */}
            <section className="border-t border-border bg-surface-secondary py-14">
                <div className="container-main flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div>
                        <p className={eyebrow}>Start the conversation</p>
                        <h2 className={h2}>Explore the right roadmap for your organization.</h2>
                    </div>
                    <Link href="/contact" className="btn-gold inline-flex shrink-0 items-center gap-2 self-start rounded-full px-7 py-3 font-bold">
                        Talk to our team <ArrowUpRight size={17} aria-hidden />
                    </Link>
                </div>
            </section>
        </>
    );
}