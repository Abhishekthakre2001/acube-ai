"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
    ArrowLeft,
    CalendarDays,
    MapPin,
    Users,
    Building2,
    CheckCircle2,
    ExternalLink,
} from "lucide-react";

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

export default function EventDetails() {
    const pathname = usePathname();
    const id = pathname.split("/").pop()?.match(/^id=(\d+)$/)?.[1];

    const [event, setEvent] = useState<EventRecord | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {


        if (!id || !/^\d+$/.test(id)) {
            setError("Invalid or missing event ID.");
            setLoading(false);
            return;
        }

        const loadEvent = async () => {

            console.log("Event route ID:", id);
            try {
                setLoading(true);
                setError("");

                console.log("Calling event API:", id);

                const response = await eventsService.getEventById(
                    Number(id)
                );

                console.log("Event API response:", response);

                setEvent(response);
            } catch (err) {
                console.error("Event API error:", err);
                setError("Unable to load this event.");
                setEvent(null);
            } finally {
                setLoading(false);
            }
        };

        loadEvent();
    }, [id]);

    if (error || !event) {
        return (
            <div className="mx-auto max-w-3xl px-5 py-20 text-center">
                <h1 className="text-2xl font-bold">Event Not Found</h1>

                <p className="mt-3 text-sm text-muted">
                    {error || "This event may have been removed."}
                </p>

                <Link
                    href="/insights/events"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-accent"
                >
                    <ArrowLeft size={16} />
                    Back to Events
                </Link>
            </div>
        );
    }

    const images = event.images || (event.image_url ? [event.image_url] : []);

    return (
        <article>
            {/* Event Header */}
            <header className="border-b border-border bg-surface-secondary py-12">
                <div className="mx-auto max-w-7xl px-5">
                    <Link
                        href="/insights/events"
                        className="inline-flex items-center gap-2 text-sm font-bold text-accent"
                    >
                        <ArrowLeft size={16} />
                        Back to Events
                    </Link>

                    <p className="mt-8 text-xs font-bold uppercase tracking-widest text-accent">
                        {event.represented_by || "Acube AI"}
                    </p>

                    <h1 className="mt-3 max-w-4xl text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                        {event.title}
                    </h1>

                    <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
                        {event.short_description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-6 text-sm text-muted">
                        <span className="flex items-center gap-2">
                            <CalendarDays size={18} className="text-accent" />
                            {event.dates}
                        </span>

                        <span className="flex items-center gap-2">
                            <MapPin size={18} className="text-accent" />
                            {event.location}
                        </span>
                    </div>
                </div>
            </header>

            <section className="section-padding">
                <div className="container-main">
                    {/* Event Images */}
                    {images.length > 0 && (
                        <div className="mb-12 grid grid-cols-1 gap-5 md:grid-cols-2">
                            {images.map((image, index) => (
                                <div
                                    key={`${image}-${index}`}
                                    className={`relative h-64 overflow-hidden rounded-2xl sm:h-80 ${index === 0 && images.length > 1
                                            ? "md:col-span-2 md:h-[480px]"
                                            : ""
                                        }`}
                                >
                                    <Image
                                        src={resolveImageUrl(image)}
                                        alt={`${event.title} - Image ${index + 1}`}
                                        fill
                                        priority={index === 0}
                                        unoptimized
                                        sizes="100vw"
                                        className="object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="mx-auto max-w-4xl">
                        {/* Overview */}
                        <section>
                            <h2 className="text-2xl font-bold sm:text-3xl">
                                About This Event
                            </h2>

                            <p className="mt-5 whitespace-pre-line text-base leading-8 text-muted">
                                {event.overview}
                            </p>
                        </section>

                        {/* Event Information */}
                        <section className="mt-10 rounded-2xl border border-border bg-surface p-6 sm:p-8">
                            <h2 className="text-xl font-bold">
                                Event Information
                            </h2>

                            <div className="mt-6 space-y-6">
                                <div className="flex items-start gap-4">
                                    <CalendarDays
                                        className="mt-1 text-accent"
                                        size={20}
                                    />
                                    <div>
                                        <p className="text-sm font-bold">Dates</p>
                                        <p className="mt-1 text-sm text-muted">
                                            {event.dates}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <MapPin
                                        className="mt-1 text-accent"
                                        size={20}
                                    />
                                    <div>
                                        <p className="text-sm font-bold">Location</p>
                                        <p className="mt-1 text-sm text-muted">
                                            {event.location}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <Building2
                                        className="mt-1 text-accent"
                                        size={20}
                                    />
                                    <div>
                                        <p className="text-sm font-bold">Represented By</p>
                                        <p className="mt-1 text-sm text-muted">
                                            {event.represented_by}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Highlights */}
                        {event.highlights?.length > 0 && (
                            <section className="mt-10">
                                <h2 className="text-2xl font-bold">
                                    Event Highlights
                                </h2>

                                <ul className="mt-5 space-y-4">
                                    {event.highlights.map((highlight, index) => (
                                        <li
                                            key={index}
                                            className="flex items-start gap-3 text-sm leading-7 text-muted"
                                        >
                                            <CheckCircle2
                                                size={19}
                                                className="mt-1 shrink-0 text-accent"
                                            />
                                            {highlight}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {/* Visiting Team */}
                        {event.visiting_team?.length > 0 && (
                            <section className="mt-10">
                                <div className="flex items-center gap-3">
                                    <Users className="text-accent" size={24} />
                                    <h2 className="text-2xl font-bold">
                                        Visiting Team
                                    </h2>
                                </div>

                                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                                    {event.visiting_team.map((member, index) => (
                                        <div
                                            key={`${member.name}-${index}`}
                                            className="rounded-xl border border-border bg-surface p-5"
                                        >
                                            <h3 className="font-bold">
                                                {member.name}
                                            </h3>
                                            <p className="mt-1 text-sm text-muted">
                                                {member.designation}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* LinkedIn Post */}
                        {event.linkedin_post_url && (
                            <div className="mt-10 border-t border-border pt-7">
                                <a
                                    href={event.linkedin_post_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
                                >
                                    View LinkedIn Post
                                    <ExternalLink size={16} />
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </article>
    );
}