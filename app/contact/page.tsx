import { Suspense } from "react";
import type { Metadata } from "next";
import { Sora } from "next/font/google";
import EnquiryForm from "@/src/components/EnquiryForm";
import Breadcrumb from "@/src/components/ui/Breadcrumb";

const sora = Sora({ subsets: ["latin"], weight: ["200", "500"] });

export const metadata: Metadata = {
    title: "Schedule a consultation | Acube AI",
    description: "Tell Acube AI about your problem and request a consultation.",
};

const prompts = [
    { title: "The problem", text: "What is slow, costly or going wrong today?" },
    { title: "Your current setup", text: "Which tools, data or systems are involved?" },
    { title: "The result you want", text: "What should be different once it is solved?" },
];

async function ContactFormWithParams({
    searchParams,
}: {
    searchParams: Promise<{ service?: string }>;
}) {
    const { service } = await searchParams;
    const selected = typeof service === "string" ? service.slice(0, 80) : "General consultation";
    return <EnquiryForm service={selected} />;
}

export default function ContactPage({
    searchParams,
}: {
    searchParams: Promise<{ service?: string }>;
}) {
    return (
        <>
            {/* <Breadcrumb
                className="m-8"
                items={[
                    { label: "Contact" }
                ]}
            /> */}
            <section className="relative isolate overflow-hidden px-5 py-12 lg:py-20">

                <div aria-hidden className="pointer-events-none absolute left-1/4 top-0 -z-10 h-[420px] w-[700px] max-w-full -translate-x-1/2 rounded-full bg-gold/20 blur-[140px]" />

                <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
                    <div className="lg:sticky lg:top-28">
                        <h1 className={`${sora.className} text-[clamp(2.25rem,5vw,3.75rem)] font-extralight leading-[1.15] tracking-tight`}>
                            Schedule a consultation
                        </h1>
                        <p className="mt-5 max-w-md text-lg leading-8 text-muted">
                            Bring us the problem. Share a few details so our team can prepare for the conversation.
                        </p>

                        <h2 className="mt-10 text-lg font-bold">What to include in your requirement</h2>
                        <ul className="mt-4 max-w-md divide-y divide-border border-y border-border">
                            {prompts.map((p) => (
                                <li key={p.title} className="flex gap-4 py-4">
                                    <span aria-hidden className="mt-1.5 h-3.5 w-3 shrink-0 bg-gold [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]" />
                                    <div>
                                        <h3 className="font-semibold">{p.title}</h3>
                                        <p className="text-sm leading-6 text-muted">{p.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <Suspense fallback={<EnquiryForm service="General consultation" />}>
                        <ContactFormWithParams searchParams={searchParams} />
                    </Suspense>
                </div>
            </section>
        </>

    );
}