"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Breadcrumb from "./ui/Breadcrumb";
import EnquiryForm from "./EnquiryForm";
import { serviceGroups, services } from "../lib/services";

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";
const eyebrow = "flex items-center gap-3 text-sm font-bold uppercase text-accent";
const h2 = "mt-4 max-w-3xl text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl";
const reveal = {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 0.6 },
};
const adoption = ["Clear success measures", "Security and governance by design",
    "Integration with the current technology landscape", "Scalable support after launch"];

export default function ServiceView({ slug }: { slug: string }) {
    const service = services.find((s) => s.slug === slug)!;
    const { name, category, summary } = service;
    const Icon = serviceGroups.find((g) => g.label === category)!.icon;
    const inSentence = name === "Power Platform" ? name
        : name.split(" ").map((w) => (/[A-Z]{2}/.test(w) ? w : w.toLowerCase())).join(" ");
    const blocks = [
        { title: "What we deliver", items: [`${name} strategy and opportunity assessment`,
            "Enterprise architecture and experience design", "Secure data, API and system integration",
            "Production engineering, testing and deployment", "Governance, monitoring and continuous improvement"] },
        { title: "Built for enterprise adoption", items: adoption },
    ];

    return (
        <>
            <Breadcrumb className="m-8" items={[{ label: "Services", href: "/services" }, { label: name }]} />

            <section className="section-padding bg-surface-secondary">
                <div className="container-main grid items-start gap-12 lg:grid-cols-2">
                    <motion.div {...reveal}>
                        <span className={`btn-gold flex h-[84px] w-[74px] items-center justify-center ${HEX}`}><Icon size={30} aria-hidden /></span>
                        <p className={`${eyebrow} mt-8`}><span className="h-px w-10 bg-gold" /> {category}</p>
                        <h1 className={h2}>{name} <span className="gradient-text">engineered for measurable enterprise value</span></h1>
                        <p className="mt-6 max-w-xl leading-8 text-muted">{summary}</p>
                        <a href="#enquiry" className="btn-gold mt-8 inline-flex rounded-full px-6 py-3 text-sm font-bold">Enquire about this service</a>
                    </motion.div>
                    <EnquiryForm key={slug} service={name} />
                </div>
            </section>

            <section className="section-padding">
                <div className="container-main">
                    <motion.div {...reveal}>
                        <p className={eyebrow}><span className="h-px w-10 bg-gold" /> Acube AI · Enterprise transformation</p>
                        <h2 className={h2}>From focused use case to <span className="gradient-text">reliable production capability</span></h2>
                        <p className="mt-6 max-w-2xl leading-8 text-muted">
                            Acube AI combines business context, product thinking and hands-on engineering to deliver {inSentence} capabilities that integrate with existing teams, data and operating processes.
                        </p>
                    </motion.div>
                    <div className="mt-12 grid gap-5 md:grid-cols-2">
                        {blocks.map((b, i) => (
                            <motion.div key={b.title} {...reveal} transition={{ duration: 0.6, delay: i * 0.12 }}
                                className="rounded-3xl border border-border border-t-[3px] border-t-gold bg-surface p-7 sm:p-9">
                                <h3 className="text-2xl font-bold">{b.title}</h3>
                                <ul className="mt-5 space-y-4">
                                    {b.items.map((item) => (
                                        <li key={item} className="flex gap-3 leading-7 text-muted">
                                            <Check size={18} className="mt-1 shrink-0 text-accent" aria-hidden />{item}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}