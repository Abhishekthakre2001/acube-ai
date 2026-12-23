"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Rocket, Building2, Factory, BrainCircuit } from "lucide-react";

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
    <section className="container-main py-14 sm:py-20" aria-label="Company highlights">
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {stats.map(({ icon: Icon, value, title, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className="group relative overflow-hidden rounded-3xl border border-border bg-surface px-3 py-7 text-center transition-colors hover:border-gold sm:py-9"
          >
            <div className="absolute inset-x-8 top-0 h-[3px] rounded-b-full bg-gradient-to-r from-gold to-gold-light" />

            <div className="btn-gold mx-auto flex h-14 w-12 items-center justify-center transition-transform duration-500 [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)] group-hover:rotate-[360deg]">
              <Icon size={22} />
            </div>

            <div className="gradient-text mt-4 flex min-h-12 items-center justify-center text-3xl font-bold sm:text-5xl">
              {value ? <Counter value={value} /> : <span className="text-2xl sm:text-4xl">{title}</span>}
            </div>
            <p className="mt-2 text-sm font-medium text-muted">{label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}