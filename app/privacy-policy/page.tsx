import type { Metadata } from "next";
import PolicyPager from "./PolicyPager";
import Link from "next/link";
import { Ban, Cookie, UserCheck, Mail, ChevronRight } from "lucide-react";
import Breadcrumb from "../../src/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Acube AI handles information submitted through our website, business enquiry forms and recruitment applications.",
};

const toc = [
  ["scope", "Scope"], ["collect", "Information collected"], ["use", "How we use it"], ["sharing", "Sharing"],
  ["retention", "Retention"], ["security", "Security"], ["rights", "Your choices"], ["children", "Children’s information"], ["changes", "Policy changes"], ["contact", "Contact"],
];

function Section({ id, number, title, children }: { id: string; number: number; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-label={title} className="grid gap-3 px-6 py-9 sm:grid-cols-[56px_1fr] sm:px-10 sm:py-11">
      <span aria-hidden className="text-sm font-bold tabular-nums text-accent sm:pt-1">{String(number).padStart(2, "0")}</span>
      <div>
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h2>
        <div className="mt-4 space-y-4 text-[15px] leading-8 text-muted">{children}</div>
      </div>
    </section>
  );
}

const sub = "pt-2 font-bold text-foreground";

// Short summary of points stated in the policy below
const highlights = [
  { icon: Ban, title: "No sale of data", text: "We do not sell submitted personal information." },
  { icon: Cookie, title: "No tracking cookies", text: "No advertising or analytics cookies on the current website." },
  { icon: UserCheck, title: "Your choices", text: "Ask us to correct or delete information, subject to applicable law." },
];

export default function PrivacyPolicy() {
  return (
    <>

      {/* <Breadcrumb
        className="m-8"
        items={[
          { label: "Privacy Policy" },
        ]}
      /> */}
      {/* Dark corporate banner in both themes */}
      {/* <header className="relative isolate overflow-hidden bg-[#0f0e0b] p-10 text-white ">
        <div className="hero-grid pointer-events-none absolute inset-0 -z-10" />
        <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-gold/20 blur-[110px]" />
        <div className="container-main">
          <p className="flex items-center gap-3 text-sm font-bold text-[#f5cf45]">
            <span className="h-px w-10 bg-gold" /> YOUR INFORMATION
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">Privacy Policy</h1>
          <p className="mt-5 max-w-2xl leading-8 text-white/70">This policy explains how Acube AI handles information submitted through our website, business enquiry forms and recruitment applications.</p>
          <p className="mt-7 text-sm text-white/60">Effective <time dateTime="2026-08-06" className="font-bold text-white">6 August 2026</time></p>
        </div>
      </header> */}

      {/* <div className="container-main relative grid gap-4 md:grid-cols-3 mt-10">
        {highlights.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-border border-t-[3px] border-t-gold bg-surface p-6 shadow-xl shadow-black/5">
            <Icon aria-hidden size={22} className="text-accent" />
            <p className="mt-4 font-bold">{title}</p>
            <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
          </div>
        ))}
      </div> */}

      <div className="container-main grid items-start gap-10 py-16 lg:grid-cols-[250px_1fr]">
        <PolicyPager
          items={toc}
          intro={
            <div className="space-y-4 bg-surface-secondary px-6 py-9 text-[15px] leading-8 sm:px-10">
              <p>Acube AI is a business brand operated by Web Beta Pvt Ltd, an Indian company registered in 2017. In this policy, “Acube AI”, “we”, “us” and “our” refer to Web Beta Pvt Ltd.</p>
              <p>Please submit only information that is accurate, relevant and that you are authorised to provide. Do not include sensitive personal information in free-text fields or CVs unless it is necessary for your enquiry or application.</p>
            </div>
          }
        >
          <Section id="scope" number={1} title="Scope">
            <p>This policy applies to personal data collected through this website, including consultation requests, contact enquiries, product-detail requests and career applications. It does not govern third-party websites or services linked from our pages.</p>
          </Section>

          <Section id="collect" number={2} title="Information we collect">
            <h3 className={sub}>Business enquiries</h3>
            <p>We may collect your name, telephone number, email address, company name, city, service requirement, message, consent status and the page or form from which you contacted us.</p>
            <h3 className={sub}>Career applications</h3>
            <p>We may collect your name, telephone number, email address, city, role applied for, experience, current company, LinkedIn profile, application note, CV or résumé, consent status, consent time and the applicable privacy-policy version.</p>
            <h3 className={sub}>Cookies and technical information</h3>
            <p>Our server may process standard request information required to operate and secure the website. A strictly necessary, HttpOnly session cookie named acube_admin is used only when an authorised administrator signs in. When you respond to our first-visit cookie notice, the website stores that preference in your browser’s local storage so the notice is not repeatedly displayed. The current website does not operate an email newsletter or use advertising or analytics cookies.</p>
          </Section>

          <Section id="use" number={3} title="How and why we use information">
            <ul className="list-disc space-y-2 pl-5 marker:text-gold">
              <li>Respond to enquiries and arrange consultations.</li>
              <li>Understand business requirements and prepare relevant service communications.</li>
              <li>Review applications, contact candidates and manage current or reasonably relevant future opportunities.</li>
              <li>Maintain records, prevent misuse, secure the website and administer submitted information.</li>
              <li>Meet legal obligations and establish, exercise or defend legal claims where necessary.</li>
            </ul>
            <p>We process information for lawful purposes based on your request or consent, our legitimate business needs, and applicable legal obligations, as appropriate.</p>
          </Section>

          <Section id="sharing" number={4} title="When information may be shared">
            <p>Access is limited to authorised personnel who need the information for business development, delivery, recruitment, administration or security. We may share information with carefully selected hosting, infrastructure, communication, recruitment or professional-service providers acting for us, or when disclosure is required by law. We do not sell submitted personal information.</p>
            <p>This site loads some resources from third-party content delivery networks and providers, including Google Fonts and Bootstrap infrastructure. Those providers may receive technical request data such as an IP address under their own policies.</p>
          </Section>

          <Section id="retention" number={5} title="Storage and retention">
            <p>Website form records are stored in a SQLite database controlled by us. Uploaded CVs are stored separately in the website’s protected application storage. We retain information only for as long as reasonably necessary for the purpose collected, ongoing business or recruitment consideration, recordkeeping, security and legal requirements. Retention periods may differ by record type and circumstances.</p>
          </Section>

          <Section id="security" number={6} title="Security">
            <p>We use reasonable administrative and technical measures intended to protect submitted information, including restricted administrator access and controlled file handling. No internet transmission or storage method is completely secure, so we cannot guarantee absolute security.</p>
          </Section>

          <Section id="rights" number={7} title="Your choices and rights">
            <p>Subject to applicable law, you may ask us to confirm or correct your information, withdraw consent where processing depends on consent, or request deletion or other appropriate action. We may need to verify your identity and may retain information where law or legitimate recordkeeping requires it.</p>
            <p>To withdraw a career application or request deletion of a CV, email us with the address used in your application and the role applied for.</p>
          </Section>

          <Section id="children" number={8} title="Children’s information">
            <p>This business website and its recruitment forms are not directed to children. If you believe a child has submitted personal data without appropriate authorisation, contact us so we can review and take suitable action.</p>
          </Section>

          <Section id="changes" number={9} title="Changes to this policy">
            <p>We may update this policy when our services, website practices or legal requirements change. The effective date at the top identifies the latest published version.</p>
          </Section>

          <Section id="contact" number={10} title="Contact and grievances">
            <p>For a privacy question, request or grievance, contact Web Beta Pvt Ltd / Acube AI:</p>
            <p className="flex flex-col items-start gap-1 font-semibold text-accent">
              <Link href="mailto:info@acubeai.com">info@acubeai.com</Link>
              <Link href="tel:+919860444150">+91 98604 44150</Link>
              <Link href="tel:+917030777615">+91 70307 77615</Link>
            </p>
            <div className="grid gap-4 xl:grid-cols-2">
              <address className="rounded-xl border border-border p-5 not-italic"><b className="block text-foreground">Nagpur Office</b>Plot No. 22, 4th Floor, Engineering House, Khamla-Pratap Nagar Rd, Pratap Nagar, Nagpur-440025</address>
              <address className="rounded-xl border border-border p-5 not-italic"><b className="block text-foreground">Mumbai Office</b>B205, Raylon Arcade, 2nd Floor, Ramkrishna Mandir Road, Kondivita, Andheri East, Mumbai-400059</address>
            </div>
          </Section>
        </PolicyPager>
      </div>

      <div className="container-main pb-24 print:hidden">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0f0e0b] p-8 text-white md:flex-row md:items-center sm:p-10">
          <div>
            <p className="text-2xl font-bold">Have a privacy question?</p>
            <p className="mt-2 text-white/70">Contact us about a request or grievance.</p>
          </div>
          <Link href="mailto:info@acubeai.com" className="btn-gold flex items-center gap-2 rounded-full px-6 py-4">
            <Mail size={18} /> info@acubeai.com
          </Link>
        </div>
      </div>
    </>
  );
}