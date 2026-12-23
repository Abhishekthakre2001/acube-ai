"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

// The three faces of the cube, which fly in and settle
const faces = [
  { points: "100,4 190,56 100,108 10,56", fill: "#fbe05a", from: { x: 0, y: -40 } },
  { points: "10,56 100,108 100,212 10,160", fill: "#e9bd3a", from: { x: -40, y: 25 } },
  { points: "100,108 190,56 190,160 100,212", fill: "#c99a1e", from: { x: 40, y: 25 } },
];

const links = [
  { label: "Solutions", href: "/solutions" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Careers", href: "/careers" },
];

export default function NotFound() {
  const still = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[calc(100svh-85px)] items-center overflow-hidden py-16 text-center">
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/20 blur-[100px]" />

      <div className="container-main">
        <div aria-hidden className="flex items-center justify-center gap-2 sm:gap-6">
          <span className="gradient-text text-[clamp(6rem,28vw,15rem)] font-black leading-none">4</span>
          <motion.svg
            viewBox="0 0 200 216"
            className="w-[clamp(5rem,23vw,12rem)] overflow-visible drop-shadow-[0_20px_30px_rgba(201,154,30,0.4)]"
            animate={still ? {} : { y: [0, -16, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            {faces.map((face) => (
              <motion.polygon
                key={face.points}
                points={face.points}
                fill={face.fill}
                stroke="var(--background)"
                strokeWidth={5}
                initial={still ? false : { ...face.from, opacity: 0 }}
                animate={{ x: 0, y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 60, damping: 10, delay: 0.2 }}
              />
            ))}
            <path d="M40 58L100 40L150 62M100 40V108M28 100L70 120L45 155L85 175M118 130L165 105L140 165L178 150" fill="none" stroke="#fff8b8" strokeWidth={1.5} />
          </motion.svg>
          <span className="gradient-text text-[clamp(6rem,28vw,15rem)] font-black leading-none">4</span>
        </div>

        <h1 className="mt-10 text-3xl font-bold tracking-tight sm:text-5xl">
          <span className="sr-only">Error 404: </span>This page isn’t in our network
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-8 text-muted">
          The link may be broken, or the page may have moved. Head home or pick a section below.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-gold flex items-center justify-center gap-2 rounded-full px-7 py-4 shadow-lg shadow-gold/30 transition hover:-translate-y-1">
            <ArrowLeft size={18} /> Back to home
          </Link>
          <Link href="/contact" className="flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-7 py-4 font-semibold transition hover:border-gold">
            Contact us <ArrowUpRight size={17} />
          </Link>
        </div>

        <nav aria-label="Popular pages" className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm font-semibold">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-muted underline-offset-8 transition hover:text-accent hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}