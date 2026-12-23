import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import data from "@/src/data/insights.json";
import Breadcrumb from "@/src/components/ui/Breadcrumb";

export const metadata: Metadata = { title: "Insights | Acube AI", description: data.header.description };

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";

export default function BlogList() {
    const { header, posts } = data;

    return (
        <>
         <Breadcrumb items={[{ label: header.eyebrow }]} className="m-8"/>
            <header className="bg-surface-secondary py-14 text-center">
                
                <div className="container-main">
                    <p className="text-sm font-bold uppercase text-accent">{header.eyebrow}</p>
                    <h1 className="mx-auto mt-4 max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                        {header.title} <span className="gradient-text">{header.highlight}</span>
                    </h1>
                    <p className="mx-auto mt-5 max-w-2xl leading-8 text-muted">{header.description}</p>
                </div>
            </header>

            <section className="section-padding" aria-label="All articles">
                <div className="container-main grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {posts.map((post, i) => (
                        <Link key={post.slug} href={`/insights/blog/${post.slug}`}
                            className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface transition hover:-translate-y-2 hover:border-gold hover:shadow-2xl hover:shadow-gold/15">
                            <div aria-hidden className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-gold/30 to-transparent">
                                <div className={`absolute -right-6 -top-10 h-40 w-36 bg-gold/20 transition duration-700 group-hover:rotate-12 ${HEX}`} />
                                <span className={`btn-gold flex h-20 w-[70px] items-center justify-center text-xl font-bold ${HEX}`}>
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                            </div>
                            <div className="flex flex-1 flex-col p-7">
                                <p className="text-xs font-bold tracking-widest text-accent">{post.category}</p>
                                <h2 className="mt-3 text-xl font-bold leading-snug">{post.title}</h2>
                                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-muted">{post.summary}</p>
                                <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm">
                                    <span className="flex items-center gap-2 text-muted"><Clock size={15} aria-hidden /> {post.readTime} read</span>
                                    <span className="flex items-center gap-1.5 font-bold text-accent">Read more <ArrowUpRight size={15} aria-hidden /></span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </>
    );
}