"use client";

/**
 * Suggested location: app/about/journey/page.tsx  (route: /about/journey)
 * Uses the same theme tokens/classes as the About page
 * (container-main, section-padding, btn-gold, gradient-text, bg-surface, text-muted, border-gold ...).
 *
 * Note: this is a client component (framer-motion), so it can't export `metadata`.
 * Add the page title/description in a sibling layout.tsx (or split into a server page + client component).
 */

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
    ArrowRight,
    ArrowUpRight,
    Award,
    CalendarDays,
    Flag,
    Handshake,
    Layers,
    Rocket,
    type LucideIcon,
} from "lucide-react";
import Link from "next/link";

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";
const eyebrow = "flex items-center gap-3 text-sm font-bold uppercase text-accent";
const base = "https://acubeai.com/event/";

type Category = "Foundation" | "Project" | "Recognition" | "Event" | "Partnership" | "Launch";

const categoryIcon: Record<Category, LucideIcon> = {
    Foundation: Flag,
    Project: Layers,
    Recognition: Award,
    Event: CalendarDays,
    Partnership: Handshake,
    Launch: Rocket,
};

type Milestone = { date: string; text: string; category: Category; link?: string };

// Same milestones as the About page, in chronological order. `category` powers the filter chips (edit freely).
const milestones: Milestone[] = [
    { date: "2017", category: "Foundation", text: "Web Beta Pvt Ltd is registered and begins delivering web and digital platforms" },
    { date: "2019", category: "Foundation", text: "The Acube AI identity takes shape around Artificial Intelligence, Analytics and Automation" },
    { date: "2023–24", category: "Project", text: "Space on Wheels brings a field-ready mobile application and analytics dashboard to a national science outreach initiative", link: "space-on-wheels-isro-2023-2024" },
    { date: "JUN 2024", category: "Recognition", text: "Acube AI receives the Best Tech of the Year (Data Analytics) recognition at the MSME India Business Awards", link: "msme-india-business-award-2024" },
    { date: "DEC 2025", category: "Event", text: "The team advances its agentic AI and partner capabilities at the Microsoft AI Tour for Partners in Mumbai", link: "microsoft-ai-tour-partners-mumbai-2025" },
    { date: "FEB 2026", category: "Partnership", text: "IAMCP Illuminate strengthens Microsoft ecosystem relationships and the roadmap for joint enterprise delivery", link: "iamcp-illuminate-2026" },
    { date: "FEB 2026", category: "Event", text: "Acube AI presents applied enterprise AI at the India AI Impact Summit in New Delhi", link: "india-ai-impact-summit-2026" },
    { date: "FEB 2026", category: "Recognition", text: "A national Top-10 Buildathon position brings recognition for real-world AI solutions", link: "india-ai-buildathon-recognition-2026" },
    { date: "MAR 2026", category: "Partnership", text: "An AI training MoU with Pallotti College expands internships, live projects and industry exposure", link: "pallotti-college-ai-training-mou-2026" },
    { date: "APR 2026", category: "Launch", text: "A large-scale education platform goes live, followed by hands-on stakeholder enablement", link: "education-platform-launch-ujjain-2026" },
    { date: "APR 2026", category: "Event", text: "SRTMI R&D Connect strengthens Acube AI’s dialogue with India’s steel and research ecosystem", link: "srtmi-rd-connect-steel-2026" },
    { date: "APR 2026", category: "Event", text: "Acube AI joins the global technology ecosystem at GITEX AI Asia in Singapore", link: "gitex-ai-asia-singapore-2026" },
    { date: "2026", category: "Event", text: "An invitation to Chintan Shivir deepens dialogue around AI for India’s steel sector", link: "chintan-shivir-steel-2026" },
];

const yearOf = (date: string) => Number(date.match(/\d{4}/)?.[0] ?? 0);
const years = milestones.map((m) => yearOf(m.date));
const firstYear = Math.min(...years);
const lastYear = Math.max(...years);

const filters: ("All" | Category)[] = ["All", ...(Array.from(new Set(milestones.map((m) => m.category))) as Category[])];

const stats = [
    { value: String(firstYear), label: "Founded" },
    { value: String(milestones.length), label: "Milestones" },
    { value: `${lastYear - firstYear}+`, label: "Years of building" },
];

export default function Journey() {
    const reduce = useReducedMotion();
    const [active, setActive] = useState<"All" | Category>("All");
    const listRef = useRef<HTMLOListElement>(null);

    // Gold line that fills as the timeline scrolls into view
    const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 55%"] });
    const scaleY = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });

    // Filtered list + a flag marking where a new year starts (renders a year marker)
    const rows = useMemo(() => {
        const list = milestones.filter((m) => active === "All" || m.category === active);
        return list.map((m, i) => ({
            ...m,
            id: `${m.date}-${m.text.slice(0, 24)}`,
            showYear: i === 0 || yearOf(list[i - 1].date) !== yearOf(m.date),
            side: i % 2 === 0 ? "left" : "right",
        }));
    }, [active]);

    const fade = (delay = 0) =>
        reduce
            ? {}
            : {
                initial: { opacity: 0, y: 28 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, margin: "0px 0px -8% 0px" },
                transition: { duration: 0.6, delay },
            };

    return (
        <>
            {/* ───────── Timeline ───────── */}
            <section className="section-padding bg-surface-secondary overflow-x-clip pt-16" aria-labelledby="timeline-title">
                {/* <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
                <div aria-hidden className={`pointer-events-none absolute right-[8%] top-24 hidden h-56 w-52 border-2 border-gold/30 lg:block ${HEX}`} />
                <div aria-hidden className={`pointer-events-none absolute right-[16%] top-48 hidden h-28 w-24 bg-gold/15 lg:block ${HEX}`} /> */}

     
                <div className="container-main">
                    <motion.div {...fade()} className="mx-auto max-w-3xl text-center">
                        <h2 id="timeline-title" className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                            Every milestone, <span className="gradient-text">in order.</span>
                        </h2>

                        {/* Filter chips */}
                        <div role="group" aria-label="Filter milestones" className="mt-8 flex flex-wrap justify-center gap-2">
                            {filters.map((f) => {
                                const on = active === f;
                                return (
                                    <button
                                        key={f}
                                        type="button"
                                        aria-pressed={on}
                                        onClick={() => setActive(f)}
                                        className={`rounded-full border px-4 py-2 text-sm font-bold transition ${on
                                                ? "btn-gold border-transparent"
                                                : "border-border bg-surface hover:border-gold hover:text-accent"
                                            }`}
                                    >
                                        {f}
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>

                    <ol ref={listRef} className="relative mx-auto mt-14 max-w-5xl">
                        {/* Track + animated gold progress line */}
                        <div aria-hidden className="absolute bottom-0 left-[19px] top-0 w-[2px] bg-border md:left-1/2 md:-translate-x-1/2" />
                        <motion.div
                            aria-hidden
                            style={reduce ? { scaleY: 1 } : { scaleY }}
                            className="absolute bottom-0 left-[19px] top-0 w-[2px] origin-top bg-gradient-to-b from-gold via-gold to-gold/30 md:left-1/2 md:-translate-x-1/2"
                        />

                        <AnimatePresence mode="popLayout" initial={false}>
                            {rows.map(({ id, date, text, link, category, showYear, side }) => {
                                const Icon = categoryIcon[category];
                                const isLeft = side === "left";
                                return (
                                    <motion.li
                                        key={id}
                                        layout={!reduce}
                                        initial={reduce ? false : { opacity: 0, y: 24 }}
                                        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                                        animate={reduce ? undefined : { opacity: 1, y: 0 }}
                                        exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                                        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                                        transition={{ duration: 0.5 }}
                                        className="relative pb-8"
                                    >
                                        {/* Year marker */}
                                        {showYear && (
                                            <div className="mb-6 pl-14 md:pl-0 md:text-center">
                                                <span className="inline-flex items-center gap-2 rounded-full border border-gold bg-surface px-5 py-2 text-lg font-bold tabular-nums shadow-lg shadow-gold/10">
                                                    <span aria-hidden className={`h-3 w-3 bg-gold ${HEX}`} />
                                                    {yearOf(date)}
                                                </span>
                                            </div>
                                        )}

                                        <div className="relative pl-14 md:grid md:grid-cols-[1fr_72px_1fr] md:pl-0">
                                            {/* Node (mobile) */}
                                            <span aria-hidden className={`absolute left-[9px] top-7 z-10 h-[22px] w-5 bg-gold shadow-[0_0_0_6px_var(--background)] md:hidden ${HEX}`} />
                                            {/* Node (desktop) */}
                                            <span aria-hidden className="relative z-10 hidden justify-center pt-7 md:col-start-2 md:row-start-1 md:flex">
                                                <span className={`h-[22px] w-5 bg-gold shadow-[0_0_0_6px_var(--background)] ${HEX}`} />
                                            </span>

                                            {/* Card */}
                                            <article
                                                className={`group relative overflow-hidden rounded-3xl border border-border bg-surface p-6 transition hover:-translate-y-1 hover:border-gold hover:shadow-2xl hover:shadow-gold/15 sm:p-7 md:row-start-1 ${isLeft ? "md:col-start-1 md:mr-4" : "md:col-start-3 md:ml-4"
                                                    }`}
                                            >
                                                <span aria-hidden className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-70" />
                                                <span aria-hidden className={`absolute -right-5 -top-5 h-24 w-20 bg-gold/10 transition group-hover:bg-gold/20 ${HEX}`} />

                                                <div className="relative flex flex-wrap items-center gap-3">
                                                    <span className="gradient-text text-xl font-bold tabular-nums">{date}</span>
                                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-secondary px-3 py-1 text-xs font-bold text-accent">
                                                        <Icon size={13} aria-hidden /> {category}
                                                    </span>
                                                </div>

                                                <p className="relative mt-4 leading-7">{text}</p>

                                                {link && (
                                                    <Link
                                                        href={`${base}${link}`}
                                                        className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-accent"
                                                    >
                                                        Explore milestone
                                                        <ArrowUpRight size={15} aria-hidden className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                                    </Link>
                                                )}
                                            </article>
                                        </div>
                                    </motion.li>
                                );
                            })}
                        </AnimatePresence>
                    </ol>
                </div>
            </section>

            {/* ───────── CTA ───────── */}
            <section className="section-padding" aria-labelledby="journey-cta">
                <div className="container-main">
                    <motion.div
                        {...fade()}
                        className="relative overflow-hidden rounded-3xl border border-border border-t-[3px] border-t-gold bg-gradient-to-br from-surface to-surface-secondary p-8 text-center shadow-xl shadow-gold/10 sm:p-14"
                    >
                        <div aria-hidden className={`absolute -left-8 -top-8 h-40 w-36 bg-gold/15 ${HEX}`} />
                        <div aria-hidden className={`absolute -bottom-10 -right-8 h-44 w-40 bg-gold/10 ${HEX}`} />
                        <p className={`${eyebrow} relative justify-center`}>What’s next</p>
                        <h2 id="journey-cta" className="relative mx-auto mt-4 max-w-2xl text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                            The next milestone starts with <span className="gradient-text">a conversation.</span>
                        </h2>
                        <p className="relative mx-auto mt-5 max-w-xl leading-8 text-muted">
                            Tell us about the challenge—we’ll help connect intelligence, insight and automation to a practical outcome.
                        </p>
                        <Link
                            href="/contact"
                            className="btn-gold relative mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
                        >
                            Start a conversation <ArrowRight size={16} aria-hidden />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </>
    );
}