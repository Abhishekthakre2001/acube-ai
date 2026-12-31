"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import Link from "next/link";
import { eventsService } from "@/src/services/events.service";
import type { EventRecord } from "@/src/types/events";

const API_URL = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1"
).replace(/\/api\/v1\/?$/, "");

function resolveImageUrl(path?: string) {
    if (!path) return "/images/event-placeholder.jpg";
    if (path.startsWith("http")) return path;
    return `${API_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export default function Events() {
    const [events, setEvents] = useState<EventRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadEvents() {
            try {
                const data = await eventsService.listEvents();
                setEvents(data);
            } catch (err) {
                console.error("Failed to load events:", err);
                setError("Unable to load events. Please try again later.");
            } finally {
                setLoading(false);
            }
        }

        loadEvents();
    }, []);

    if (loading) {
        return (
            <section className="section-padding">
                <div className="container-main text-center text-muted">
                    Loading events...
                </div>
            </section>
        );
    }

    return (
        <section className="section-padding">
            <div className="container-main">
                <div className="mb-8">
                    <p className="text-sm font-bold uppercase tracking-widest text-accent">
                        Featured Events
                    </p>

                    <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                        Explore our{" "}
                        <span className="gradient-text">journey.</span>
                    </h2>
                </div>

                {error ? (
                    <p className="text-center text-red-500">{error}</p>
                ) : events.length === 0 ? (
                    <p className="text-center text-muted">
                        No events available at the moment.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {events.map((event, index) => {
                            const firstImage = event.images?.[0] || event.image_url;

                            return (
                                <motion.article
                                    key={event.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.1,
                                    }}
                                    className="group overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl hover:shadow-gold/10"
                                >
                                    <div className="relative h-52 overflow-hidden">
                                        <Image
                                            src={resolveImageUrl(firstImage)}
                                            alt={event.title}
                                            fill
                                            unoptimized
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                                        <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                                            {event.represented_by || "Acube AI"}
                                        </span>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-muted">
                                            <span className="flex items-center gap-1.5">
                                                <CalendarDays size={14} className="text-accent" />
                                                {event.dates}
                                            </span>

                                            <span className="flex items-center gap-1.5">
                                                <MapPin size={14} className="text-accent" />
                                                {event.location}
                                            </span>
                                        </div>

                                        <h3 className="mt-5 text-xl font-bold leading-snug">
                                            {event.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-muted">
                                            {event.short_description}
                                        </p>

                                        <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                                            <span className="text-xs font-bold uppercase tracking-wider text-muted">
                                                Acube AI
                                            </span>

                                            <Link
                                                href={`/insights/events/id=${event.id}`}
                                                className="inline-flex items-center gap-2 text-sm font-bold text-accent transition-all group-hover:gap-3"
                                            >
                                                Explore Event
                                                <ArrowUpRight size={17} />
                                            </Link>
                                        </div>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
}