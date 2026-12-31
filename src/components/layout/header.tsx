
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Jost } from "next/font/google";

import { serviceGroups, slugify } from "../../lib/services";

import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  House,
  Users,
  Layers,
  Package,
  Factory,
  Briefcase,
  PlaneTakeoff,
  BookOpen,
  FileText,
  Building2,
  HeartPulse,
  ShoppingBag,
  GraduationCap,
  Landmark,
} from "lucide-react";

import ThemeToggle from "../ui/theme-toggle";

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "500", "700"],
});

// ABOUT US
const aboutLinks = [
  {
    label: "About ACUBE AI",
    href: "/about/about-acubeai",
    text: "Discover our vision, mission and story",
    icon: Users,
  },
  {
    label: "Life at ACUBE AI",
    href: "/about/life-at-acube-ai",
    text: "Explore our culture and people",
    icon: House,
  },
  {
    label: "Careers",
    href: "/about/Career",
    text: "Build the future with us",
    icon: Briefcase,
  },
  {
    label: "Our Journey",
    href: "/about/journey",
    text: "Discover the story behind Acube AI",
    icon: PlaneTakeoff,
  },
];

// INDUSTRIES
const industryLinks = [
  {
    label: "Manufacturing",
    href: "/industries/manufacturing",
    text: "Smart manufacturing solutions",
    icon: Factory,
  },
  {
    label: "Government",
    href: "/industries/government",
    text: "Digital transformation for government",
    icon: Landmark,
  },
  {
    label: "Healthcare",
    href: "/industries/healthcare",
    text: "Intelligent healthcare solutions",
    icon: HeartPulse,
  },
  {
    label: "Retail",
    href: "/industries/retail",
    text: "Smarter retail experiences",
    icon: ShoppingBag,
  },
  {
    label: "Education",
    href: "/industries/education",
    text: "Technology for modern education",
    icon: GraduationCap,
  },
  {
    label: "Fintech",
    href: "/industries/fintech",
    text: "Digital financial innovation",
    icon: Building2,
  },
];

// INSIGHTS
const insightsLinks = [
  {
    label: "Blog",
    href: "/insights/blog",
    text: "Latest news, ideas and perspectives",
    icon: BookOpen,
  },
  {
    label: "Case Studies",
    href: "/insights/case-studies",
    text: "Explore our successful projects",
    icon: FileText,
  },
  {
    label: "Events",
    href: "/insights/events",
    text: "Explore our latest events",
    icon: FileText,
  },
];

// NAVIGATION
const navigation = [
  { label: "Home", href: "/", icon: House },
  { label: "About Us", href: "/about", icon: Users, menu: "about" },
  { label: "Services", href: "/services", icon: Layers, menu: "services" },
  {
    label: "Industries",
    href: "/industries",
    icon: Factory,
    menu: "industries",
  },
  { label: "Products", href: "/products", icon: Package },
  {
    label: "Insights",
    href: "/insights",
    icon: BookOpen,
    menu: "insights",
  },
];

const dropdownData = {
  about: aboutLinks,
  industries: industryLinks,
  insights: insightsLinks,
};

export default function Header() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // CLOSE MENUS ON ROUTE CHANGE
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // SCROLL EFFECT
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // MOBILE MENU BEHAVIOR
  useEffect(() => {
    if (!mobileOpen) return;

    const desktop = window.matchMedia("(min-width: 1024px)");

    const shut = () => {
      setMobileOpen(false);
      setOpenMenu(null);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") shut();
    };

    document.documentElement.style.overflow = "hidden";

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", shut);

    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", shut);
    };
  }, [mobileOpen]);

  // ACTIVE ROUTE
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // CLOSE MOBILE MENU
  const close = () => {
    setMobileOpen(false);
    setOpenMenu(null);
  };

  // TOGGLE MOBILE DROPDOWN
  const toggleMenu = (menu: string) => {
    setOpenMenu((current) => (current === menu ? null : menu));
  };

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-xl transition-shadow ${scrolled ? "shadow-lg shadow-black/10" : ""
        }`}
      style={{
        background: "color-mix(in srgb, var(--background) 90%, transparent)",
      }}
    >
      {/* MAIN HEADER */}
      <div className="container-main flex h-[84px] items-center justify-between">
        {/* LOGO */}
        <Link
          href="/"
          onClick={close}
          className="group flex items-center gap-3"
        >
          <Image
            src="/logo-black.png"
            alt="ACUBE AI"
            width={80}
            height={50}
            priority
            className="h-11 w-auto drop-shadow-[0_4px_12px_rgba(233,189,58,0.45)] transition-transform duration-300 group-hover:scale-105 dark:hidden"
          />
          <Image
            src="/logo-light.png"
            alt="ACUBE AI"
            width={80}
            height={50}
            priority
            className="hidden h-11 w-auto drop-shadow-[0_4px_12px_rgba(233,189,58,0.45)] transition-transform duration-300 group-hover:scale-105 dark:block"
          />

          {/* <span className={`${jost.className} leading-none`}>
            <span className="block text-[21px] font-light tracking-[0.18em]">
              ACUBE <b className="font-bold text-accent">AI</b>
            </span>

            <span className="mt-1.5 block text-[9px] tracking-[0.12em] text-muted">
              Intelligence. Insight. Action.
            </span>
          </span> */}
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center rounded-full border border-border bg-surface/70 p-1 lg:flex">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[13px] font-medium transition ${isActive(item.href)
                    ? "bg-gradient-to-r from-gold to-gold-light text-on-gold"
                    : "hover:bg-surface-secondary hover:text-accent"
                    }`}
                >
                  {item.label}

                  {item.menu && (
                    <ChevronDown
                      size={14}
                      className="transition-transform duration-300 group-hover:rotate-180"
                    />
                  )}
                </Link>

                {/* ABOUT / INDUSTRIES / INSIGHTS DROPDOWN */}
                {item.menu &&
                  item.menu !== "services" &&
                  dropdownData[item.menu as keyof typeof dropdownData] && (
                    <div className="invisible absolute left-1/2 top-full z-50 w-[340px] -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      <div className="rounded-2xl border border-border border-t-2 border-t-gold bg-surface p-3 shadow-2xl">
                        <p className="px-3 py-2 text-xs font-bold uppercase tracking-widest text-accent">
                          {item.label}
                        </p>

                        {dropdownData[
                          item.menu as keyof typeof dropdownData
                        ].map(({ label, href, text, icon: ItemIcon }) => (
                          <Link
                            key={label}
                            href={href}
                            className="group/item flex items-center gap-3 rounded-xl p-3 transition hover:bg-surface-secondary"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-secondary text-accent transition group-hover/item:bg-gold group-hover/item:text-on-gold">
                              <ItemIcon size={19} />
                            </span>

                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-semibold">
                                {label}
                              </span>

                              <span className="block text-xs text-muted">
                                {text}
                              </span>
                            </span>

                            <ArrowUpRight
                              size={15}
                              className="text-muted"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                {/* SERVICES MEGA MENU */}
                {item.menu === "services" && (
                  <div className="invisible absolute left-1/2 top-full z-50 w-[min(1650px,calc(100vw-48px))] -translate-x-[44%] translate-y-2 pt-4 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl">
                      <div className="flex items-center justify-between border-b border-border bg-surface-secondary px-8 py-5">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                          ACUBE AI SERVICES
                        </span>

                        <span className="text-sm text-muted">
                          Specialist capabilities. One connected delivery
                          partner.
                        </span>
                      </div>

                      <div className="grid grid-cols-5">
                        {serviceGroups.map(
                          ({ label, href, icon: ServiceIcon, items }) => (
                            <div
                              key={label}
                              className="min-w-0 border-r border-border p-5 last:border-r-0"
                            >
                              <Link
                                href={href}
                                className="mb-7 flex items-center gap-3"
                              >
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold text-on-gold">
                                  <ServiceIcon size={20} />
                                </span>

                                <span className="text-sm font-bold">
                                  {label}
                                </span>

                                <ArrowUpRight
                                  size={14}
                                  className="ml-auto shrink-0 text-muted"
                                />
                              </Link>

                              <div className="space-y-4">
                                {items.map((service) => (
                                  <Link
                                    key={service}
                                    href={`/services/${slugify(service)}`}
                                    className="block text-[13px] text-muted transition hover:translate-x-1 hover:text-accent"
                                  >
                                    {service}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Link
            href="/contact"
            className="btn-gold hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm shadow-md shadow-gold/30 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gold/40 lg:flex"
          >
            Schedule Consultation
            <ArrowUpRight size={16} />
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            className="btn-gold flex h-11 w-10 items-center justify-center [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)] lg:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* GOLD LINE */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <nav className="absolute inset-x-0 top-full h-[calc(100dvh-69px)] overflow-y-auto bg-background px-4 pb-12 pt-5 lg:hidden">
          {/* HOME */}
          <Link
            href="/"
            onClick={close}
            className="mb-3 flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 font-semibold"
          >
            <House size={19} className="text-accent" />
            Home
          </Link>

          {/* ABOUT / INDUSTRIES / INSIGHTS */}
          {navigation
            .filter(
              (item) =>
                item.menu === "about" ||
                item.menu === "industries" ||
                item.menu === "insights"
            )
            .map((item) => {
              const Icon = item.icon;
              const links =
                dropdownData[item.menu as keyof typeof dropdownData];
              const expanded = openMenu === item.menu;

              return (
                <div
                  key={item.label}
                  className="mb-3 rounded-2xl border border-border bg-surface p-4"
                >
                  <button
                    onClick={() => toggleMenu(item.menu!)}
                    aria-expanded={expanded}
                    className="flex w-full items-center gap-3 text-left font-bold"
                  >
                    <Icon size={20} className="text-accent" />

                    <span className="flex-1">{item.label}</span>

                    <ChevronDown
                      size={19}
                      className={`transition-transform ${expanded ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {expanded && (
                    <div className="mt-3 space-y-1 border-t border-border pt-3">
                      {links.map(
                        ({ label, href, text, icon: ItemIcon }) => (
                          <Link
                            key={label}
                            href={href}
                            onClick={close}
                            className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-surface-secondary"
                          >
                            <ItemIcon
                              size={19}
                              className="shrink-0 text-accent"
                            />

                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-semibold">
                                {label}
                              </span>

                              <span className="block text-xs text-muted">
                                {text}
                              </span>
                            </span>

                            <ArrowUpRight
                              size={15}
                              className="text-muted"
                            />
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              );
            })}

          {/* SERVICES */}
          <div className="mb-3 rounded-2xl border border-gold/40 bg-surface p-4">
            <button
              onClick={() => toggleMenu("services")}
              aria-expanded={openMenu === "services"}
              className="flex w-full items-center gap-3 text-left font-bold"
            >
              <Layers size={20} className="text-accent" />

              <span className="flex-1">Services</span>

              <ChevronDown
                size={19}
                className={`transition-transform ${openMenu === "services" ? "rotate-180" : ""
                  }`}
              />
            </button>

            {openMenu === "services" && (
              <div className="mt-3 space-y-5 border-t border-border pt-4">
                {serviceGroups.map(
                  ({ label, href, icon: ServiceIcon, items }) => (
                    <div key={label}>
                      <Link
                        href={href}
                        onClick={close}
                        className="flex items-center gap-2 font-semibold text-accent"
                      >
                        <ServiceIcon size={19} />
                        {label}
                      </Link>

                      <div className="ml-7 mt-3 space-y-3">
                        {items.map((service) => (
                          <Link
                            key={service}
                            href={`/services/${slugify(service)}`}
                            onClick={close}
                            className="block text-sm text-muted transition hover:text-accent"
                          >
                            {service}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )
                )}
              </div>
            )}
          </div>

          {/* PRODUCTS */}
          <Link
            href="/products"
            onClick={close}
            className="mb-3 flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 font-semibold"
          >
            <Package size={19} className="text-accent" />
            Products
          </Link>

          {/* CONTACT */}
          <Link
            href="/contact"
            onClick={close}
            className="btn-gold mt-3 flex items-center justify-center gap-2 rounded-full p-4 font-semibold shadow-lg shadow-gold/30"
          >
            Schedule Consultation
            <ArrowUpRight size={18} />
          </Link>
        </nav>
      )}
    </header>
  );
}
