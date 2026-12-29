"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Breadcrumb from "./ui/Breadcrumb";
import EnquiryForm from "./EnquiryForm";
import { serviceGroups, services } from "../lib/services";

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";
const eyebrow = "flex items-center gap-3 text-sm font-bold uppercase text-accent";
const h2 = "mt-3 max-w-3xl text-balance text-2xl font-bold leading-tight tracking-tight sm:text-4xl";
const reveal = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -10% 0px" },
  transition: { duration: 0.6 },
};
const adoption = [
  "Clear success measures",
  "Security and governance by design",
  "Integration with the current technology landscape",
  "Scalable support after launch",
];

const serviceImages: Record<string, string> = {
  // Analytics
  "Business Intelligence": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
  "Data Engineering": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
  "Advanced Analytics": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
  "Predictive Analytics": "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1000&q=80",
  "Cloud Data Platforms": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80",

  // Artificial Intelligence
  "Generative AI": "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80",
  "Agentic AI": "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1000&q=80",
  "AI Assistants": "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=1000&q=80",
  "Enterprise RAG": "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1000&q=80",
  "Computer Vision": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80",

  // Automation
  "Process Automation": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
  "Intelligent Automation": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=80",
  "Workflow Automation": "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80",
  "Power Platform": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=80",
  "Enterprise Integration": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80",

  // Product Engineering
  "Web Applications": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80",
  "Mobile Applications": "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80",
  "Enterprise Applications": "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1000&q=80",
  "AI Products": "https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&w=1000&q=80",
  "Application Modernization": "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1000&q=80",

  // Cloud & Security
  "Cloud Modernization": "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1000&q=80",
  "Cloud Infrastructure": "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=1000&q=80",
  "Cybersecurity & VAPT": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80",
  "Data Privacy & DPDP": "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80",
  "Cloud Security & Compliance": "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=1000&q=80",
};

export default function ServiceView({ slug }: { slug: string }) {
  const service = services.find((s) => s.slug === slug) || services[0];
  const { name, category, summary } = service;
  const Icon = serviceGroups.find((g) => g.label === category)!.icon;
  const imageSrc =
    serviceImages[name] ||
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80";
  const inSentence =
    name === "Power Platform"
      ? name
      : name
          .split(" ")
          .map((w) => (/[A-Z]{2}/.test(w) ? w : w.toLowerCase()))
          .join(" ");

  const blocks = [
    {
      title: "What we deliver",
      items: [
        `${name} strategy and opportunity assessment`,
        "Enterprise architecture and experience design",
        "Secure data, API and system integration",
        "Production engineering, testing and deployment",
        "Governance, monitoring and continuous improvement",
      ],
    },
    {
      title: "Built for enterprise adoption",
      items: adoption,
    },
    {
      title: "Key business outcomes",
      items: [
        `Faster time-to-value for ${inSentence} initiatives`,
        "Reduced manual effort and operational bottlenecks",
        "Reliable, auditable workflows across teams",
        "Measurable ROI aligned with business KPIs",
      ],
    },
    {
      title: "Our delivery approach",
      items: [
        "Discovery workshop to align on scope and KPIs",
        "Rapid proof-of-value prototype with real data",
        "Iterative production build with security reviews",
        "Handover, team enablement and ongoing optimization",
      ],
    },
  ];

  return (
    <>
      <section className="flex min-h-[calc(100svh-85px)] items-center bg-surface-secondary py-6">
        <div className="container-main w-full">
          <Breadcrumb
            className="mb-4"
            items={[{ label: "Services", href: "/services" }, { label: name }]}
          />
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <motion.div {...reveal}>
              <span
                className={`btn-gold flex h-[68px] w-[60px] items-center justify-center ${HEX}`}
              >
                <Icon size={26} aria-hidden />
              </span>
              <p className={`${eyebrow} mt-5`}>
                <span className="h-px w-10 bg-gold" /> {category}
              </p>
              <h1 className={h2}>
                {name}{" "}
                <span className="gradient-text">
                  engineered for measurable enterprise value
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
                {summary}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
                We partner with your engineering and business teams from initial
                architecture through production rollout, ensuring security,
                scalability, and long-term maintainability.
              </p>
            </motion.div>
            <EnquiryForm key={slug} service={name} />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <motion.div {...reveal}>
              <p className={eyebrow}>
                <span className="h-px w-10 bg-gold" /> Acube AI · Enterprise
                transformation
              </p>
              <h2 className={h2}>
                From focused use case to{" "}
                <span className="gradient-text">
                  reliable production capability
                </span>
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-muted">
                Acube AI combines business context, product thinking and
                hands-on engineering to deliver {inSentence} capabilities that
                integrate with existing teams, data and operating processes.
              </p>
            </motion.div>

            <motion.div
              {...reveal}
              className="relative overflow-hidden rounded-3xl border border-gold/20 bg-surface p-2 shadow-xl"
            >
              <img
                src={imageSrc}
                alt={`${name} at Acube AI`}
                className="h-[260px] w-full rounded-2xl object-cover sm:h-[320px]"
              />
            </motion.div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {blocks.map((b, i) => (
              <motion.div
                key={b.title}
                {...reveal}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="rounded-3xl border border-border border-t-[3px] border-t-gold bg-surface p-7 sm:p-9"
              >
                <h3 className="text-2xl font-bold">{b.title}</h3>
                <ul className="mt-5 space-y-4">
                  {b.items.map((item) => (
                    <li key={item} className="flex gap-3 leading-7 text-muted">
                      <Check
                        size={18}
                        className="mt-1 shrink-0 text-accent"
                        aria-hidden
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
