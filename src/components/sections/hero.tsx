"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Jost } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, BrainCircuit, ChartNoAxesCombined, Sparkles, Workflow } from "lucide-react";

const jost = Jost({ subsets: ["latin"], weight: ["300", "700"] });
const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";

// Put your two images in public/images/ (portrait, about 7:8, works best)
const IMAGE_LIGHT = "/images/hero-light.webp";
const IMAGE_DARK = "/images/hero-dark.webp";

// Example prompts typed in the prompt bar (illustration only)
const prompts = [
  "Summarise our latest compliance policy…",
  "Show this quarter's KPIs by region…",
  "Verify these invoices against the ERP…",
  "Flag safety events from today's cameras…",
];

/* ---------- Honeycomb that lights up around the cursor and in travelling waves ---------- */
function HexField({ still }: { still: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const S = 26;                     // hexagon radius in pixels
    const W = Math.sqrt(3) * S;       // hexagon width
    let w = 0, h = 0, frame = 0, visible = true, lastWave = 0;
    let centers: number[][] = [];
    let base: HTMLCanvasElement | null = null;
    const mouse = { x: -999, y: -999 };
    const waves: { x: number; y: number; t0: number }[] = [];
    const root = document.documentElement;

    const hexPath = (x: number, y: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 180) * (60 * i - 30);
        const px = x + r * Math.cos(a), py = y + r * Math.sin(a);
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath();
    };
    const rgbNow = () => (root.classList.contains("dark") ? "233,189,58" : "150,105,0");

    // The faint grid is drawn once and reused every frame
    const buildBase = (scale: number) => {
      base = document.createElement("canvas");
      base.width = w * scale;
      base.height = h * scale;
      const b = base.getContext("2d")!;
      b.scale(scale, scale);
      b.strokeStyle = `rgba(${rgbNow()},0.13)`;
      b.lineWidth = 1;
      centers.forEach(([x, y]) => {
        b.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 180) * (60 * i - 30);
          const px = x + (S - 1.5) * Math.cos(a), py = y + (S - 1.5) * Math.sin(a);
          i ? b.lineTo(px, py) : b.moveTo(px, py);
        }
        b.closePath();
        b.stroke();
      });
    };

    const draw = (time = performance.now()) => {
      const rgb = rgbNow();
      ctx.clearRect(0, 0, w, h);
      if (base) ctx.drawImage(base, 0, 0, w, h);

      if (!still && time - lastWave > 2600 && centers.length) {
        const [x, y] = centers[Math.floor(Math.random() * centers.length)];
        waves.push({ x, y, t0: time });
        lastWave = time;
      }
      while (waves.length && time - waves[0].t0 > 4200) waves.shift();

      centers.forEach(([x, y]) => {
        let level = Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / 210);
        level *= level;
        for (const wv of waves) {
          const age = time - wv.t0;
          const radius = age * 0.2;
          const d = (Math.hypot(x - wv.x, y - wv.y) - radius) / 55;
          level = Math.max(level, Math.exp(-d * d) * 0.85 * (1 - age / 4200));
        }
        if (level < 0.04) return;
        hexPath(x, y, S - 1.5);
        ctx.fillStyle = `rgba(${rgb},${level * 0.22})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${rgb},${level * 0.8})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });

      if (!still && visible) frame = requestAnimationFrame(() => draw());
    };

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * scale;
      canvas.height = h * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      centers = [];
      for (let r = 0, y = 0; y < h + S; r++, y = r * 1.5 * S)
        for (let c = 0, x = (r % 2 ? W / 2 : 0); x < w + W; c++, x = c * W + (r % 2 ? W / 2 : 0)) centers.push([x, y]);
      buildBase(scale);
      cancelAnimationFrame(frame);
      draw();
    };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const tap = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      waves.push({ x: e.clientX - r.left, y: e.clientY - r.top, t0: performance.now() });
    };

    resize();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) draw();
    });
    observer.observe(canvas);
    // Rebuild the grid colour when the theme changes
    const themeWatch = new MutationObserver(() => { buildBase(Math.min(window.devicePixelRatio || 1, 2)); if (still) draw(); });
    themeWatch.observe(root, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", tap);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      themeWatch.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", tap);
    };
  }, [still]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]" />;
}

/* ---------- A prompt bar that types example questions ---------- */
function PromptBar({ still }: { still: boolean }) {
  const [text, setText] = useState(still ? prompts[0] : "");
  const state = useRef({ i: 0, n: 0, del: false });

  useEffect(() => {
    if (still) return;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const s = state.current;
      const full = prompts[s.i];
      if (!s.del && s.n === full.length) { s.del = true; timer = setTimeout(tick, 1800); return; }
      if (s.del && s.n === 0) { s.del = false; s.i = (s.i + 1) % prompts.length; }
      s.n += s.del ? -1 : 1;
      setText(prompts[s.i].slice(0, s.n));
      timer = setTimeout(tick, s.del ? 18 : 45);
    };
    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, [still]);

  return (
    <div aria-hidden className="mt-8 max-w-xl">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted">Example prompts</p>
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface/80 p-3 shadow-lg shadow-gold/10 backdrop-blur">
        <span className={`btn-gold flex h-10 w-9 shrink-0 items-center justify-center ${HEX}`}><Sparkles size={16} /></span>
        <span className="min-h-6 flex-1 truncate text-sm sm:text-base">
          {text}
          <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-gold" />
        </span>
      </div>
    </div>
  );
}

export default function HeroHex() {
  const still = !!useReducedMotion();
  const rise = (delay: number) => ({
    initial: still ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay },
  });
  const photo = (url: string, fallback: string) => ({ backgroundImage: `url("${url}"), ${fallback}` });

  const floaters = [
    { icon: BrainCircuit, pos: "left-0 top-[14%] sm:-left-4", float: 5 },
    { icon: ChartNoAxesCombined, pos: "right-0 top-[40%] sm:-right-4", float: 6.2 },
    { icon: Workflow, pos: "bottom-[10%] left-[6%]", float: 5.6 },
  ];

  return (
    <section className="relative isolate overflow-hidden">
      <HexField still={still} />
      <div className="pointer-events-none absolute -left-32 top-0 -z-10 h-[460px] w-[460px] rounded-full bg-gold/15 blur-[120px]" />

      <div className="container-main grid items-center gap-12 py-14 sm:py-20 lg:min-h-[calc(100svh-85px)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div className="min-w-0">
          <motion.p {...rise(0)} className="flex items-center gap-3 text-sm font-bold uppercase tracking-wide text-accent">
            <span aria-hidden className={`h-4 w-3.5 bg-gold ${HEX}`} /> Engineering the intelligent future
          </motion.p>

          <motion.h1 {...rise(0.1)} className={`${jost.className} mt-6 text-[clamp(2.4rem,7vw,4.6rem)] leading-[1.08] tracking-tight`}>
            <span className="block font-light">Intelligence that transforms.</span>
            <span className="gradient-text block font-bold">Technology that delivers.</span>
          </motion.h1>

          <motion.p {...rise(0.25)} className="mt-6 max-w-xl text-lg leading-8 text-muted">
            AI, analytics and automation, engineered for the enterprise.
          </motion.p>

          <motion.div {...rise(0.35)}><PromptBar still={still} /></motion.div>

          <motion.div {...rise(0.5)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/solutions" className="btn-gold group flex items-center justify-center gap-3 rounded-full px-8 py-4 shadow-lg shadow-gold/30 transition hover:-translate-y-1">
              Explore Solutions <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="flex items-center justify-center gap-2 rounded-full border border-border bg-surface/70 px-8 py-4 font-semibold backdrop-blur transition hover:border-gold">
              Schedule Consultation <ArrowUpRight size={17} />
            </Link>
          </motion.div>
        </div>

        {/* Image inside a large hexagon, light and dark versions */}
        <motion.div
          initial={still ? false : { opacity: 0, scale: 0.85, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[430px] lg:max-w-[470px]"
        >
          <div aria-hidden className="absolute inset-0 -z-10 translate-y-6 scale-95 bg-gold/40 blur-3xl" />
          <div className={`relative aspect-[433/500] bg-gradient-to-br from-[#fbe85a] via-[#e9bd3a] to-[#c99a1e] p-[5px] ${HEX}`}>
            <div className={`relative h-full w-full overflow-hidden bg-surface ${HEX}`}>
              <div aria-hidden className="absolute inset-0 bg-cover bg-center dark:hidden" style={photo(IMAGE_LIGHT, "linear-gradient(135deg, #fff7d6, #f1d36b 60%, #e9bd3a)")} />
              <div aria-hidden className="absolute inset-0 hidden bg-cover bg-center dark:block" style={photo(IMAGE_DARK, "linear-gradient(135deg, #1a1813, #4a3600 60%, #8a6100)")} />
            </div>
          </div>

          <ul aria-hidden>
            {floaters.map(({ icon: Icon, pos, float }, i) => (
              <motion.li
                key={i}
                animate={still ? {} : { y: [0, -12, 0] }}
                transition={{ duration: float, repeat: Infinity, ease: "easeInOut" }}
                className={`absolute ${pos}`}
              >
                <span className={`flex h-[72px] w-16 items-center justify-center bg-surface shadow-xl ${HEX}`}>
                  <span className={`btn-gold flex h-[62px] w-[54px] items-center justify-center ${HEX}`}><Icon size={22} /></span>
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}














// "use client";

// import Link from "next/link";
// import { Manrope, Sora } from "next/font/google";
// import { useEffect, useRef, useState } from "react";
// import * as THREE from "three";
// import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// const sora = Sora({ subsets: ["latin"], weight: ["200", "500"] });
// const manrope = Manrope({ subsets: ["latin"] });

// type Mode = "idle" | "thinking" | "answer";

// const ideas = [
//   { match: /find|search|answer|document|knowledge|support/i, ask: "Our teams can’t find answers", plan: "A private enterprise GPT that answers from your own documents." },
//   { match: /defect|quality|inspect|camera|safety/i, ask: "Defects slip past inspection", plan: "Vision AI that checks each item on the line and flags faults." },
//   { match: /report|data|analytic|dashboard|forecast/i, ask: "Reports take days to build", plan: "Automated pipelines feeding one live analytics view." },
// ];

// function Bot({ mode }: { mode: Mode }) {
//   const host = useRef<HTMLDivElement>(null);
//   const state = useRef(mode);
//   state.current = mode;

//   useEffect(() => {
//     const el = host.current;
//     if (!el) return;
//     const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

//     let renderer: THREE.WebGLRenderer;
//     try {
//       renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
//     } catch {
//       return; // no WebGL: the text side still works
//     }
//     renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
//     renderer.toneMapping = THREE.ACESFilmicToneMapping;
//     el.appendChild(renderer.domElement);

//     const scene = new THREE.Scene();
//     const pmrem = new THREE.PMREMGenerator(renderer);
//     const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
//     scene.environment = env.texture;
//     const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
//     camera.position.set(0, -0.05, 10.3);

//     const rim = new THREE.DirectionalLight("#e9bd3a", 3.5);
//     rim.position.set(-4, 2, -2);
//     const warm = new THREE.DirectionalLight("#fff3c4", 1.5);
//     warm.position.set(4, 1, 2);
//     scene.add(rim, warm);

//     const pearl = new THREE.MeshPhysicalMaterial({ color: "#f2eee4", roughness: 0.28, metalness: 0.15, clearcoat: 1, envMapIntensity: 0.7 });
//     const glass = new THREE.MeshPhysicalMaterial({ color: "#0a0804", roughness: 0.06, metalness: 0.6, clearcoat: 1 });
//     const chrome = new THREE.MeshStandardMaterial({ color: "#d4a52c", roughness: 0.22, metalness: 1 });
//     const light = new THREE.MeshBasicMaterial({ color: "#fbe85a", toneMapped: false });

//     const mesh = (g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D, x = 0, y = 0, z = 0) => {
//       const o = new THREE.Mesh(g, m);
//       o.position.set(x, y, z);
//       parent.add(o);
//       return o;
//     };

//     const bot = new THREE.Group();
//     scene.add(bot);
//     const group = (parent: THREE.Object3D, x: number, y: number, z = 0) => {
//       const g = new THREE.Group();
//       g.position.set(x, y, z);
//       parent.add(g);
//       return g;
//     };
//     const ball = (r: number) => new THREE.SphereGeometry(r, 40, 40);
//     const tube = (r: number, l: number) => new THREE.CapsuleGeometry(r, l, 8, 24);

//     // Head
//     const head = group(bot, 0, 1.7);
//     head.scale.setScalar(0.7);
//     const skull = group(head, 0, 0);
//     skull.scale.set(1.14, 0.98, 1);
//     mesh(ball(1), pearl, skull);
//     mesh(new THREE.SphereGeometry(1.015, 64, 32, Math.PI / 2 - 1.05, 2.1, Math.PI / 2 - 0.55, 1.08), glass, skull);
//     const eyes = [-0.34, 0.34].map((x) => {
//       const eye = mesh(tube(0.085, 0.13), light, head, x, 0.03, 1.02);
//       eye.rotation.y = x * 0.8;
//       return eye;
//     });
//     [-1, 1].forEach((s) => {
//       mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 48), chrome, head, s * 1.17).rotation.z = Math.PI / 2;
//       mesh(new THREE.TorusGeometry(0.22, 0.022, 12, 48), light, head, s * 1.28).rotation.y = Math.PI / 2;
//     });

//     // Body: neck, chest, waist and hips
//     mesh(new THREE.CylinderGeometry(0.17, 0.22, 0.35, 32), chrome, bot, 0, 1.0);
//     mesh(ball(1), pearl, bot, 0, 0.38).scale.set(0.76, 0.66, 0.5);
//     mesh(new THREE.CylinderGeometry(0.34, 0.3, 0.55, 32), chrome, bot, 0, -0.3);
//     mesh(ball(1), pearl, bot, 0, -0.68).scale.set(0.52, 0.3, 0.4);
//     const core = mesh(new THREE.BoxGeometry(0.17, 0.17, 0.17), light, bot, 0, 0.45, 0.55);

//     // Arms with hands. s = -1 is the left of the screen, 1 the right
//     const arms = [-1, 1].map((s) => {
//       const shoulder = group(bot, s * 0.88, 0.66);
//       mesh(ball(0.21), chrome, shoulder);
//       mesh(tube(0.15, 0.42), pearl, shoulder, 0, -0.38);
//       const elbow = group(shoulder, 0, -0.73);
//       mesh(ball(0.13), chrome, elbow);
//       mesh(tube(0.14, 0.38), pearl, elbow, 0, -0.34);
//       const hand = group(elbow, 0, -0.68);
//       mesh(ball(0.09), chrome, hand);
//       mesh(ball(0.15), pearl, hand, 0, -0.13).scale.set(1, 1.1, 0.6);
//       [-0.09, 0, 0.09].forEach((x) => mesh(tube(0.035, 0.13), chrome, hand, x, -0.33));
//       mesh(tube(0.04, 0.09), chrome, hand, -s * 0.16, -0.17).rotation.z = -s * 0.7;
//       return { s, shoulder, elbow };
//     });

//     // Legs with feet
//     const legs = [-1, 1].map((s) => {
//       const hip = group(bot, s * 0.3, -0.8);
//       mesh(ball(0.17), chrome, hip);
//       mesh(tube(0.19, 0.42), pearl, hip, 0, -0.38);
//       const knee = group(hip, 0, -0.76);
//       mesh(ball(0.14), chrome, knee);
//       mesh(tube(0.17, 0.42), pearl, knee, 0, -0.38);
//       mesh(ball(1), pearl, knee, 0, -0.82, 0.1).scale.set(0.24, 0.15, 0.4);
//       return { s, hip, knee };
//     });

//     // Floor shadow and the halo of thought around the head
//     const shade = new THREE.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.35 });
//     const floor = mesh(new THREE.CircleGeometry(1, 48), shade, scene, 0, -2.55);
//     floor.rotation.x = -Math.PI / 2 + 0.18;
//     floor.scale.set(1.2, 0.55, 1);
//     const halo = group(bot, 0, 1.8);
//     halo.rotation.x = 0.32;
//     const bit = new THREE.BoxGeometry(0.06, 0.06, 0.06);
//     for (let i = 0; i < 28; i++) {
//       const a = (i / 28) * Math.PI * 2;
//       mesh(bit, chrome, halo, Math.cos(a) * 1.25, 0, Math.sin(a) * 1.25).rotation.set(a, a, 0);
//     }

//     let px = 0, py = 0, frame = 0, last = 0, visible = true;

//     let born = 0;
//     const draw = (ms: number) => {
//       born ||= ms;
//       const age = still ? 10 : (ms - born) / 1000;
//       const t = still ? 0 : ms / 1000;
//       const dt = Math.min((ms - last) / 1000, 0.05);
//       last = ms;
//       const m = state.current;
//       const walking = age < 2;
//       const waving = m === "idle" && !walking && (age < 4.5 || t % 9 < 2);
//       const ease = (o: THREE.Object3D, x: number, y: number, z: number) => {
//         const k = still ? 1 : 0.09;
//         o.rotation.x += (x - o.rotation.x) * k;
//         o.rotation.y += (y - o.rotation.y) * k;
//         o.rotation.z += (z - o.rotation.z) * k;
//       };

//       // Walks in from the side, then faces the visitor
//       bot.position.x = walking ? 3.5 * Math.pow(1 - age / 2, 2) : 0;
//       bot.position.y = walking ? Math.abs(Math.sin(age * 7)) * 0.08 : Math.sin(t * 1.4) * 0.025;
//       ease(bot, 0, walking ? -0.9 : px * 0.15, 0);
//       floor.position.x = bot.position.x;

//       if (m === "thinking") ease(head, -0.15, 0.2, 0.1);
//       else ease(head, py * 0.2, px * 0.4, 0);

//       // Arm poses: [shoulder x, shoulder z, elbow x, elbow z]
//       arms.forEach(({ s, shoulder, elbow }) => {
//         let p = [0, s * 0.16, -0.2, 0];
//         if (walking) p = [s * Math.sin(age * 7) * 0.5, s * 0.16, -0.4, 0];
//         else if (s === 1 && waving) p = [0, 1.9, 0, 1 + Math.sin(t * 9) * 0.4];
//         else if (s === 1 && m === "thinking") p = [-0.5, -0.15, -2.2, -0.6];
//         else if (s === -1 && m === "answer") p = [-0.3, -0.6, -1.2, -0.35];
//         ease(shoulder, p[0], 0, p[1]);
//         ease(elbow, p[2], 0, p[3]);
//       });
//       legs.forEach(({ s, hip, knee }) => {
//         const swing = walking ? -s * Math.sin(age * 7) * 0.55 : 0;
//         ease(hip, swing, 0, s * 0.03);
//         ease(knee, walking ? Math.max(0, swing) * 1.2 : 0, 0, 0);
//       });

//       const blink = !still && t % 4.2 < 0.12 ? 0.1 : m === "thinking" ? 0.45 : 1;
//       eyes.forEach((e) => (e.scale.y = blink));
//       if (!still) halo.rotation.y += dt * 2.5;
//       halo.visible = m === "thinking";
//       core.rotation.set(t * 0.7, t * 0.9, 0);
//       renderer.render(scene, camera);
//       if (visible) frame = requestAnimationFrame(draw);
//     };

//     const restart = () => {
//       cancelAnimationFrame(frame);
//       if (visible) frame = requestAnimationFrame(draw);
//     };
//     const sized = new ResizeObserver(() => {
//       renderer.setSize(el.clientWidth, el.clientHeight);
//       camera.aspect = el.clientWidth / el.clientHeight;
//       camera.updateProjectionMatrix();
//       restart();
//     });
//     const seen = new IntersectionObserver(([entry]) => {
//       visible = entry.isIntersecting;
//       restart();
//     });
//     const move = (e: PointerEvent) => {
//       px = (e.clientX / window.innerWidth) * 2 - 1;
//       py = (e.clientY / window.innerHeight) * 2 - 1;
//     };
//     sized.observe(el);
//     seen.observe(el);
//     window.addEventListener("pointermove", move);

//     return () => {
//       cancelAnimationFrame(frame);
//       sized.disconnect();
//       seen.disconnect();
//       window.removeEventListener("pointermove", move);
//       scene.traverse((o) => {
//         if (o instanceof THREE.Mesh) o.geometry.dispose();
//       });
//       [pearl, glass, chrome, light, shade].forEach((m) => m.dispose());
//       env.dispose();
//       pmrem.dispose();
//       renderer.dispose();
//       renderer.domElement.remove();
//     };
//   }, []);

//   return <div ref={host} aria-hidden className="relative min-h-0 w-full flex-1 [&>canvas]:absolute [&>canvas]:inset-0" />;
// }

// export default function AcubeBotHero() {
//   const [query, setQuery] = useState({ problem: "", id: 0 });
//   const [text, setText] = useState("");
//   const [mode, setMode] = useState<Mode>("idle");
//   const [typed, setTyped] = useState(0);

//   const found = ideas.find((idea) => idea.match.test(query.problem));
//   const reply =
//     mode !== "answer" ? "Hi, I’m the Acube AI assistant. What problem can we solve for you?"
//       : found ? found.plan
//         : "That one deserves a closer look. Book a consultation and our team will map a solution with you.";

//   const ask = (problem: string) => {
//     if (!problem.trim()) return;
//     setText(problem);
//     setMode("thinking");
//     setQuery((q) => ({ problem, id: q.id + 1 }));
//   };

//   useEffect(() => {
//     if (!query.id) return;
//     const timer = setTimeout(() => setMode("answer"), 2200);
//     return () => clearTimeout(timer);
//   }, [query]);

//   // Types the greeting and each answer one letter at a time
//   useEffect(() => {
//     if (mode === "thinking") return setTyped(0);
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setTyped(reply.length);
//     setTyped(0);
//     const timer = setInterval(() => {
//       setTyped((n) => {
//         if (n >= reply.length) clearInterval(timer);
//         return n + 1;
//       });
//     }, 28);
//     return () => clearInterval(timer);
//   }, [reply, mode]);

//   const puff = "absolute rounded-full border border-gold/50 bg-surface";

//   const rotating = ["DESIGN", "DEVELOP", "DEPLOY", "SCALE", "MAINTAIN", "REPEAT"];

//   const [active, setActive] = useState(0);

//   useEffect(() => {
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
//     const timer = setInterval(() => setActive((n) => (n + 1) % rotating.length), 2000);
//     return () => clearInterval(timer);
//   }, []);

//   const previous = (active + rotating.length - 1) % rotating.length;

//   return (
//     <section className={`${manrope.className} relative isolate flex h-[calc(100svh-85px)] max-h-screen flex-col items-center overflow-hidden px-5 py-4 text-center`}>
//       <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[420px] w-[700px] max-w-full -translate-x-1/2 rounded-full bg-gold/20 blur-[140px]" />

//       <div className="grid min-h-0 w-full max-w-7xl flex-1 grid-rows-[auto_minmax(0,1fr)] gap-2 lg:grid-cols-2 lg:grid-rows-[minmax(0,1fr)] lg:gap-10">
//         <div className="flex flex-col items-center text-center lg:items-start lg:self-center lg:text-left">
//           <h1 className={`${sora.className} tracking-tight`}>
//             <span className="edu-hand block text-5xl font-extralight leading-snug">
//               Bring us the problem.
//               <br />
//               Acube AI thinks it through.
//             </span>

//             <span className="sr-only">Design, develop, deploy, scale, maintain, repeat.</span>

//             <span
//               aria-hidden="true"
//               className="mt-2 grid overflow-hidden text-[clamp(2.5rem,min(6.5vw,11svh),5.5rem)] font-medium leading-[1.2] lg:mt-5"
//             >
//               {rotating.map((word, n) => (
//                 <span
//                   key={word}
//                   className={`col-start-1 row-start-1 bg-gradient-to-r from-[var(--gradient-from)] via-[var(--gradient-via)] to-[var(--gradient-to)] bg-clip-text text-transparent transition duration-500 ease-out ${n === active
//                     ? "translate-y-0 opacity-100"
//                     : n === previous
//                       ? "-translate-y-full opacity-0"
//                       : "translate-y-full opacity-0"
//                     }`}
//                 >
//                   {word}
//                 </span>
//               ))}
//             </span>
//           </h1>

//           <div aria-hidden="true" className="mt-2 flex w-48 gap-1.5 lg:w-80">
//             {rotating.map((word, n) => (
//               <span
//                 key={word}
//                 className={`h-1 flex-1 rounded-full transition-colors duration-500 ${n <= active ? "bg-gold" : "bg-gold/20"}`}
//               />
//             ))}
//           </div>

//           <p className="mt-7 hidden max-w-md text-lg leading-8 text-muted lg:block">
//             We design and build AI, analytics and automation software for enterprises.
//           </p>

//           <div className="mt-4 flex flex-wrap justify-center gap-3 lg:mt-8 lg:justify-start">
//             <Link
//               href="/contact"
//               className="btn-gold rounded-full px-5 py-2.5 text-sm font-bold shadow-lg shadow-gold/30 transition hover:-translate-y-0.5 lg:px-7 lg:py-3.5"
//             >
//               Schedule a consultation
//             </Link>
//             <Link
//               href="/solutions"
//               className="rounded-full border border-border bg-surface/70 px-5 py-2.5 text-sm font-bold backdrop-blur transition-colors hover:border-gold lg:px-7 lg:py-3.5"
//             >
//               Explore solutions
//             </Link>
//           </div>
//         </div>

//         <div className="flex min-h-0 flex-col">

//           {/* Thought cloud while thinking, typed reply afterwards */}
//           <div className="mt-3 flex h-24 w-full shrink-0 items-center justify-center">
//             {mode === "thinking" ? (
//               <div role="status" className="relative flex h-14 w-32 items-center justify-center rounded-full border border-gold/50 bg-surface">
//                 <span aria-hidden className={`${puff} -top-4 left-5 h-10 w-10 border-b-0`} />
//                 <span aria-hidden className={`${puff} -top-6 left-12 h-12 w-12 border-b-0`} />
//                 <span aria-hidden className={`${puff} -bottom-3 right-5 h-3 w-3`} />
//                 <span aria-hidden className={`${puff} -bottom-6 right-2 h-2 w-2`} />
//                 <span className="sr-only">Thinking</span>
//                 {[0, 150, 300].map((delay) => (
//                   <span key={delay} aria-hidden style={{ animationDelay: `${delay}ms` }} className="relative mx-1 h-2.5 w-2.5 animate-bounce rounded-full bg-gold" />
//                 ))}
//               </div>
//             ) : (
//               <div className="max-w-lg rounded-3xl border border-gold/50 bg-surface px-5 py-3 text-sm shadow-xl shadow-gold/20 sm:text-base">
//                 <span className="sr-only" aria-live="polite">{reply}</span>
//                 <span aria-hidden>
//                   {reply.slice(0, typed)}
//                   {typed < reply.length && <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-gold align-middle" />}
//                 </span>
//               </div>
//             )}
//           </div>

//           <Bot mode={mode} />
//         </div>
//       </div>

//       <div className="w-full max-w-2xl shrink-0">
//         <form onSubmit={(e) => { e.preventDefault(); ask(text); }} className="flex items-center gap-2 rounded-full border border-border bg-surface p-2 shadow-2xl shadow-gold/20 transition focus-within:border-gold">
//           <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Describe your problem" placeholder="Ask Acube AI about your problem" className="min-w-0 flex-1 bg-transparent px-4 py-2 outline-none" />
//           <button type="submit" disabled={mode === "thinking"} className="btn-gold rounded-full px-6 py-3 font-bold disabled:opacity-50">
//             Ask
//           </button>
//         </form>
//         <div className="mt-3 hidden flex-wrap justify-center gap-2 sm:flex">
//           {ideas.map((idea) => (
//             <button key={idea.ask} type="button" onClick={() => ask(idea.ask)} className="rounded-full border border-border bg-surface/70 px-4 py-2 text-sm hover:border-gold">
//               {idea.ask}
//             </button>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }