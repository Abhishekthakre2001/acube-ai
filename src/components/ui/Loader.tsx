"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const faces = [
  { points: "100,4 190,56 100,108 10,56", fill: "#fbe05a", from: { x: 0, y: -30 } },
  { points: "10,56 100,108 100,212 10,160", fill: "#e9bd3a", from: { x: -30, y: 18 } },
  { points: "100,108 190,56 190,160 100,212", fill: "#c99a1e", from: { x: 30, y: 18 } },
];

// The animation itself. Used on its own for page changes.
export function Loader() {
  const still = useReducedMotion();

  return (
    <div role="status" className="flex flex-col items-center gap-7">
      <svg viewBox="0 0 200 216" aria-hidden className="w-24 overflow-visible drop-shadow-[0_12px_24px_rgba(201,154,30,0.45)] sm:w-28">
        {faces.map((face, i) => (
          <motion.polygon
            key={face.points}
            points={face.points}
            fill={face.fill}
            stroke="var(--background)"
            strokeWidth={6}
            animate={still ? {} : { x: [face.from.x, 0, 0, face.from.x], y: [face.from.y, 0, 0, face.from.y], opacity: [0.3, 1, 1, 0.3] }}
            transition={{ duration: 1.8, times: [0, 0.35, 0.7, 1], repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }}
          />
        ))}
      </svg>

      <p className="text-lg font-light tracking-[0.3em]">
        ACUBE <b className="font-bold text-accent">AI</b>
      </p>

      <div aria-hidden className="h-[3px] w-40 overflow-hidden rounded-full bg-border">
        <motion.div
          className="h-full w-1/2 rounded-full bg-gradient-to-r from-gold to-gold-light"
          animate={still ? {} : { x: ["-100%", "200%"] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}

// Full-screen intro shown on the first visit to the site
export default function SiteLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = Date.now();
    let timer: ReturnType<typeof setTimeout>;
    // Keep it up for at least 1.2 seconds to avoid a flash
    const finish = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setVisible(false), Math.max(0, 1200 - (Date.now() - start)));
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
    // Never block the site for more than 4 seconds
    const limit = setTimeout(() => setVisible(false), 4000);

    return () => {
      clearTimeout(timer);
      clearTimeout(limit);
      window.removeEventListener("load", finish);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="site-loader fixed inset-0 z-[100] flex items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Loader />
          <noscript>
            <style>{`.site-loader { display: none !important; }`}</style>
          </noscript>
        </motion.div>
      )}
    </AnimatePresence>
  );
}