"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Rocket, Building2, Factory, BrainCircuit } from "lucide-react";

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";

const stats = [
  { icon: Rocket, value: 100, label: "Projects" },
  { icon: Building2, value: 25, label: "Enterprise Clients" },
  { icon: Factory, value: 8, label: "Industries" },
  { icon: BrainCircuit, title: "Data & AI", label: "Specialists" },
];

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const still = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: still ? 0 : 2,
      ease: "easeOut",
      onUpdate: (n) => setCount(Math.round(n)),
    });
    return () => controls.stop();
  }, [inView, value, still]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden>{count}+</span>
      <span className="sr-only">{value}+</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section className="container-main py-8 sm:py-12" aria-label="Company highlights">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[1.75rem] border border-gold/30 bg-gradient-to-br from-surface via-surface to-surface-secondary shadow-xl shadow-gold/10"
      >
        {/* Gold line along the top and a faint cube in the corner */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-gold to-transparent" />
        <svg aria-hidden viewBox="0 0 200 216" className="pointer-events-none absolute -right-8 -top-10 w-44 opacity-[0.08]">
          <g fill="none" stroke="#b08000" strokeWidth="1.5">
            <polygon points="100,4 190,56 190,160 100,212 10,160 10,56" />
            <path d="M10 56L100 108L190 56M100 108V212M40 70L70 40L130 50L160 80M60 120L100 150L150 125" />
          </g>
        </svg>

        <ul className="relative grid grid-cols-2 lg:grid-cols-4">
          {stats.map(({ icon: Icon, value, title, label }, i) => (
            <li
              key={label}
              className={`group flex items-center gap-3 px-4 py-5 sm:gap-4 sm:px-7 sm:py-6 ${i % 2 === 1 ? "border-l border-border" : ""} ${i > 1 ? "border-t border-border lg:border-t-0" : ""} ${i > 0 ? "lg:border-l lg:border-border" : ""}`}
            >
              <span className={`btn-gold flex h-12 w-[42px] shrink-0 items-center justify-center transition-transform duration-500 group-hover:rotate-[360deg] ${HEX}`}>
                <Icon size={19} aria-hidden />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="gradient-text block text-2xl font-bold sm:text-3xl">
                  {value ? <Counter value={value} /> : title}
                </span>
                <span className="mt-0.5 block text-xs font-medium text-muted sm:text-sm">{label}</span>
              </span>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}