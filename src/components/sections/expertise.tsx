// import Link from "next/link";
// import { Jost } from "next/font/google";
// import { ArrowUpRight, BrainCircuit, ChartNoAxesCombined, Workflow, Boxes } from "lucide-react";

// const jost = Jost({ subsets: ["latin"], weight: ["500", "700"] });

// const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";

// const expertise = [
//   {
//     stage: "Intelligence",
//     title: "Artificial Intelligence",
//     text: "Private, grounded and useful AI across enterprise knowledge, language and computer vision.",
//     tags: ["Generative AI", "Agentic AI", "Enterprise RAG"],
//     cta: "Explore AI Services",
//     href: "/solution-ai",
//     icon: BrainCircuit,
//   },
//   {
//     stage: "Insight",
//     title: "Analytics",
//     text: "A trusted data foundation and performance intelligence for every decision layer.",
//     tags: ["Power BI", "Data Engineering", "Predictive Analytics"],
//     cta: "Explore Analytics Services",
//     href: "/solution-analytics",
//     icon: ChartNoAxesCombined,
//   },
//   {
//     stage: "Action",
//     title: "Automation",
//     text: "Connected workflows that remove delays and improve process consistency.",
//     tags: ["Process Automation", "Document AI", "Power Platform"],
//     cta: "Explore Automation Services",
//     href: "/solution-automation",
//     icon: Workflow,
//   },
//   {
//     stage: "Engineering",
//     title: "Product Engineering",
//     text: "Modern web, mobile and enterprise products that connect users, data and core systems.",
//     tags: ["Web Applications", "PHP & Laravel", "Flutter", "AI Products"],
//     cta: "Explore Product Engineering",
//     href: "/solution-product-engineering",
//     icon: Boxes,
//   },
// ];

// export default function CoreExpertise() {
//   return (
//     <section id="expertise" aria-labelledby="expertise-title" className="section-padding">
//       <div className="container-main">
//         <header className="grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
//           <div>
//             <p className="flex items-center gap-2 text-sm font-bold text-accent">
//               <span aria-hidden className={`h-3.5 w-3 bg-gold ${HEX}`} />
//               Core Expertise
//             </p>
//             <h2 id="expertise-title" className={`${jost.className} mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl`}>
//               Artificial Intelligence.
//               <span className="gradient-text block">Analytics. Automation.</span>
//             </h2>
//           </div>
//           <p className="max-w-md text-base leading-relaxed text-muted lg:text-lg">
//             One transformation partner across the data-to-decision value chain.
//           </p>
//         </header>

//         <ol className="mt-12 grid gap-5 md:grid-cols-2 md:gap-y-10 lg:mt-16 xl:grid-cols-4">
//           {expertise.map(({ stage, title, text, tags, cta, href, icon: Icon }, i) => (
//             <li key={href} className="relative flex pl-14 md:flex-col md:pl-0">
//               {/* Value chain: vertical on phones, horizontal on wide screens */}
//               {i < expertise.length - 1 && (
//                 <span aria-hidden className="absolute -bottom-10 left-5 top-16 w-px bg-gold/40 md:hidden xl:-right-5 xl:bottom-auto xl:left-12 xl:top-[22px] xl:block xl:h-px xl:w-auto" />
//               )}
//               <span aria-hidden className={`${jost.className} btn-gold absolute left-0 top-5 flex h-11 w-10 items-center justify-center text-sm md:static md:mb-5 ${HEX}`}>
//                 0{i + 1}
//               </span>

//               <article className="group relative flex w-full flex-1 flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 transition duration-300 focus-within:border-gold hover:-translate-y-1 hover:border-gold hover:shadow-xl hover:shadow-gold/15">
//                 <div aria-hidden className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold/20 opacity-0 blur-3xl transition-opacity group-hover:opacity-100" />

//                 <div className="relative flex items-center justify-between gap-3">
//                   <span className={`flex h-14 w-[52px] items-center justify-center bg-surface-secondary text-accent transition-colors group-hover:bg-gold group-hover:text-on-gold ${HEX}`}>
//                     <Icon size={24} aria-hidden />
//                   </span>
//                   <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-muted">{stage}</span>
//                 </div>

//                 <h3 className={`${jost.className} mt-6 text-xl font-bold`}>{title}</h3>
//                 <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>

//                 <ul aria-label={`${title} capabilities`} className="mb-6 mt-5 flex flex-wrap gap-2">
//                   {tags.map((tag) => (
//                     <li key={tag} className="rounded-full bg-surface-secondary px-3 py-1.5 text-xs font-medium">{tag}</li>
//                   ))}
//                 </ul>

//                 {/* The stretched ::after makes the whole card clickable */}
//                 <Link href={href} className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4 text-sm font-bold text-accent after:absolute after:inset-0">
//                   {cta}
//                   <ArrowUpRight size={18} aria-hidden className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//                 </Link>
//               </article>
//             </li>
//           ))}
//         </ol>
//       </div>
//     </section>
//   );
// }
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
    href: "/solution-ai",
    icon: BrainCircuit,
  },
  {
    stage: "Insight",
    title: "Analytics",
    text: "A trusted data foundation and performance intelligence for every decision layer.",
    tags: ["Power BI", "Data Engineering", "Predictive Analytics"],
    cta: "Explore Analytics Services",
    href: "/solution-analytics",
    icon: ChartNoAxesCombined,
  },
  {
    stage: "Action",
    title: "Automation",
    text: "Connected workflows that remove delays and improve process consistency.",
    tags: ["Process Automation", "Document AI", "Power Platform"],
    cta: "Explore Automation Services",
    href: "/solution-automation",
    icon: Workflow,
  },
  {
    stage: "Engineering",
    title: "Product Engineering",
    text: "Modern web, mobile and enterprise products that connect users, data and core systems.",
    tags: ["Web Applications", "PHP & Laravel", "Flutter", "AI Products"],
    cta: "Explore Product Engineering",
    href: "/solution-product-engineering",
    icon: Boxes,
  },
];

const DELAY = 5; // seconds per slide

export default function CoreExpertise() {
  const track = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const inView = useInView(track, { amount: 0.4 });
  const reduce = useReducedMotion();
  const playing = inView && !stopped && !hover && !focus && !reduce;

  // Centre a slide without moving the page itself
  const go = (i: number) => {
    const list = track.current;
    if (!list) return;
    const next = (i + expertise.length) % expertise.length;
    const slide = list.children[next] as HTMLElement;
    list.scrollTo({ left: slide.offsetLeft - (list.clientWidth - slide.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  };

  // The slide nearest the centre is the active one (also covers swiping)
  const onScroll = () => {
    const list = track.current!;
    const middle = list.scrollLeft + list.clientWidth / 2;
    const gaps = Array.from(list.children as HTMLCollectionOf<HTMLElement>, (el) => Math.abs(el.offsetLeft + el.offsetWidth / 2 - middle));
    setActive(gaps.indexOf(Math.min(...gaps)));
  };

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => go(active + 1), DELAY * 1000);
    return () => clearTimeout(timer);
  });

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
          <ol
            ref={track}
            onScroll={onScroll}
            className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto px-[6cqw] py-6 [scrollbar-width:none] md:px-[19cqw] lg:px-[27cqw] [&::-webkit-scrollbar]:hidden"
          >
            {expertise.map(({ stage, title, text, tags, cta, href, icon: Icon }, i) => {
              const on = active === i;
              return (
                <li key={href} aria-label={`${i + 1} of ${expertise.length}`} className="flex w-[88cqw] shrink-0 snap-center md:w-[62cqw] lg:w-[46cqw]">
                  <motion.article
                    animate={{ scale: on ? 1 : 0.9, opacity: on ? 1 : 0.45 }}
                    transition={{ duration: 0.5 }}
                    onFocus={() => go(i)}
                    className={`relative flex min-h-[430px] w-full flex-col overflow-hidden rounded-[2rem] border bg-surface p-7 md:p-9 ${on ? "border-gold shadow-xl shadow-gold/20" : "border-border"}`}
                  >
                    <div aria-hidden className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold/20 blur-3xl" />
                    <Icon aria-hidden strokeWidth={0.6} className="absolute -right-8 top-6 h-48 w-48 text-gold opacity-20" />

                    <div className="relative flex items-center gap-4">
                      <motion.span animate={{ rotate: on ? 360 : 0 }} transition={{ duration: 0.8 }} className={`btn-gold flex h-16 w-[60px] items-center justify-center ${HEX}`}>
                        <Icon size={28} aria-hidden />
                      </motion.span>
                      <span className="text-sm font-bold text-accent">0{i + 1} · {stage}</span>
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

                    <Link href={href} className="relative mt-auto flex items-center justify-between gap-3 border-t border-border pt-4 text-sm font-bold text-accent">
                      {cta} <ArrowUpRight size={18} aria-hidden />
                    </Link>
                  </motion.article>
                </li>
              );
            })}
          </ol>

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
                        key={String(playing)}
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