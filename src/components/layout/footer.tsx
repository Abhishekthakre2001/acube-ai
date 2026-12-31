import Link from "next/link";
import Image from "next/image";
import { Jost } from "next/font/google";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const jost = Jost({ subsets: ["latin"], weight: ["300", "500", "700"] });

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";

type Item = [label: string, href: string];

const columns: { title: string; links: Item[] }[] = [
  {
    title: "Company",
    links: [
      ["About Acube AI", "/about"], ["Life at Acube AI", "/about/life-at-acube-ai"], ["Careers", "/about/Career"],
      ["Talent Augmentation", "/staffing"], ["Contact", "/contact"],
    ],
  },
  {
    title: "Services",
    links: [
      ["Analytics", "/solution-analytics"], ["Artificial Intelligence", "/solution-ai"],
      ["Automation", "/services#automation"], ["Product Engineering", "/services#product-engineering"],
      ["Cloud & Security", "/services#cloud-security"],
    ],
  },
  {
    title: "Industries",
    links: [
      ["Manufacturing", "/industries/manufacturing"], ["Government", "/industries/government"],
      ["Healthcare", "/industries/healthcare"], ["Retail", "/industries/retail"],
      ["Education", "/industries/education"], ["Fintech", "/industries/fintech"],
    ],
  },
  {
    title: "Insights",
    links: [
      ["Products", "/products"], ["Blogs", "/insights/blog"], ["Case Study", "/insights/case-studies"],
      // ["Events", "/events"], ["Company Profile", "/contact"],
    ],
  },
];

const contacts = [
  { label: "+91 98604 44150", href: "tel:+919860444150", icon: Phone },
  { label: "+91 70307 77615", href: "tel:+917030777615", icon: Phone },
  { label: "info@acubeai.com", href: "mailto:info@acubeai.com", icon: Mail },
];

const map = "https://www.google.com/maps/search/?api=1&query=";
const offices = [
  {
    city: "Nagpur Office",
    address: "Plot No. 22, 4th Floor, Engineering House, Khamla-Pratap Nagar Rd, Pratap Nagar, Nagpur-440025",
    href: `${map}Plot+No.+22,+Engineering+House,+Khamla-Pratap+Nagar+Rd,+Pratap+Nagar,+Nagpur+440025`,
  },
  {
    city: "Mumbai Office",
    address: "B205, Raylon Arcade, 2nd Floor, Ramkrishna Mandir Road, Kondivita, Andheri East, Mumbai-400059",
    href: `${map}B205,+Raylon+Arcade,+Ramkrishna+Mandir+Road,+Kondivita,+Andheri+East,+Mumbai+400059`,
  },
];

const COPYRIGHT_YEAR = 2026;

export default function Footer() {
  return (
    // "dark" keeps the footer warm black in both themes
    <footer className="dark relative mt-20 bg-background text-foreground">
      <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="container-main">
        {/* Call to action */}
        <div className="btn-gold relative mt-10 flex flex-col items-start gap-6 overflow-hidden rounded-3xl p-7 md:mt-14 md:flex-row md:items-center md:justify-between md:p-10">
          <svg aria-hidden viewBox="0 0 300 160" className="pointer-events-none absolute right-0 top-0 h-full opacity-20 md:right-48">
            <path d="M20 160L80 90L40 10M80 90L170 110L140 20L40 10M170 110L260 50L140 20L300 0M260 50L290 160L170 110" fill="none" stroke="currentColor" />
            <path d="M80 90h0M40 10h0M170 110h0M140 20h0M260 50h0" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
          </svg>
          <div className="relative">
            <h2 className={`${jost.className} text-2xl font-bold md:text-4xl`}>Have a project in mind?</h2>
            <p className="mt-2 text-sm font-normal md:text-base">Tell us what you want to build, understand or automate.</p>
          </div>
          <Link href="/contact" className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-on-gold px-7 py-3.5 text-sm text-gold-light transition hover:-translate-y-0.5 focus-visible:outline-on-gold">
            Let’s Talk <ArrowUpRight size={17} aria-hidden />
          </Link>
        </div>

        {/* Brand and contact */}
        <div className="flex flex-col gap-8 border-b border-border py-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link
              href="/"
              aria-label="Acube AI home"
              className="inline-flex items-center"
            >
              <Image
                src="/logo-black.png"
                alt="Acube AI"
                width={260}
                height={120}
                priority
                className="h-20 w-auto object-contain drop-shadow-[0_4px_12px_rgba(233,189,58,0.4)] dark:hidden"
              />
              <Image
                src="/logo-light.png"
                alt="Acube AI"
                width={260}
                height={120}
                priority
                className="hidden h-20 w-auto object-contain drop-shadow-[0_4px_12px_rgba(233,189,58,0.4)] dark:block"
              />
            </Link>

            <Link
              href="https://in.linkedin.com/company/acube-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 flex min-h-11 w-fit items-center gap-3 text-sm text-muted hover:text-accent"
            >
              <span
                aria-hidden
                className={`flex h-10 w-9 items-center justify-center bg-surface-secondary font-bold text-accent group-hover:bg-gold group-hover:text-on-gold ${HEX}`}
              >
                in
              </span>
              Follow us on LinkedIn
            </Link>
          </div>

          <ul className="grid gap-3 sm:grid-cols-3">
            {contacts.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <Link href={href} className="group flex min-h-14 items-center gap-3 rounded-full border border-border bg-surface py-2 pl-3 pr-6 text-sm transition-colors hover:border-gold">
                  <span className={`flex h-10 w-9 shrink-0 items-center justify-center bg-surface-secondary text-accent group-hover:bg-gold group-hover:text-on-gold ${HEX}`}>
                    <Icon size={16} aria-hidden />
                  </span>
                  <span className="whitespace-nowrap">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-4">
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h3 className={`${jost.className} text-lg font-medium`}>{title}</h3>
              <span aria-hidden className="mb-3 mt-2 block h-0.5 w-7 rounded-full bg-gold" />
              <ul>
                {links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="inline-flex min-h-10 items-center text-sm text-muted transition hover:translate-x-1 hover:text-accent">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Offices */}
        <div className="grid gap-4 pb-12 md:grid-cols-2">
          {offices.map(({ city, address, href }) => (
            <Link
              key={city}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex gap-4 rounded-3xl border border-border bg-surface p-5 transition hover:border-gold hover:shadow-lg hover:shadow-gold/10 md:p-6"
            >
              <span className={`btn-gold flex h-12 w-11 shrink-0 items-center justify-center ${HEX}`}>
                <MapPin size={19} aria-hidden />
              </span>
              <span className="flex-1">
                <span className={`${jost.className} block text-lg font-medium`}>{city}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{address}</span>
              </span>
              <ArrowUpRight size={18} aria-hidden className="shrink-0 text-muted group-hover:text-accent" />
            </Link>
          ))}
        </div>

        {/* Legal */}
        <div className="flex flex-col items-center gap-3 border-t border-border py-6 text-xs text-muted md:flex-row md:justify-between">
          <p>© {COPYRIGHT_YEAR} Acube AI. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6">
            <Link href="/privacy-policy" className="inline-flex min-h-11 items-center hover:text-accent">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="inline-flex min-h-11 items-center hover:text-accent">Terms & Conditions</Link>
            <Link href="#top" className="inline-flex min-h-11 items-center gap-2 hover:text-accent">
              Back to top <ArrowUp size={14} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}