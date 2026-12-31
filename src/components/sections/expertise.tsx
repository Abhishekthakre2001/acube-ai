"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useInView, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Jost } from "next/font/google";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, BrainCircuit, ChartNoAxesCombined, Workflow, Boxes } from "lucide-react";

const jost = Jost({ subsets: ["latin"], weight: ["500", "700"] });

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";

const expertise = [
  {
    stage: "Intelligence",
    title: "Artificial Intelligence",
    text: "Private, grounded and useful AI across enterprise knowledge, language and computer vision.",
    tags: ["Generative AI", "Agentic AI", "Enterprise RAG"],
    cta: "Explore AI Services",
    href: "/services#artificial-intelligence",
    icon: BrainCircuit,
  },
  {
    stage: "Insight",
    title: "Analytics",
    text: "A trusted data foundation and performance intelligence for every decision layer.",
    tags: ["Power BI", "Data Engineering", "Predictive Analytics"],
    cta: "Explore Analytics Services",
    href: "/services#analytics",
    icon: ChartNoAxesCombined,
  },
  {
    stage: "Action",
    title: "Automation",
    text: "Connected workflows that remove delays and improve process consistency.",
    tags: ["Process Automation", "Document AI", "Power Platform"],
    cta: "Explore Automation Services",
    href: "/services#automation",
    icon: Workflow,
  },
  {
    stage: "Engineering",
    title: "Product Engineering",
    text: "Modern web, mobile and enterprise products that connect users, data and core systems.",
    tags: ["Web Applications", "PHP & Laravel", "Flutter", "AI Products"],
    cta: "Explore Product Engineering",
    href: "/services#product-engineering",
    icon: Boxes,
  },
];

const DELAY = 5;   // seconds per slide
const START = 1;   // which slide is centred first (0 = first, 1 = second)
const N = expertise.length;

// Where a slide sits relative to the centre: -2 (hidden left), -1, 0 (centre), 1, in a loop
const offsetOf = (i: number, active: number) => ((((i - active + 2) % N) + N) % N) - 2;

export default function CoreExpertise() {
  const stage = useRef<HTMLDivElement>(null);
  const swipe = useRef<number | null>(null);
  const [active, setActive] = useState(START);
  const previous = useRef(START);
  const [stopped, setStopped] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const inView = useInView(stage, { amount: 0.4 });
  const reduce = useReducedMotion();
  const playing = inView && !stopped && !hover && !focus && !reduce;

  const go = (i: number) => setActive(((i % N) + N) % N);

  // Remember the last position, so a slide that wraps around can jump without sliding across the screen
  useEffect(() => { previous.current = active; }, [active]);

  // Autoplay always moves forward: ... 3, 4, 1, 2 ... and never rewinds
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((a) => (a + 1) % N), DELAY * 1000);
    return () => clearTimeout(timer);
  }, [playing, active]);

  const control = `flex h-12 w-11 items-center justify-center bg-surface-secondary text-accent transition hover:bg-gold hover:text-on-gold focus-visible:-outline-offset-4 ${HEX}`;

  return (
    <MotionConfig reducedMotion="user">
      <section id="expertise" aria-labelledby="expertise-title" aria-roledescription="carousel" className="section-padding overflow-hidden">
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container-main text-center"
        >
          <p className="flex items-center justify-center gap-2 text-sm font-bold text-accent">
            <span aria-hidden className={`h-3.5 w-3 bg-gold ${HEX}`} />
            Core Expertise
          </p>
          <h2 id="expertise-title" className={`${jost.className} mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl`}>
            Artificial Intelligence.
            <span className="gradient-text block">Analytics. Automation.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted lg:text-lg">One transformation partner across the data-to-decision value chain.</p>
        </motion.header>

        <div
          className="container-main @container mt-10"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocus={() => setFocus(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocus(false)}
        >
          {/* Stage: slides are placed side by side around the centre */}
          <div
            ref={stage}
            onPointerDown={(e) => { swipe.current = e.clientX; }}
            onPointerUp={(e) => {
              if (swipe.current === null) return;
              const dx = e.clientX - swipe.current;
              swipe.current = null;
              if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
            }}
            style={{ touchAction: "pan-y" }}
            className="relative h-[500px] overflow-hidden [--gap:1rem] [--step:calc(88cqw+var(--gap))] md:h-[470px] md:[--step:calc(62cqw+var(--gap))] lg:[--step:calc(46cqw+var(--gap))]"
          >
            {expertise.map(({ stage: label, title, text, tags, cta, href, icon: Icon }, i) => {
              const off = offsetOf(i, active);
              const wasAt = offsetOf(i, previous.current);
              const jump = Math.abs(off - wasAt) > 2;   // wrapped around: no sliding
              const on = off === 0;
              return (
                <div
                  key={href}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${N}`}
                  aria-hidden={!on}
                  onClick={() => !on && Math.abs(off) === 1 && go(i)}
                  className="absolute left-1/2 top-6 h-[calc(100%-3rem)] w-[88cqw] md:w-[62cqw] lg:w-[46cqw]"
                  style={{
                    transform: `translateX(calc(-50% + ${off} * var(--step))) scale(${on ? 1 : 0.9})`,
                    opacity: on ? 1 : Math.abs(off) === 1 ? 0.45 : 0,
                    pointerEvents: Math.abs(off) > 1 ? "none" : "auto",
                    cursor: on ? "default" : "pointer",
                    transition: jump ? "opacity 0.6s ease" : "transform 0.6s ease, opacity 0.6s ease",
                  }}
                >
                  <article className={`relative flex h-full w-full flex-col overflow-hidden rounded-[2rem] border bg-surface p-7 md:p-9 ${on ? "border-gold shadow-xl shadow-gold/20" : "border-border"}`}>
                    <div aria-hidden className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold/20 blur-3xl" />
                    <Icon aria-hidden strokeWidth={0.6} className="absolute -right-8 top-6 h-48 w-48 text-gold opacity-20" />

                    <div className="relative flex items-center gap-4">
                      <motion.span animate={{ rotate: on ? 360 : 0 }} transition={{ duration: 0.8 }} className={`btn-gold flex h-16 w-[60px] items-center justify-center ${HEX}`}>
                        <Icon size={28} aria-hidden />
                      </motion.span>
                      <span className="text-sm font-bold text-accent">0{i + 1} · {label}</span>
                    </div>

                    <h3 className={`${jost.className} relative mt-8 text-2xl font-bold md:text-3xl`}>{title}</h3>
                    <p className="relative mt-3 leading-relaxed text-muted">{text}</p>

                    <ul aria-label={`${title} capabilities`} className="relative mb-7 mt-5 flex flex-wrap gap-2">
                      {tags.map((tag, t) => (
                        <motion.li key={tag} animate={{ opacity: on ? 1 : 0, y: on ? 0 : 10 }} transition={{ delay: on ? 0.2 + t * 0.08 : 0 }} className="rounded-full bg-surface-secondary px-3 py-1.5 text-xs font-medium">
                          {tag}
                        </motion.li>
                      ))}
                    </ul>

                    <Link href={href} tabIndex={on ? 0 : -1} className="relative mt-auto flex items-center justify-between gap-3 border-t border-border pt-4 text-sm font-bold text-accent">
                      {cta} <ArrowUpRight size={18} aria-hidden />
                    </Link>
                  </article>
                </div>
              );
            })}
          </div>

          <div className="mt-2 flex items-center justify-center gap-3 sm:gap-5">
            <button type="button" onClick={() => go(active - 1)} aria-label="Previous service" className={control}>
              <ArrowLeft size={18} aria-hidden />
            </button>
            <div className="flex">
              {expertise.map(({ title }, i) => (
                <button key={title} type="button" onClick={() => go(i)} aria-label={`Show ${title}`} aria-current={active === i} className="flex h-11 items-center px-1">
                  <span className={`block h-1.5 overflow-hidden rounded-full bg-border transition-all ${active === i ? "w-10 sm:w-14" : "w-4"}`}>
                    {active === i && (
                      <motion.span
                        key={`${active}-${playing}`}
                        initial={{ width: playing ? "0%" : "100%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: playing ? DELAY : 0, ease: "linear" }}
                        className="block h-full bg-gold"
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <button type="button" onClick={() => go(active + 1)} aria-label="Next service" className={control}>
              <ArrowRight size={18} aria-hidden />
            </button>
            <button type="button" onClick={() => setStopped(!stopped)} aria-label={stopped ? "Start autoplay" : "Pause autoplay"} className={control}>
              {stopped ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
            </button>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}