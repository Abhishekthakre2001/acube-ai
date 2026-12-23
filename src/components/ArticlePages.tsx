"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";

export type Block = { type: string; text?: string; items?: string[] };

// Each heading starts a new numbered section; text before the first one is the introduction
function toSections(blocks: Block[]) {
    const sections = [{ title: "Introduction", blocks: [] as Block[] }];
    blocks.forEach((b) => {
        if (b.type === "heading") sections.push({ title: b.text!, blocks: [] });
        else sections[sections.length - 1].blocks.push(b);
    });
    return sections;
}

const WORDS_PER_PAGE = 260;
type Section = ReturnType<typeof toSections>[number] & { index: number };

// A section is never split, so no page ends on a heading
function toPages(sections: ReturnType<typeof toSections>) {
    const pages: Section[][] = [[]];
    let used = 0;
    sections.forEach((s, index) => {
        const size = s.blocks.map((b) => [b.text, ...(b.items ?? [])].join(" ")).join(" ").split(/\s+/).length;
        if (used && used + size > WORDS_PER_PAGE) { pages.push([]); used = 0; }
        pages[pages.length - 1].push({ ...s, index });
        used += size;
    });
    return pages;
}

export default function ArticlePages({ title, blocks }: { title: string; blocks: Block[] }) {
    const sections = toSections(blocks);
    const pages = toPages(sections);
    const [active, setActive] = useState(0);

    useEffect(() => {
        const onScroll = () => {
            const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
            const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
            const passed = nodes.filter((n) => n.getBoundingClientRect().top <= 180).length;
            setActive(atBottom ? nodes.length - 1 : Math.max(0, passed - 1));
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div className="mx-auto grid max-w-7xl gap-10  px-5 py-14 lg:grid-cols-[280px_1fr]">
            <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">
                <p className="font-bold">On this page</p>
                <ol className="mt-4 border-l border-border">
                    {sections.map((s, i) => (
                        <li key={s.title}>
                            <a href={`#section-${i + 1}`} aria-current={active === i ? "location" : undefined}
                                className={`-ml-px flex gap-3 border-l-2 py-2.5 pl-5 text-sm transition ${active === i ? "border-gold font-bold text-accent" : "border-transparent text-muted hover:text-accent"}`}>
                                <span className="text-xs leading-5 opacity-60">{String(i + 1).padStart(2, "0")}</span>
                                {s.title}
                            </a>
                        </li>
                    ))}
                </ol>
            </nav>

            <div className="mx-auto w-full max-w-[800px] space-y-8">
                {pages.map((page, p) => (
                    <div key={p} aria-label={`Page ${p + 1}`}
                        className="flex flex-col border border-border bg-surface px-6 py-8 shadow-xl sm:min-h-[1000px] sm:px-16 sm:py-12">
                        <p className="flex justify-between gap-4 border-b border-border pb-3 text-xs text-muted">
                            <span>{title}</span><span className="shrink-0">Acube AI</span>
                        </p>
                        <div className="flex-1">
                            {page.map((s) => (
                                <section key={s.title} id={`section-${s.index + 1}`} data-section className="mt-10 scroll-mt-28">
                                    <h2 className="flex gap-3 text-2xl font-bold">
                                        <span className="text-accent">{s.index + 1}.</span>{s.title}
                                    </h2>
                                    {s.blocks.map((b, j) => {
                                        if (b.type === "list") return (
                                            <ul key={j} className="mt-6 space-y-4">
                                                {b.items!.map((item) => (
                                                    <li key={item} className="flex gap-4 leading-7 text-muted">
                                                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/20 text-accent"><Check size={14} aria-hidden /></span>
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        );
                                        if (b.type === "callout") return <p key={j} className="mt-6 rounded-r-2xl border-l-4 border-gold bg-surface-secondary p-5 font-bold leading-7">{b.text}</p>;
                                        return <p key={j} className="mt-6 text-lg leading-8 text-muted">{b.text}</p>;
                                    })}
                                </section>
                            ))}
                        </div>
                        <p className="mt-10 border-t border-border pt-3 text-center text-xs text-muted">Page {p + 1} of {pages.length}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}