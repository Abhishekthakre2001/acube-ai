import type { Metadata } from "next";
import { Check } from "lucide-react";
import Breadcrumb from "@/src/components/ui/Breadcrumb";
import EnquiryForm from "@/src/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Talent Augmentation & Staffing | Acube AI",
  description:
    "Scale your engineering, data, AI, and cloud teams with vetted technology talent from Acube AI.",
};

const capabilities = [
  "Dedicated AI, Data Engineering, and Analytics specialists",
  "Full-Stack, Cloud, DevOps, and Cybersecurity engineers",
  "Flexible engagement: contract, contract-to-hire, and dedicated pods",
  "Rapid onboarding aligned with your delivery timelines",
];

export default function StaffingPage() {
  return (
    <div className="pb-20">
      <section className="flex min-h-[calc(100svh-85px)] items-center bg-surface-secondary py-6">
        <div className="container-main w-full">
          {/* <Breadcrumb items={[{ label: "Talent Augmentation", href: "/staffing" }]} className="mb-4" /> */}
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase text-accent">Talent Augmentation</p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Scale your technology teams <span className="gradient-text">with vetted specialists</span>
              </h1>
              <p className="mt-4 leading-7 text-muted">
                Acube AI provides experienced AI, Data, Cloud, Automation, and Product Engineering professionals who integrate seamlessly into your workflows.
              </p>
              <ul className="mt-6 space-y-3">
                {capabilities.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <EnquiryForm service="Talent Augmentation" />
          </div>
        </div>
      </section>
    </div>
  );
}
