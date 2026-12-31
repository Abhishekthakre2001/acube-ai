"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
    BookOpen,
    Users,
    Target,
    MessageSquareText,
    ShieldCheck,
    Sparkles,
    HeartHandshake,
    PartyPopper,
    Trophy,
    Gamepad2,
    Smile,
    Images,
} from "lucide-react";
import Breadcrumb from "../../../src/components/ui/Breadcrumb"; // adjust if Breadcrumb lives elsewhere
import Image from "next/image";
import { galleryService } from "@/src/services/gallery.service";
import type { GalleryItem } from "@/src/types/gallery";

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";
const eyebrow = "flex items-center gap-3 text-sm font-bold uppercase text-accent";
const h2 = "mt-4 max-w-3xl text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl";

const values = [
    { icon: BookOpen, title: "Keep Learning", text: "Hands-on exploration, knowledge sharing and space to deepen technical craft." },
    { icon: Users, title: "Build Together", text: "Open collaboration across disciplines, experience levels and business contexts." },
    { icon: Target, title: "Own the Outcome", text: "Teams stay close to users and remain accountable beyond the first release." },
    { icon: MessageSquareText, title: "Speak Clearly", text: "Respectful communication, thoughtful feedback and transparent decisions." },
    { icon: ShieldCheck, title: "Engineer Responsibly", text: "Security, privacy and responsible AI are part of everyday delivery." },
    { icon: Sparkles, title: "Celebrate Progress", text: "We recognize meaningful progress, steady improvement and shared wins." },
];

// Add your photos to public/life/ with these names. Until then each tile shows a gold gradient.
const moments = [
    {
        icon: HeartHandshake,
        tag: "Team connections",
        title: "Making space to celebrate together",
        photo: "/images/life-acubeai1.png",
        span: "sm:col-span-2 lg:row-span-2",
    },
    {
        icon: PartyPopper,
        tag: "Shared occasions",
        title: "Celebrating the moments that unite us",
        photo: "/images/life-acubeai2.png",
        span: "",
    },
    {
        icon: Sparkles,
        tag: "Festive spirit",
        title: "Traditions shared as one team",
        photo: "/images/life-acubeai3.png",
        span: "",
    },
    {
        icon: Trophy,
        tag: "Team sports",
        title: "Energy, sportsmanship and friendly competition",
        photo: "/images/life-acubeai4.png",
        span: "sm:col-span-2",
    },
    {
        icon: Gamepad2,
        tag: "Beyond work",
        title: "Playing together, growing together",
        photo: "/images/life-acubeai5.png",
        span: "sm:col-span-2",
    },
    {
        icon: Smile,
        tag: "Connected culture",
        title: "Stronger relationships beyond the desk",
        photo: "/images/life-acubeai6.png",
        span: "sm:col-span-2",
    },
];

const fallback = "linear-gradient(135deg, #1a1813, #6b4e00 60%, #e9bd3a)";
const photoStyle = (url: string) => ({ backgroundImage: `url("${url}"), ${fallback}` });

const reveal = {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 0.6 },
};

export default function LifeAtAcube() {
    const [gallery, setGallery] = useState<GalleryItem[]>([]);

    useEffect(() => {
        galleryService
            .listGallery()
            .then(setGallery)
            .catch((error) => {
                console.error("Failed to load gallery:", error);
            });
    }, []);

    const resolveGalleryImg = (url: string) => {
        if (!url) return "";

        if (url.startsWith("/uploads/")) {
            const base = (
                process.env.NEXT_PUBLIC_API_URL ||
                "http://localhost:5000/api/v1"
            ).replace(/\/api\/v1\/?$/, "");

            return `${base}${url}`;
        }

        return url;
    };

    return (
        <>
            {/* <Breadcrumb items={[{ label: "Life at Acube AI", href: "/life-at-acube-ai" }]} className="m-8" /> */}


            {/* One team */}
            <section className="section-padding" aria-labelledby="team">
                <div className="container-main grid items-center gap-14 lg:grid-cols-2">
                    <motion.div {...reveal}>
                        <p className={eyebrow}><span className="h-px w-10 bg-gold" /> One team, many perspectives</p>
                        <h2 id="team" className={h2}>Building meaningful <span className="gradient-text">technology together.</span></h2>
                        <p className="mt-6 text-xs font-bold tracking-widest text-accent">ACUBE AI · ENTERPRISE TRANSFORMATION</p>
                    </motion.div>

                    <motion.div {...reveal} className="relative">
                        <div aria-hidden className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-br from-gold/20 to-transparent blur-xl" />
                        <Image
                            src="/images/life-acubeai1.png"
                            alt="ACUBE AI"
                            width={600}
                            height={600}
                            priority
                            className="rounded-lg h-auto w-full object-contain"
                        />
                    </motion.div>
                </div>
            </section>

            {/* How we work */}
            <section className="section-padding bg-surface-secondary" aria-labelledby="work">
                <div className="container-main">
                    <motion.div {...reveal} className="mx-auto max-w-3xl text-center">
                        <p className={`${eyebrow} justify-center`}>How we work</p>
                        <h2 id="work" className={`${h2} mx-auto`}>Built around learning, <span className="gradient-text">trust and impact</span></h2>
                        <p className="mt-6 leading-8 text-muted">Our teams work closely across AI, data, automation and product engineering while remaining accountable for clear client outcomes.</p>
                    </motion.div>

                    <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {values.map(({ icon: Icon, title, text }, i) => (
                            <motion.li key={title} {...reveal} transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                                className="group relative overflow-hidden rounded-3xl border border-border bg-surface p-8 transition hover:-translate-y-2 hover:border-gold hover:shadow-2xl hover:shadow-gold/15">
                                <span aria-hidden className="absolute right-6 top-4 text-6xl font-black text-gold/15 transition group-hover:text-gold/30">{String(i + 1).padStart(2, "0")}</span>
                                <span className={`btn-gold relative flex h-14 w-12 items-center justify-center transition-transform duration-500 group-hover:rotate-[360deg] ${HEX}`}><Icon size={22} aria-hidden /></span>
                                <h3 className="relative mt-6 text-xl font-bold">{title}</h3>
                                <p className="relative mt-3 text-sm leading-7 text-muted">{text}</p>
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Life in moments */}

            {/* Life in moments */}
            <section className="section-padding" aria-labelledby="moments">
                <div className="container-main">
                    <motion.div {...reveal} className="max-w-3xl">
                        <p className={eyebrow}>
                            <span className="h-px w-10 bg-gold" />
                            Life in moments
                        </p>

                        <h2 id="moments" className={h2}>
                            The people behind{" "}
                            <span className="gradient-text">the possibilities</span>
                        </h2>

                        <p className="mt-6 leading-8 text-muted">
                            Learning, celebrations, shared traditions and time together
                            beyond delivery all contribute to how our team connects and grows.
                        </p>
                    </motion.div>

                    <ul className="mt-12 grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:auto-rows-[230px] lg:grid-cols-4">
                        {gallery.length > 0
                            ? gallery.map((item, i) => (
                                <motion.li
                                    key={item.id}
                                    {...reveal}
                                    transition={{
                                        duration: 0.5,
                                        delay: (i % 3) * 0.08,
                                    }}
                                    style={{
                                        backgroundImage: `url("${resolveGalleryImg(item.image_url)}")`,
                                    }}
                                    className={`group relative flex flex-col justify-end overflow-hidden rounded-3xl bg-cover bg-center p-6 text-white shadow-lg ${i === 0 ? "sm:col-span-2 lg:row-span-2" : ""
                                        }`}
                                >
                                    <span
                                        aria-hidden
                                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity group-hover:from-black/95"
                                    />

                                    <span
                                        aria-hidden
                                        className="absolute inset-3 rounded-2xl border border-white/0 transition-colors duration-500 group-hover:border-gold/60"
                                    />

                                    <span
                                        className={`btn-gold absolute left-5 top-5 flex h-12 w-11 items-center justify-center transition-transform duration-500 group-hover:scale-110 ${HEX}`}
                                    >
                                        <Images size={20} aria-hidden />
                                    </span>

                                    <span className="relative">
                                        <span className="text-xs font-bold uppercase tracking-widest text-[#fbe85a]">
                                            {item.title}
                                        </span>

                                        <span className="mt-2 block text-lg font-bold leading-snug sm:text-xl">
                                            {item.short_description}
                                        </span>
                                    </span>
                                </motion.li>
                            ))
                            : moments.map(({ icon: Icon, tag, title, photo, span }, i) => (
                                <motion.li
                                    key={tag}
                                    {...reveal}
                                    transition={{
                                        duration: 0.5,
                                        delay: (i % 3) * 0.08,
                                    }}
                                    style={photoStyle(photo)}
                                    className={`group relative flex flex-col justify-end overflow-hidden rounded-3xl bg-cover bg-center p-6 text-white shadow-lg ${span}`}
                                >
                                    <span
                                        aria-hidden
                                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent transition-opacity group-hover:from-black/95"
                                    />

                                    <span
                                        aria-hidden
                                        className="absolute inset-3 rounded-2xl border border-white/0 transition-colors duration-500 group-hover:border-gold/60"
                                    />

                                    <span
                                        className={`btn-gold absolute left-5 top-5 flex h-12 w-11 items-center justify-center transition-transform duration-500 group-hover:scale-110 ${HEX}`}
                                    >
                                        <Icon size={20} aria-hidden />
                                    </span>

                                    <span className="relative">
                                        <span className="text-xs font-bold uppercase tracking-widest text-[#fbe85a]">
                                            {tag}
                                        </span>

                                        <span className="mt-2 block text-xl font-bold leading-snug sm:text-2xl">
                                            {title}
                                        </span>
                                    </span>
                                </motion.li>
                            ))}
                    </ul>
                </div>
            </section>

        </>
    );
}