"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "acube-cookie-choice";

export default function CookieConsent() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        try {
            if (!localStorage.getItem(KEY)) setOpen(true);
        } catch {
            setOpen(true);
        }
    }, []);

    const choose = (choice: "all" | "necessary") => {
        try {
            localStorage.setItem(KEY, choice);
        } catch {
            // storage blocked: just close the popup for this visit
        }
        setOpen(false);
    };

    if (!open) return null;

    return (
        <div
            role="dialog"
            aria-labelledby="cookie-title"
            aria-describedby="cookie-text"
            className="fixed inset-x-4 bottom-4 z-50 rounded-3xl border border-gold/50 bg-surface p-5 text-left shadow-2xl shadow-gold/20 sm:left-auto sm:max-w-md sm:p-6"
        >
            <h2 id="cookie-title" className="text-lg font-bold">
                Your privacy choices
            </h2>
            <p id="cookie-text" className="mt-2 text-sm leading-6 text-muted">
                We use a strictly necessary cookie for secure administrator sessions and local storage to
                remember this choice. We do not currently use advertising or analytics cookies. Read our{" "}
                <Link href="/privacy-policy" className="font-semibold text-accent underline">
                    Privacy Policy
                </Link>
                .
            </p>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <button
                    type="button"
                    onClick={() => choose("all")}
                    className="btn-gold flex-1 rounded-full px-5 py-2.5 text-sm font-bold"
                >
                    Allow cookies
                </button>
                <button
                    type="button"
                    onClick={() => choose("necessary")}
                    className="flex-1 rounded-full border border-border px-5 py-2.5 text-sm font-bold transition-colors hover:border-gold"
                >
                    Only necessary
                </button>
            </div>
        </div>
    );
}