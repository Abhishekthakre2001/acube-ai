import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import data from "../../../../src/data/insights.json";
import ArticlePages from "../../../../src/components/ArticlePages";
import Breadcrumb from "@/src/components/ui/Breadcrumb";

type Props = { params: Promise<{ slug: string }> };

const find = async (params: Props["params"]) => {
    const { slug } = await params;
    return data.posts.find((p) => p.slug === slug);
};

export const generateStaticParams = () => data.posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const post = await find(params);
    return post ? { title: `${post.title} | Acube AI`, description: post.summary } : {};
}

export default async function Article({ params }: Props) {
    const post = await find(params);
    if (!post) notFound();

    return (
        <article>
            <Breadcrumb items={[{ label: "Blog", href: "/blog" }]} className="m-8" />
            <header className="border-b border-border bg-surface-secondary py-12">
                <div className="mx-auto max-w-7xl px-5">
                    <Link href="/insights/blog" className="text-sm font-bold text-accent">← Back to insights</Link>
                    <p className="mt-8 text-xs font-bold tracking-widest text-accent">{post.category}</p>
                    <h1 className="mt-3 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{post.title}</h1>
                    <p className="mt-5 text-sm text-muted">{post.readTime} read · {post.date} · {post.author}</p>
                </div>
            </header>

            <ArticlePages key={post.slug} title={post.title} blocks={[{ type: "lead", text: post.summary }, ...post.body]} />
        </article>
    );
}