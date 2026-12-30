import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/src/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Terms & Conditions | Acube AI",
  description:
    "These terms govern your use of the Acube AI website and its business enquiry and recruitment features.",
};

const toc = [
  { id: "acceptance", label: "Acceptance" },
  { id: "content", label: "Website content" },
  { id: "use", label: "Acceptable use" },
  { id: "enquiries", label: "Enquiries" },
  { id: "careers", label: "Careers" },
  { id: "ip", label: "Intellectual property" },
  { id: "liability", label: "Liability" },
  { id: "law", label: "Governing law" },
];

export default function TermsAndConditionsPage() {
  return (
    <article className="pb-20">
      {/* <Breadcrumb
        items={[{ label: "Terms & Conditions", href: "/terms-and-conditions" }]}
        className="m-8"
      /> */}

      <header className="border-b border-border bg-surface-secondary py-14">
        <div className="container-main">
          <p className="text-sm font-bold uppercase tracking-wider text-accent">
            Website Use
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 max-w-2xl leading-8 text-muted">
            These terms govern your use of the Acube AI website and its business
            enquiry and recruitment features.
          </p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">
            Effective 6 August 2026
          </p>

          <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
            {toc.map((item) => (
              <Link
                key={item.id}
                href={`#${item.id}`}
                className="rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold transition hover:border-gold hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <div className="container-main mt-12 max-w-4xl space-y-10 leading-8 text-muted">
        <p>
          This website is operated by Web Beta Pvt Ltd under the Acube AI
          brand. Web Beta Pvt Ltd is an Indian company registered in 2017.
          &ldquo;You&rdquo; means any visitor, enquirer or applicant using this
          website.
        </p>

        <section id="acceptance" className="scroll-mt-24 space-y-3">
          <h2 className="text-2xl font-bold text-foreground">
            1. Acceptance of these terms
          </h2>
          <p>
            By accessing or using the website, you agree to these Terms &amp;
            Conditions and our{" "}
            <Link href="/privacy-policy" className="font-semibold text-accent underline">
              Privacy Policy
            </Link>
            . If you do not agree, please do not use the website or submit
            information through it.
          </p>
        </section>

        <section id="content" className="scroll-mt-24 space-y-3">
          <h2 className="text-2xl font-bold text-foreground">
            2. Website information
          </h2>
          <p>
            The website provides general information about our technology
            services, staffing capabilities, industries, products, insights and
            opportunities. Content is provided for general business information
            and may be updated without notice. It is not professional,
            technical, legal or investment advice.
          </p>
          <p>
            A website enquiry, consultation request, proposal discussion or
            other communication does not create a client, partnership,
            employment, agency or other contractual relationship. Services are
            provided only under a separate written agreement accepted by the
            relevant parties.
          </p>
        </section>

        <section id="use" className="scroll-mt-24 space-y-3">
          <h2 className="text-2xl font-bold text-foreground">
            3. Acceptable use
          </h2>
          <p>You must not use the website to:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              Break applicable law, infringe rights or submit unlawful,
              misleading or harmful material.
            </li>
            <li>
              Attempt unauthorised access to the website, administrator area,
              database, files or connected systems.
            </li>
            <li>
              Introduce malware, interfere with operation, scrape at disruptive
              scale or bypass security controls.
            </li>
            <li>
              Misrepresent your identity, authority, qualifications or
              relationship with another person or organisation.
            </li>
          </ul>
        </section>

        <section id="enquiries" className="scroll-mt-24 space-y-3">
          <h2 className="text-2xl font-bold text-foreground">
            4. Business enquiries
          </h2>
          <p>
            You confirm that information submitted through contact or
            consultation forms is accurate and that you are authorised to
            provide it. You permit us to contact you about the request using the
            contact details supplied. Commercial scope, timing, pricing,
            deliverables and warranties apply only when set out in a separate
            written agreement.
          </p>
        </section>

        <section id="careers" className="scroll-mt-24 space-y-3">
          <h2 className="text-2xl font-bold text-foreground">
            5. Recruitment and staffing
          </h2>
          <p>
            Job listings may be changed, paused or withdrawn. An application or
            communication does not guarantee an interview, placement or
            employment. You confirm that application details and uploaded
            documents are accurate, do not violate third-party rights, and may
            be reviewed and used for recruitment as described in our Privacy
            Policy. Recruitment decisions remain subject to assessment,
            verification and applicable agreements.
          </p>
        </section>

        <section id="ip" className="scroll-mt-24 space-y-3">
          <h2 className="text-2xl font-bold text-foreground">
            6. Intellectual property
          </h2>
          <p>
            Unless otherwise stated, website text, visual design, graphics,
            code, brand elements and original materials are owned by or licensed
            to Web Beta Pvt Ltd and are protected by applicable
            intellectual-property law. You may view and print limited extracts
            for legitimate personal or internal business evaluation, but may not
            reproduce, distribute, modify, sell or publicly exploit them without
            written permission.
          </p>
          <p>
            Names and logos of Microsoft Azure, Power BI, Microsoft Fabric,
            OpenAI, Oracle and other third-party technologies belong to their
            respective owners. Their appearance describes technology familiarity
            or ecosystem context and does not by itself imply endorsement,
            sponsorship or partnership.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-foreground">
            7. Third-party links and services
          </h2>
          <p>
            Links or embedded resources from third parties are provided for
            convenience. We do not control their availability, security, content
            or privacy practices and are not responsible for them. Your use of a
            third-party service is governed by that provider&rsquo;s terms.
          </p>
        </section>

        <section id="liability" className="scroll-mt-24 space-y-3">
          <h2 className="text-2xl font-bold text-foreground">
            8. Disclaimers and limitation of liability
          </h2>
          <p>
            To the extent permitted by applicable law, the website is provided
            on an &ldquo;as available&rdquo; basis without a guarantee that
            content will always be complete, current, uninterrupted or
            error-free. We are not liable for indirect, incidental, special or
            consequential loss arising solely from website access or inability
            to access it. Nothing in these terms excludes liability that cannot
            lawfully be excluded.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-foreground">9. Privacy</h2>
          <p>
            Our{" "}
            <Link href="/privacy-policy" className="font-semibold text-accent underline">
              Privacy Policy
            </Link>{" "}
            explains how information submitted through this website is
            collected, used, stored and protected.
          </p>
        </section>

        <section id="law" className="scroll-mt-24 space-y-3">
          <h2 className="text-2xl font-bold text-foreground">
            10. Governing law and jurisdiction
          </h2>
          <p>
            These terms are governed by the laws of India. Subject to applicable
            law and any mandatory dispute forum, courts with jurisdiction in
            Nagpur, Maharashtra will have jurisdiction over disputes concerning
            this website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-foreground">
            11. Changes and severability
          </h2>
          <p>
            We may update these terms by publishing a revised version and
            effective date. If any provision is found unenforceable, the
            remaining provisions continue to apply to the fullest extent
            permitted by law.
          </p>
        </section>

        <section className="space-y-3 rounded-3xl border border-border bg-surface p-7">
          <h2 className="text-2xl font-bold text-foreground">12. Contact</h2>
          <p>
            Questions about these terms may be sent to Web Beta Pvt Ltd / Acube
            AI:
          </p>
          <p>
            <Link href="mailto:info@acubeai.com" className="font-semibold text-accent underline">
              info@acubeai.com
            </Link>{" "}
            · +91 98604 44150 · +91 70307 77615
          </p>
          <p>
            <strong>Nagpur Office:</strong> Plot No. 22, 4th Floor, Engineering
            House, Khamla-Pratap Nagar Rd, Pratap Nagar, Nagpur-440025
          </p>
          <p>
            <strong>Mumbai Office:</strong> B205, Raylon Arcade, 2nd Floor,
            Ramkrishna Mandir Road, Kondivita, Andheri East, Mumbai-400059
          </p>
        </section>
      </div>
    </article>
  );
}
