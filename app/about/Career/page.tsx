"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight, Briefcase, Check, ChevronDown, Clock, Globe, GraduationCap, HeartHandshake,
    Lightbulb, MapPin, Rocket, Search, Sparkles, Users, Handshake, X,
} from "lucide-react";
import Breadcrumb from "../../../src/components/ui/Breadcrumb"; // adjust if Breadcrumb lives elsewhere
import { HR_EMAIL, jobs as fallbackJobs, life, reasons, type Job } from "./careers-data";
import { jobsService } from "@/src/services/jobs.service";
import type { JobRecord } from "@/src/types/jobs";

type Filter = "Open" | "Closed" | "All";

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";
const eyebrow = "flex items-center gap-3 text-sm font-bold uppercase text-accent";
const h2 = "mt-4 max-w-3xl text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl";

// One icon per reason, in the same order as your list
const reasonIcons = [Rocket, GraduationCap, Globe, Handshake, Lightbulb, Users, HeartHandshake];

const reveal = {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 0.6 },
};

type DynamicJob = Job & { id?: number };

const splitList = (value?: string): string[] =>
    value ? value.split("|").map((s) => s.trim()).filter(Boolean) : [];

function mapRecordToJob(r: JobRecord): DynamicJob {
    const sections = [
        { heading: "Key responsibilities", items: splitList(r.responsibilities) },
        { heading: "Required skills", items: splitList(r.required_skills) },
        { heading: "Good to have", items: splitList(r.good_to_have) },
        { heading: "What you will learn", items: splitList(r.what_you_learn) },
    ].filter((s) => s.items.length > 0);

    return {
        id: r.id,
        team: r.team,
        title: r.title,
        exp: r.exp,
        type: r.type,
        place: r.place,
        tags: splitList(r.tags),
        overview: r.overview,
        closed: !Boolean(r.is_active),
        sections,
    };
}

export default function Careers() {
    const [jobs, setJobs] = useState<DynamicJob[]>(fallbackJobs);
    const [filter, setFilter] = useState<Filter>("Open");
    const [query, setQuery] = useState("");
    const [openId, setOpenId] = useState<string | null>(fallbackJobs.find((j) => !j.closed)?.title ?? null);
    const [applyingJob, setApplyingJob] = useState<DynamicJob | null>(null);
    const [applyLoading, setApplyLoading] = useState(false);
    const [applyMessage, setApplyMessage] = useState("");

    useEffect(() => {
        let active = true;
        jobsService
            .listJobs()
            .then((records) => {
                if (!active || !records.length) return;
                const mapped = records.map(mapRecordToJob);
                setJobs(mapped);
                setOpenId(mapped.find((j) => !j.closed)?.title ?? null);
            })
            .catch(() => {
                // Keep fallbackJobs if API is unavailable
            });
        return () => {
            active = false;
        };
    }, []);


    async function handleApplySubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!applyingJob?.id || applyLoading) return;

        const form = e.currentTarget;
        const fd = new FormData(form);

        setApplyMessage("");

        // Verify CAPTCHA checkbox
        if (fd.get("robotCheck") !== "verified") {
            setApplyMessage("Please confirm that you are not a robot.");
            return;
        }

        // Verify privacy consent
        if (fd.get("consent") !== "accepted") {
            setApplyMessage("Please accept the Privacy Policy before applying.");
            return;
        }

        // Validate resume
        const resume = fd.get("resume");

        if (!(resume instanceof File) || resume.size === 0) {
            setApplyMessage("Please upload your resume.");
            return;
        }

        const allowedTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];

        if (!allowedTypes.includes(resume.type)) {
            setApplyMessage("Please upload a PDF, DOC, or DOCX resume.");
            return;
        }

        setApplyLoading(true);

        try {
            await jobsService.applyToJob(applyingJob.id, fd);

            setApplyMessage(
                "Application submitted successfully! Our team will review your profile."
            );

            form.reset();
        } catch (err) {
            setApplyMessage(
                err instanceof Error
                    ? err.message
                    : "Failed to submit application. Please try again."
            );
        } finally {
            setApplyLoading(false);
        }
    }


    const counts = {
        Open: jobs.filter((j) => !j.closed).length,
        Closed: jobs.filter((j) => j.closed).length,
        All: jobs.length,
    };

    const shown = useMemo(() => {
        const q = query.trim().toLowerCase();
        return jobs.filter((j) => {
            if (filter === "Open" && j.closed) return false;
            if (filter === "Closed" && !j.closed) return false;
            return !q || [j.title, j.team, j.place, ...j.tags].some((t) => t.toLowerCase().includes(q));
        });
    }, [filter, query, jobs]);

    const careerImages = [
        {
            src: "/images/careers/carrier2.png",
            alt: "Team collaboration at ACUBE AI",
            title: "Collaborate",
        },
        {
            src: "/images/careers/carrier3.png",
            alt: "AI learning and workshop",
            title: "Learn together",
        },
        {
            src: "/images/careers/carrier4.png",
            alt: "ACUBE AI team event",
            title: "Celebrate success",
        },
        {
            src: "/images/careers/carrier5.png",
            alt: "ACUBE AI team at work",
            title: "Build together",
        },
    ];

    return (
        <>
            {/* <Breadcrumb items={[{ label: "Careers", href: "/careers" }]} className="m-8" /> */}
            {/* Banner */}
            <header className="relative isolate overflow-hidden border-b border-border">
                {/* Background effects */}
                <div className="hero-grid pointer-events-none absolute inset-0 -z-10 opacity-40" />

                <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[500px] w-[500px] rounded-full bg-gold/15 blur-[130px]" />

                <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[400px] w-[400px] rounded-full bg-gold/10 blur-[120px]" />

                <div className="container-main grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">

                    {/* Left content */}
                    <div className="relative z-10">
                        <p className={eyebrow}>
                            <span className="h-px w-10 bg-gold" />
                            Careers at ACUBE AI
                        </p>

                        <h1 className="mt-6 max-w-2xl text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                            Build your career
                            <span className="gradient-text block mt-2">
                                with us.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
                            At ACUBE AI, you’ll work on real-world challenges where
                            Artificial Intelligence, Analytics, and Automation create
                            measurable business impact. Grow alongside experienced
                            teams, explore emerging technologies, and build solutions
                            that move from ideas to real enterprise deployments.
                        </p>

                        {/* CTA buttons */}
                        <div className="mt-9 flex flex-wrap items-center gap-4">
                            <button
                                type="button"
                                onClick={() =>
                                    document
                                        .getElementById("openings")
                                        ?.scrollIntoView({ behavior: "smooth" })
                                }
                                className="btn-gold group flex items-center gap-3 rounded-full px-7 py-4 font-semibold shadow-lg shadow-gold/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-gold/40"
                            >
                                Explore open roles
                                <ChevronDown
                                    size={18}
                                    aria-hidden
                                    className="transition-transform duration-300 group-hover:translate-y-1"
                                />
                            </button>

                            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-surface/70 px-5 py-3 text-sm font-semibold backdrop-blur-md">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                                {counts.Open} {counts.Open === 1 ? "open role" : "open roles"}
                            </span>
                        </div>

                        {/* Supporting highlights */}
                        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-border pt-7">
                            <div>
                                <p className="text-sm font-semibold">Innovation</p>
                                <p className="mt-1 text-xs text-muted">Build what's next</p>
                            </div>

                            <div>
                                <p className="text-sm font-semibold">Collaboration</p>
                                <p className="mt-1 text-xs text-muted">Grow together</p>
                            </div>

                            <div>
                                <p className="text-sm font-semibold">Impact</p>
                                <p className="mt-1 text-xs text-muted">Make ideas matter</p>
                            </div>
                        </div>
                    </div>

                    {/* Right image */}
                    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
                        {/* Image glow */}
                        <div className="absolute -inset-5 rounded-[2rem] bg-gold/15 blur-3xl" />

                        <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-surface p-2 shadow-2xl shadow-black/10">
                            <Image
                                src="/images/careers/carrer1.png"
                                alt="Life and workplace at ACUBE AI"
                                width={900}
                                height={750}
                                priority
                                className="h-[320px] w-full rounded-2xl object-cover sm:h-[420px] lg:h-[480px]"
                            />

                            {/* Image overlay */}
                            <div className="pointer-events-none absolute inset-x-2 bottom-2 rounded-b-2xl bg-gradient-to-t from-black/75 via-black/20 to-transparent p-6 pt-20">
                                <p className="text-lg font-bold text-white sm:text-xl">
                                    Think. Innovate. Grow.
                                </p>
                                <p className="mt-1 text-sm text-white/80">
                                    Be part of something meaningful.
                                </p>
                            </div>
                        </div>

                        {/* Floating accent */}
                        <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-gold/20 bg-surface/95 px-5 py-4 shadow-xl backdrop-blur-md sm:block">
                            <p className="text-sm font-bold">Your next chapter starts here.</p>
                            <p className="mt-1 text-xs text-muted">Discover opportunities at ACUBE AI</p>
                        </div>
                    </div>
                </div>

                {/* Team Image Gallery */}
                <motion.div
                    {...reveal}
                    className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4"
                >
                    {careerImages.map((item, i) => (
                        <motion.div
                            key={item.src}
                            whileHover={{ y: -6 }}
                            transition={{ duration: 0.3 }}
                            className="group relative h-[190px] overflow-hidden rounded-2xl border border-border shadow-lg sm:h-[240px]"
                        >
                            <Image
                                src={item.src}
                                alt={item.alt}
                                fill
                                sizes="(max-width: 640px) 50vw, 25vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                            <div className="absolute bottom-0 left-0 p-4">
                                <p className="font-bold text-white">{item.title}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </header>



            {/* Why Acube AI */}
            <section className="section-padding" aria-labelledby="why-career">
                <div className="container-main">
                    <motion.div {...reveal}>
                        <p className={eyebrow}><span className="h-px w-10 bg-gold" /> Why Acube AI</p>
                        <h2 id="why-career" className={h2}>Why build your career <span className="gradient-text">at Acube AI?</span></h2>
                    </motion.div>

                    <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {reasons.map(([heading, description], i) => {
                            const Icon = reasonIcons[i % reasonIcons.length];
                            return (
                                <motion.li key={heading} {...reveal} transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                                    className={`group relative overflow-hidden rounded-3xl border border-border bg-surface p-7 transition hover:-translate-y-2 hover:border-gold hover:shadow-2xl hover:shadow-gold/15 ${i === 0 ? "lg:col-span-2" : ""}`}>
                                    <span aria-hidden className="absolute right-5 top-3 text-6xl font-black text-gold/15 transition group-hover:text-gold/30">{String(i + 1).padStart(2, "0")}</span>
                                    <span className={`btn-gold relative flex h-14 w-12 items-center justify-center transition-transform duration-500 group-hover:rotate-[360deg] ${HEX}`}><Icon size={22} aria-hidden /></span>
                                    <h3 className="relative mt-5 text-lg font-bold">{heading}</h3>
                                    <p className="relative mt-2 text-sm leading-7 text-muted">{description}</p>
                                </motion.li>
                            );
                        })}
                    </ul>
                </div>
            </section>

            {/* Life */}
            <section className="section-padding bg-surface-secondary" aria-labelledby="life-career">
                <div className="container-main">
                    <motion.div {...reveal} className="max-w-3xl">
                        <p className={eyebrow}><span className="h-px w-10 bg-gold" /> Life at Acube AI</p>
                        <h2 id="life-career" className={h2}>Learning, building and <span className="gradient-text">showing up together</span></h2>
                        <p className="mt-6 leading-8 text-muted">
                            From partner learning sessions to national AI forums, our people stay connected to the ideas, communities, and conversations shaping enterprise technology.
                        </p>
                    </motion.div>

                    <ul className="mt-12 grid gap-5 md:grid-cols-3">
                        {life.map(([heading, description], i) => (
                            <motion.li key={heading} {...reveal} transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="relative overflow-hidden rounded-3xl border border-border border-t-[3px] border-t-gold bg-gradient-to-br from-surface to-surface-secondary p-8 shadow-xl shadow-gold/10">
                                <div aria-hidden className={`absolute -right-6 -top-6 h-36 w-32 bg-gold/15 ${HEX}`} />
                                <Sparkles aria-hidden size={22} className="relative text-accent" />
                                <h3 className="relative mt-5 text-xl font-bold">{heading}</h3>
                                <p className="relative mt-2 text-muted">{description}</p>
                            </motion.li>
                        ))}
                    </ul>

                    <motion.div {...reveal} className="mt-12 text-center">
                        <p className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-2xl font-bold sm:text-4xl">
                            {["Build.", "Learn.", "Solve.", "Grow."].map((w) => (
                                <span key={w} className="flex items-center gap-4">
                                    <span aria-hidden className={`hidden h-5 w-[18px] bg-gold sm:block ${HEX}`} />
                                    <span className="gradient-text">{w}</span>
                                </span>
                            ))}
                        </p>
                        <p className="mx-auto mt-4 max-w-xl leading-8 text-muted">Work on technology that moves beyond prototypes and into real enterprise environments.</p>
                    </motion.div>
                </div>
            </section>

            {/* Openings */}
            <section id="openings" className="section-padding" aria-labelledby="openings-title">
                <div className="container-main">
                    <motion.div {...reveal} className="max-w-3xl">
                        <p className={eyebrow}><span className="h-px w-10 bg-gold" /> Open positions</p>
                        <h2 id="openings-title" className={h2}>Current <span className="gradient-text">opportunities</span></h2>
                        <p className="mt-6 leading-8 text-muted">Review the required experience and skills carefully. Apply only to the one active opening that matches your profile.</p>
                    </motion.div>

                    {/* Filter and search */}
                    <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div role="group" aria-label="Filter job openings" className="inline-flex self-start rounded-full border border-border bg-surface p-1.5 shadow-sm">
                            {(["Open", "Closed", "All"] as Filter[]).map((f) => (
                                <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
                                    className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition ${filter === f ? "btn-gold shadow-md shadow-gold/30" : "text-muted hover:text-accent"}`}>
                                    {f}
                                    <span className={`rounded-full px-2 py-0.5 text-xs ${filter === f ? "bg-black/10" : "bg-surface-secondary"}`}>{counts[f]}</span>
                                </button>
                            ))}
                        </div>

                        <label className="relative block md:w-80">
                            <span className="sr-only">Search roles</span>
                            <Search size={18} aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by role, team or skill"
                                className="w-full rounded-full border border-border bg-surface py-3.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-muted focus:border-gold focus:ring-2 focus:ring-gold/30" />
                        </label>
                    </div>

                    <ul className="mt-8 space-y-4">
                        {shown.map((job) => {
                            const open = openId === job.title;
                            return (
                                <li key={job.title} className={`overflow-hidden rounded-3xl border bg-surface transition-[border-color,box-shadow] ${open ? "border-gold shadow-xl shadow-gold/15" : "border-border hover:border-gold/60"} ${job.closed ? "opacity-80" : ""}`}>
                                    <h3>
                                        <button type="button" aria-expanded={open} aria-controls={`job-${job.title}`} onClick={() => setOpenId(open ? null : job.title)}
                                            className="flex w-full items-center gap-4 p-5 text-left sm:p-7">
                                            <span aria-hidden className={`flex h-14 w-12 shrink-0 items-center justify-center text-lg font-bold ${job.closed ? "bg-surface-secondary text-muted" : "btn-gold"} ${HEX}`}>
                                                {job.team.charAt(0)}
                                            </span>
                                            <span className="min-w-0 flex-1">
                                                <span className="block text-xs font-bold uppercase tracking-wider text-accent">{job.team}</span>
                                                <span className="mt-1 block text-lg font-bold leading-snug sm:text-xl">{job.title}</span>
                                                <span className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-normal text-muted">
                                                    <span className="flex items-center gap-1.5"><Clock size={14} aria-hidden />{job.exp}</span>
                                                    <span className="flex items-center gap-1.5"><Briefcase size={14} aria-hidden />{job.type}</span>
                                                    <span className="flex items-center gap-1.5"><MapPin size={14} aria-hidden />{job.place}</span>
                                                </span>
                                            </span>
                                            {job.closed && <span className="hidden shrink-0 rounded-full bg-red-500/10 px-3 py-1 text-xs font-bold text-red-500 sm:block">Position closed</span>}
                                            <span aria-hidden className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${open ? "btn-gold rotate-180" : "bg-surface-secondary text-accent"}`}>
                                                <ChevronDown size={20} />
                                            </span>
                                        </button>
                                    </h3>

                                    <AnimatePresence initial={false}>
                                        {open && (
                                            <motion.div id={`job-${job.title}`} role="region" aria-label={job.title}
                                                initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.35 }} className="overflow-hidden">
                                                <div className="border-t border-border px-5 pb-8 pt-6 sm:px-7">
                                                    {job.closed && <p className="mb-4 font-bold text-red-500 sm:hidden">Position closed</p>}
                                                    {job.tags.length > 0 && (
                                                        <ul className="mb-5 flex flex-wrap gap-2">
                                                            {job.tags.map((tag) => (
                                                                <li key={tag} className="rounded-full border border-border bg-surface-secondary px-3 py-1 text-xs font-semibold">{tag}</li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                    <p className="max-w-3xl leading-8 text-muted">{job.overview}</p>

                                                    <div className="mt-8 grid gap-8 md:grid-cols-2">
                                                        {job.sections.map((section) => (
                                                            <div key={section.heading}>
                                                                <h4 className="flex items-center gap-3 font-bold">
                                                                    <span aria-hidden className={`h-3.5 w-3 bg-gold ${HEX}`} />{section.heading}
                                                                </h4>
                                                                <ul className="mt-4 space-y-2.5">
                                                                    {section.items.map((item) => (
                                                                        <li key={item} className="flex gap-3 text-sm leading-6 text-muted">
                                                                            <Check size={16} aria-hidden className="mt-0.5 shrink-0 text-accent" />{item}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    <div className="mt-8">
                                                        {job.closed ? (
                                                            <p className="font-bold text-red-500">This opening is closed now. Thank you for your interest.</p>
                                                        ) : job.id ? (
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setApplyingJob(job);
                                                                    setApplyMessage("");
                                                                }}
                                                                className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-4 shadow-lg shadow-gold/30 transition hover:-translate-y-1"
                                                            >
                                                                Apply for this role <ArrowUpRight size={18} aria-hidden />
                                                            </button>
                                                        ) : (
                                                            <Link href={`mailto:${HR_EMAIL}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                                                                className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-4 shadow-lg shadow-gold/30 transition hover:-translate-y-1">
                                                                Apply for this role <ArrowUpRight size={18} aria-hidden />
                                                            </Link>
                                                        )}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>
                            );
                        })}
                    </ul>

                    {shown.length === 0 && (
                        <p className="mt-8 rounded-3xl border border-dashed border-gold/50 p-10 text-center text-muted">No job openings found in this category.</p>
                    )}
                </div>
            </section>

            {/* Job Application Modal */}
            {applyingJob && (
                <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm sm:items-center sm:p-4">
                    <div className="relative my-auto max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-surface p-5 shadow-2xl sm:p-8">
                        <button
                            type="button"
                            onClick={() => setApplyingJob(null)}
                            aria-label="Close application form"
                            className="absolute right-5 top-5 rounded-full p-2 text-muted hover:bg-surface-secondary"
                        >
                            <X size={20} />
                        </button>

                        <h3 className="text-xl font-bold">Apply for {applyingJob.title}</h3>
                        <p className="mt-1 text-xs text-muted">
                            {applyingJob.team} · {applyingJob.type} · {applyingJob.place}
                        </p>


                        <form onSubmit={handleApplySubmit} className="mt-5 space-y-4">

                            {/* Application warning */}
                            <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
                                <p className="text-sm font-bold text-amber-500">
                                    Apply only when your profile matches the opening.
                                </p>
                                <p className="mt-2 text-xs leading-relaxed text-muted">
                                    Applications that do not meet the requested role, experience or skill
                                    requirements will be rejected during screening. Each candidate may apply
                                    to only one opening, and the same email address cannot be used for
                                    another application.
                                </p>
                            </div>

                            {/* Personal details */}
                            <input
                                name="applicant_name"
                                required
                                placeholder="Full Name *"
                                pattern="[A-Za-z ]+"
                                title="Only alphabetic characters and spaces are allowed."
                                className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                            />

                            <div className="grid gap-4 sm:grid-cols-2">
                                <input
                                    name="applicant_email"
                                    type="email"
                                    required
                                    placeholder="Email Address *"
                                    className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                                />

                                <input
                                    name="applicant_phone"
                                    type="tel"
                                    required
                                    pattern="[0-9]{10}"
                                    minLength={10}
                                    maxLength={10}
                                    inputMode="numeric"
                                    title="Please enter exactly 10 digits."
                                    placeholder="Mobile Number *"
                                    className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                                />
                            </div>

                            <input
                                name="current_location"
                                required
                                placeholder="Current Location *"
                                className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                            />

                            {/* Professional details */}
                            <div className="grid gap-4 sm:grid-cols-2">
                                <input
                                    name="experience"
                                    pattern="[0-9]"
                                    minLength={1}
                                    maxLength={2}
                                    inputMode="numeric"
                                    title="Please enter digits."
                                    required
                                    placeholder="Total Experience (e.g. 2 Years) *"
                                    className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                                />

                                <input
                                    name="current_organization"
                                    placeholder="Current Organization"
                                    className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                                />

                                <input
                                    name="current_ctc"
                                    placeholder="Current CTC"
                                    className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                                />

                                <input
                                    name="expected_ctc"
                                    required
                                    placeholder="Expected CTC *"
                                    className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                                />

                                <input
                                    name="notice_period"
                                    required
                                    placeholder="Notice Period *"
                                    className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                                />

                                <input
                                    name="linkedin_profile"
                                    type="url"
                                    placeholder="LinkedIn Profile URL"
                                    className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                                />
                            </div>

                            <input
                                name="portfolio_url"
                                type="url"
                                placeholder="Portfolio / GitHub URL"
                                className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                            />

                            {/* Cover note */}
                            <textarea
                                name="cover_note"
                                rows={3}
                                placeholder="Cover Note / Message"
                                className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                            />

                            {/* Resume */}
                            <div>
                                <label className="mb-2 block text-xs font-medium">
                                    Upload Resume (PDF, DOC, DOCX) *
                                </label>
                                <input
                                    type="file"
                                    name="resume"
                                    accept=".pdf,.doc,.docx"
                                    required
                                    aria-label="Upload Resume"
                                    className="w-full rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-gold/15 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-accent outline-none focus:border-gold"
                                />
                            </div>

                            {/* I'm not a robot */}

                            {/* Robot verification */}
                            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-border bg-surface-secondary p-4 transition hover:border-gold">
                                <span className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        name="robotCheck"
                                        value="verified"
                                        required
                                        className="h-5 w-5 accent-gold"
                                    />
                                    <span className="text-sm font-medium">
                                        I'm not a robot
                                    </span>
                                </span>

                                <span className="text-center">
                                    <span className="block text-xs font-bold tracking-wider text-accent">
                                        ACUBE AI
                                    </span>
                                    <span className="block text-[10px] text-muted">
                                        Security Check
                                    </span>
                                </span>
                            </label>


                            {/* Privacy consent */}

                            {/* Privacy consent */}
                            <label className="flex cursor-pointer items-start gap-2 text-xs leading-relaxed text-muted">
                                <input
                                    type="checkbox"
                                    name="consent"
                                    value="accepted"
                                    required
                                    className="mt-0.5 h-4 w-4 shrink-0 accent-gold"
                                />

                                <span>
                                    I agree that Acube AI / Web Beta Pvt Ltd may use the information
                                    submitted for recruitment purposes, as described in the{" "}
                                    <a
                                        href="/privacy-policy"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-semibold text-gold underline underline-offset-2"
                                    >
                                        Privacy Policy
                                    </a>.
                                    *
                                </span>
                            </label>


                            {applyMessage && (
                                <p className="text-sm font-medium text-accent">{applyMessage}</p>
                            )}

                            {/* Buttons */}
                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setApplyingJob(null)}
                                    className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={applyLoading}
                                    className="btn-gold rounded-full px-6 py-2.5 text-sm font-semibold disabled:opacity-60"
                                >
                                    {applyLoading ? "Submitting..." : "Submit Application"}
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            )}
        </>
    );
}