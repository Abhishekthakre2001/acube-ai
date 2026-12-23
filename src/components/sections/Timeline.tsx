"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Search, Users, FlaskConical, Code2, Rocket, GraduationCap, LifeBuoy } from "lucide-react";

const steps = [
  { icon: Search, title: "Discover", text: "Frame the priority and evidence." },
  { icon: Users, title: "Consult", text: "Align stakeholders and roadmap." },
  { icon: FlaskConical, title: "Prototype", text: "Test value with real data." },
  { icon: Code2, title: "Develop", text: "Engineer for scale and control." },
  { icon: Rocket, title: "Deploy", text: "Integrate into operations." },
  { icon: GraduationCap, title: "Train", text: "Enable confident adoption." },
  { icon: LifeBuoy, title: "Support", text: "Monitor, improve and scale." },
];

export default function Timeline() {
  const track = useRef<HTMLOListElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 65%", "end 65%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 20 });

  return (
    <section className="section-padding overflow-hidden" aria-labelledby="delivery">
      <div className="container-main">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold text-accent">DELIVERY FRAMEWORK</p>
          <h2 id="delivery" className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            From Business Challenge to <span className="gradient-text">Enterprise Deployment</span>
          </h2>
        </div>

        <ol ref={track} className="relative mx-auto mt-14 max-w-5xl space-y-8 md:space-y-4">
          {/* Track and gold progress line: left on phones, centre on larger screens */}
          <div aria-hidden className="absolute bottom-0 left-6 top-0 w-[3px] -translate-x-1/2 rounded-full bg-border md:left-1/2">
            <motion.div className="h-full w-full origin-top rounded-full bg-gradient-to-b from-gold-light to-gold shadow-[0_0_16px_#e9bd3a]" style={{ scaleY: still ? 1 : progress }} />
          </div>

          {steps.map(({ icon: Icon, title, text }, i) => {
            const left = i % 2 === 0;
            return (
              <li key={title} className="relative grid grid-cols-[48px_1fr] items-center gap-4 md:grid-cols-[1fr_72px_1fr]">
                <motion.span
                  initial={{ scale: 0.5, rotate: -90 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, margin: "0px 0px -30% 0px" }}
                  className="btn-gold relative z-10 col-start-1 row-start-1 flex h-14 w-12 items-center justify-center justify-self-center [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)] md:col-start-2"
                >
                  <Icon size={22} />
                </motion.span>

                <motion.div
                  initial={{ opacity: 0, x: left ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                  transition={{ duration: 0.5 }}
                  className={`group relative col-start-2 row-start-1 overflow-hidden rounded-3xl border border-border bg-surface p-5 transition-colors hover:border-gold sm:p-7 ${left ? "md:col-start-1 md:text-right" : "md:col-start-3"}`}
                >
                  <span aria-hidden className={`gradient-text absolute top-2 text-6xl font-black opacity-20 right-4 ${left ? "md:left-4 md:right-auto" : ""}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="relative text-xl font-bold sm:text-2xl">{title}</h3>
                  <p className="relative mt-2 text-sm leading-7 text-muted sm:text-base">{text}</p>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}