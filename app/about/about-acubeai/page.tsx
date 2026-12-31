"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BrainCircuit, ChartNoAxesCombined, Workflow, Target, Eye, Building2 } from "lucide-react";
import Breadcrumb from "../../../src/components/ui/Breadcrumb";
import Image from "next/image";
import Link from "next/link";

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";
const eyebrow = "flex items-center gap-3 text-sm font-bold uppercase text-accent";
const h2 = "mt-4 max-w-3xl text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl";

const trio = [
    { n: "01", tag: "INTELLIGENCE", name: "Artificial Intelligence", text: "Knowledge assistants, agentic systems and computer vision.", icon: BrainCircuit },
    { n: "02", tag: "INSIGHT", name: "Analytics", text: "Trusted data, performance intelligence and forecasting.", icon: ChartNoAxesCombined },
    { n: "03", tag: "ACTION", name: "Automation", text: "Connected workflows, document intelligence and execution.", icon: Workflow },
];

const leaders = [
    {
        initials: "AP",
        image: "/images/founders/Abhishek.png",
        role: "Sales and Marketing Head",
        name: "Abhishek Pophali",
        url: "https://www.linkedin.com/in/abhishek-p-b91395ba/",
        text: "Abhishek Pophali brings 12+ years of experience in sales, marketing, business development, and client engagement. At Acube AI, he drives business growth, strategic partnerships, enterprise relationships, and market expansion, helping connect business challenges with impactful Data & AI solutions."
    },
    {
        initials: "AK",
        image: "/images/founders/Akash.png",
        role: "Technology and Operations Head",
        name: "Akash Kirtane",
        url: "https://www.linkedin.com/in/akashkirtane/",
        text: "Akash Kirtane brings 12+ years of experience in technology, digital transformation, and business operations. At Acube AI, he leads technology strategy, solution architecture, and project delivery, with a focus on Artificial Intelligence, Data Analytics, Automation, and enterprise technology solutions."
    },
];

const base = "https://acubeai.com/event/";
const journey = [
    { date: "2017", text: "Web Beta Pvt Ltd is registered and begins delivering web and digital platforms" },
    { date: "2019", text: "The Acube AI identity takes shape around Artificial Intelligence, Analytics and Automation" },
    { date: "2023–24", text: "Space on Wheels brings a field-ready mobile application and analytics dashboard to a national science outreach initiative", link: "space-on-wheels-isro-2023-2024" },
    { date: "JUN 2024", text: "Acube AI receives the Best Tech of the Year (Data Analytics) recognition at the MSME India Business Awards", link: "msme-india-business-award-2024" },
    { date: "DEC 2025", text: "The team advances its agentic AI and partner capabilities at the Microsoft AI Tour for Partners in Mumbai", link: "microsoft-ai-tour-partners-mumbai-2025" },
    { date: "FEB 2026", text: "IAMCP Illuminate strengthens Microsoft ecosystem relationships and the roadmap for joint enterprise delivery", link: "iamcp-illuminate-2026" },
    { date: "FEB 2026", text: "Acube AI presents applied enterprise AI at the India AI Impact Summit in New Delhi", link: "india-ai-impact-summit-2026" },
    { date: "FEB 2026", text: "A national Top-10 Buildathon position brings recognition for real-world AI solutions", link: "india-ai-buildathon-recognition-2026" },
    { date: "MAR 2026", text: "An AI training MoU with Pallotti College expands internships, live projects and industry exposure", link: "pallotti-college-ai-training-mou-2026" },
    { date: "APR 2026", text: "A large-scale education platform goes live, followed by hands-on stakeholder enablement", link: "education-platform-launch-ujjain-2026" },
    { date: "APR 2026", text: "SRTMI R&D Connect strengthens Acube AI’s dialogue with India’s steel and research ecosystem", link: "srtmi-rd-connect-steel-2026" },
    { date: "APR 2026", text: "Acube AI joins the global technology ecosystem at GITEX AI Asia in Singapore", link: "gitex-ai-asia-singapore-2026" },
    { date: "2026", text: "An invitation to Chintan Shivir deepens dialogue around AI for India’s steel sector", link: "chintan-shivir-steel-2026" },
];

const reveal = {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 0.6 },
};

// The three faces of the A-CUBE
function CubeFigure() {
    const faces = [
        { points: "100,6 190,58 100,110 10,58", fill: "#fbe05a", x: 100, y: 62, label: "Strategy" },
        { points: "10,58 100,110 100,214 10,162", fill: "#e9bd3a", x: 54, y: 142, label: "Engineering" },
        { points: "100,110 190,58 190,162 100,214", fill: "#c99a1e", x: 146, y: 142, label: "Outcomes" },
    ];
    return (
        <motion.svg role="img" aria-label="Cube with three faces: Strategy, Engineering, Outcomes" viewBox="0 0 200 220"
            className="mx-auto w-full max-w-[380px] overflow-visible drop-shadow-[0_30px_40px_rgba(201,154,30,0.35)]"
            animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
            {faces.map((f) => (
                <g key={f.label}>
                    <polygon points={f.points} fill={f.fill} stroke="var(--background)" strokeWidth={4} />
                    <path d={`M${f.points.split(" ")[0]}L${f.points.split(" ")[2]}`} stroke="#fff6a8" strokeWidth={0.8} opacity={0.6} />
                    <text x={f.x} y={f.y} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1a1503">{f.label}</text>
                </g>
            ))}
        </motion.svg>
    );
}

export default function About() {
    return (
        <>
            {/* <Breadcrumb
                className="m-8"
                items={[
                    { label: "About", href: "/about" },
                    { label: "About Acubeai" },
                ]}
            /> */}

            {/* Capability overview + legal entity */}
            {/* <section className="section-padding" aria-labelledby="overview">
                <div className="container-main grid items-center gap-14 lg:grid-cols-2">
                    <motion.div {...reveal}>
                        <p className={eyebrow}><span className="h-px w-10 bg-gold" /> Capability overview</p>
                        <h2 id="overview" className={h2}>Strategy, engineering and <span className="gradient-text">outcomes.</span></h2>
                        <p className="mt-6 leading-8 text-muted">The Acube AI name reflects the capabilities we bring together to help enterprises understand complexity, make informed decisions and move work forward.</p>
                        <p className="mt-6 text-xs font-bold tracking-widest text-accent">ACUBE AI · ENTERPRISE TRANSFORMATION</p>
                    </motion.div>
                    <CubeFigure />
                </div>

                <div className="container-main mt-16">
                    <motion.div {...reveal} className="grid gap-6 rounded-3xl border border-border bg-surface p-7 sm:grid-cols-[auto_1fr] sm:p-10">
                        <span className={`btn-gold flex h-16 w-14 items-center justify-center ${HEX}`}><Building2 size={26} aria-hidden /></span>
                        <div>
                            <p className="text-xs font-bold tracking-widest text-accent">LEGAL ENTITY</p>
                            <h3 className="mt-2 text-2xl font-bold">Acube AI operates under Web Beta Pvt Ltd</h3>
                            <p className="mt-3 leading-8 text-muted">Web Beta Pvt Ltd was registered in 2017, is DIPP registered and has actively delivered web technology solutions since its inception.</p>
                        </div>
                    </motion.div>
                </div>
            </section> */}

            {/* Leadership */}
            <section className="section-padding bg-surface-secondary" aria-labelledby="leadership">
                <div className="container-main">
                    <motion.div {...reveal}>
                        <p className={eyebrow}><span className="h-px w-10 bg-gold" /> Leadership</p>
                        <h2 id="leadership" className={h2}>Founders <span className="gradient-text">Profile</span></h2>
                        <p className="mt-6 max-w-2xl leading-8 text-muted">Experienced business and technology leaders connecting enterprise priorities with practical Data & AI transformation.</p>
                    </motion.div>
                    <div className="mt-12 grid gap-8 lg:grid-cols-2">
                        {leaders.map(({ initials, image, role, name, text, url }, i) => (
                            <motion.article
                                key={name}
                                {...reveal}
                                transition={{ duration: 0.6, delay: i * 0.12 }}
                                className="group overflow-hidden rounded-3xl border border-border border-t-[3px] border-t-gold bg-surface transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-gold/15"
                            >
                                {/* Founder Image */}
                                <div className="relative h-72 overflow-hidden bg-surface-secondary sm:h-80">
                                    <Image
                                        src={image}
                                        alt={name}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                                    <div className="absolute bottom-6 left-7 right-7">
                                        <p className="text-sm font-bold text-gold">{role}</p>
                                        <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                                            {name}
                                        </h3>
                                    </div>
                                </div>

                                {/* Founder Details */}
                                <div className="p-7 sm:p-9">
                                    <p className="leading-8 text-muted">{text}</p>

                                    <Link
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`View LinkedIn profile of ${name}`}
                                        className="mt-7 inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-bold transition hover:border-gold hover:text-accent"
                                    >
                                        View LinkedIn Profile
                                        <ArrowUpRight size={16} aria-hidden />
                                    </Link>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Intelligence, Insight, Action */}
            <section className="section-padding bg-surface-secondary" aria-labelledby="why">
                <div className="container-main">
                    <motion.div {...reveal} className="mx-auto max-w-3xl text-center">
                        <p className={`${eyebrow} justify-center`}>Why Acube AI</p>
                        <h2 id="why" className={`${h2} mx-auto`}>Intelligence, insight and action—<span className="gradient-text">designed to work together.</span></h2>
                        <p className="mt-6 leading-8 text-muted">Our name reflects three connected disciplines at the heart of enterprise transformation. Artificial Intelligence interprets knowledge and operational signals. Analytics converts data into evidence. Automation carries decisions into consistent execution.</p>
                    </motion.div>

                    <ol className="relative mt-14 grid gap-5 md:grid-cols-3">
                        <div aria-hidden className="absolute left-[16%] right-[16%] top-[52px] hidden h-px bg-gradient-to-r from-transparent via-gold to-transparent md:block" />
                        {trio.map(({ n, tag, name, text, icon: Icon }, i) => (
                            <motion.li key={n} {...reveal} transition={{ duration: 0.6, delay: i * 0.12 }}
                                className="group relative rounded-3xl border border-border bg-surface p-8 text-center transition hover:-translate-y-2 hover:border-gold hover:shadow-2xl hover:shadow-gold/15">
                                <span className={`btn-gold relative mx-auto flex h-[84px] w-[74px] items-center justify-center ${HEX}`}><Icon size={30} aria-hidden /></span>
                                <p className="mt-6 text-xs font-bold tracking-widest text-accent">{n} · {tag}</p>
                                <h3 className="mt-2 text-2xl font-bold">{name}</h3>
                                <p className="mt-3 text-sm leading-7 text-muted">{text}</p>
                            </motion.li>
                        ))}
                    </ol>
                    <p className="mt-10 text-center font-bold">One partner connecting advanced technology to practical business outcomes.</p>
                </div>
            </section>

            {/* Purpose */}
            <section className="section-padding" aria-labelledby="purpose">
                <div className="container-main">
                    <motion.div {...reveal}>
                        <p className={eyebrow}><span className="h-px w-10 bg-gold" /> Our purpose</p>
                        <h2 id="purpose" className={h2}>Make advanced technology <span className="gradient-text">useful, secure and operational.</span></h2>
                        <p className="mt-6 max-w-2xl leading-8 text-muted">We connect strategy, engineering, industry context and long-term support to build capabilities that fit real organizations.</p>
                    </motion.div>
                    <div className="mt-12 grid gap-5 md:grid-cols-2">
                        {[
                            { icon: Target, title: "Mission", text: "Help organizations combine intelligence, insight and automation for better decisions and operations." },
                            { icon: Eye, title: "Vision", text: "Be a trusted enterprise partner for responsible, outcome-led digital transformation." },
                        ].map(({ icon: Icon, title, text }, i) => (
                            <motion.div key={title} {...reveal} transition={{ duration: 0.6, delay: i * 0.12 }}
                                className="relative overflow-hidden rounded-3xl border border-border border-t-[3px] border-t-gold bg-gradient-to-br from-surface to-surface-secondary p-8 shadow-xl shadow-gold/10 sm:p-10">
                                <div aria-hidden className={`absolute -right-6 -top-6 h-36 w-32 bg-gold/15 ${HEX}`} />
                                <span className={`btn-gold relative flex h-14 w-12 items-center justify-center ${HEX}`}><Icon size={22} aria-hidden /></span>
                                <h3 className="relative mt-6 text-2xl font-bold">{title}</h3>
                                <p className="relative mt-3 leading-8 text-muted">{text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>



            {/* Journey */}
            {/* <section className="section-padding overflow-x-clip" aria-labelledby="journey">
                <div className="container-main">
                    <motion.div {...reveal} className="mx-auto max-w-3xl text-center">
                        <p className={`${eyebrow} justify-center`}>Milestones</p>
                        <h2 id="journey" className={`${h2} mx-auto`}>Our <span className="gradient-text">journey</span></h2>
                    </motion.div>

                    <ol className="relative mx-auto mt-14 max-w-4xl">
                        <div aria-hidden className="absolute bottom-0 left-[19px] top-0 w-[2px] bg-gradient-to-b from-gold via-gold/40 to-transparent sm:left-[155px]" />
                        {[...journey].reverse().map(({ date, text, link }, i) => (
                            <motion.li key={`${date}-${i}`} {...reveal} className="relative grid grid-cols-[40px_1fr] gap-x-4 pb-8 sm:grid-cols-[120px_40px_1fr]">
                                <span className="col-span-2 pb-2 pl-14 text-sm font-bold text-accent sm:col-span-1 sm:pb-0 sm:pl-0 sm:pt-5 sm:text-right">{date}</span>
                                <span aria-hidden className={`z-10 col-start-1 row-start-2 flex h-[22px] w-5 items-center justify-center self-start justify-self-center bg-gold sm:col-start-2 sm:row-start-1 sm:mt-[22px] ${HEX}`} />
                                <div className="col-start-2 row-start-2 rounded-2xl border border-border bg-surface p-5 transition hover:border-gold hover:shadow-lg hover:shadow-gold/10 sm:col-start-3 sm:row-start-1">
                                    <p className="leading-7">{text}</p>
                                    {link && (
                                        <Link href={`${base}${link}`} className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-accent">
                                            Explore milestone <ArrowUpRight size={15} aria-hidden />
                                        </Link>
                                    )}
                                </div>
                            </motion.li>
                        ))}
                    </ol>
                </div>
            </section> */}
        </>
    );
}