import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceView from "../../../src/components/ServiceView";
import { services } from "../../../src/lib/services";

type Props = { params: Promise<{ slug: string }> };

const find = async (params: Props["params"]) => {
    const { slug } = await params;
    return services.find((s) => s.slug === slug);
};

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const service = await find(params);
    return service ? { title: `${service.name} | Acube AI`, description: service.summary } : {};
}

export default async function ServicePage({ params }: Props) {
    const service = await find(params);
    if (!service) notFound();
    return <ServiceView slug={service.slug} />;
}