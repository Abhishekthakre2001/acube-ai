import { Boxes, BrainCircuit, ChartNoAxesCombined, ShieldCheck, Workflow } from "lucide-react";

export const serviceGroups = [
  { label: "Analytics", href: "/services#analytics", icon: ChartNoAxesCombined,
    items: ["Business Intelligence", "Data Engineering", "Advanced Analytics", "Predictive Analytics", "Cloud Data Platforms"] },
  { label: "Artificial Intelligence", href: "/services#artificial-intelligence", icon: BrainCircuit,
    items: ["Generative AI", "Agentic AI", "AI Assistants", "Enterprise RAG", "Computer Vision"] },
  { label: "Automation", href: "/services#automation", icon: Workflow,
    items: ["Process Automation", "Intelligent Automation", "Workflow Automation", "Power Platform", "Enterprise Integration"] },
  { label: "Product Engineering", href: "/services#product-engineering", icon: Boxes,
    items: ["Web Applications", "Mobile Applications", "Enterprise Applications", "AI Products", "Application Modernization"] },
  { label: "Cloud & Security", href: "/services#cloud-security", icon: ShieldCheck,
    items: ["Cloud Modernization", "Cloud Infrastructure", "Cybersecurity & VAPT", "Data Privacy & DPDP", "Cloud Security & Compliance"] },
];

const summaries: Record<string, string> = {
  "Business Intelligence": "Role-based dashboards and governed performance reporting.",
  "Data Engineering": "Reliable pipelines, models and enterprise data foundations.",
  "Advanced Analytics": "Deeper diagnostic and prescriptive analysis for complex decisions.",
  "Predictive Analytics": "Forecasting and risk signals built from operational data.",
  "Cloud Data Platforms": "Scalable lakehouse, warehouse and cloud analytics platforms.",
  "Generative AI": "Content, knowledge and productivity solutions built on large language models.",
  "Agentic AI": "AI agents that plan and carry out multi-step work with human oversight.",
  "AI Assistants": "Conversational assistants for employees and customers.",
  "Enterprise RAG": "Answers grounded in your documents and enterprise knowledge.",
  "Computer Vision": "Image and video analysis for inspection, monitoring and document capture.",
  "Process Automation": "Automation of repetitive, rule-based business tasks.",
  "Intelligent Automation": "Automation combined with AI for document and decision-heavy processes.",
  "Workflow Automation": "Connected approvals, notifications and task routing.",
  "Power Platform": "Low-code apps, flows and reports on Microsoft Power Platform.",
  "Enterprise Integration": "Reliable connections between applications, APIs and data.",
  "Web Applications": "Secure, responsive web applications built around your users.",
  "Mobile Applications": "Mobile apps for customers, field teams and employees.",
  "Enterprise Applications": "Business systems designed for your operating processes.",
  "AI Products": "Products with AI built into their core, from concept to launch.",
  "Application Modernization": "Upgrading legacy applications for performance and maintainability.",
  "Cloud Modernization": "Planned migration and re-architecture for the cloud.",
  "Cloud Infrastructure": "Cloud environments that are automated, observable and resilient.",
  "Cybersecurity & VAPT": "Vulnerability assessment, penetration testing and remediation guidance.",
  "Data Privacy & DPDP": "Privacy practices and controls aligned with India's DPDP Act.",
  "Cloud Security & Compliance": "Access, configuration and compliance controls for cloud workloads.",
};

export const slugify = (name: string) =>
  name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const services = serviceGroups.flatMap((group) =>
  group.items.map((name) => ({ name, slug: slugify(name), category: group.label, summary: summaries[name] }))
);