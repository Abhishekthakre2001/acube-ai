// "use client";

// import { motion, useReducedMotion } from "framer-motion";
// import Link from "next/link";
// import { Jost } from "next/font/google";
// import { useEffect, useRef, useState } from "react";
// import { ArrowRight, ArrowUpRight, BrainCircuit, ChartNoAxesCombined, Cctv, Workflow } from "lucide-react";

// const jost = Jost({ subsets: ["latin"], weight: ["300", "700"] });
// const words = ["delivers.", "predicts.", "automates.", "scales."];

// const chips = [
//   { icon: BrainCircuit, title: "Enterprise GPT", pos: "left-[5%] bottom-[34%] lg:left-[12%]", float: 5 },
//   { icon: Cctv, title: "Vision AI", pos: "right-[5%] bottom-[40%] lg:right-[12%]", float: 6.5 },
//   { icon: ChartNoAxesCombined, title: "Analytics", pos: "hidden sm:flex left-[16%] bottom-[16%] lg:left-[22%]", float: 5.5 },
//   { icon: Workflow, title: "Automation", pos: "hidden sm:flex right-[16%] bottom-[18%] lg:right-[22%]", float: 7 },
// ];

// const pillars = ["Artificial Intelligence", "Analytics", "Automation", "Product Engineering"];

// /* ---------- The neural orb: a rotating gold network sphere with a cube core ---------- */
// function NeuralOrb({ still }: { still: boolean }) {
//   const ref = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     const canvas = ref.current;
//     const ctx = canvas?.getContext("2d");
//     if (!canvas || !ctx) return;

//     // Points spread evenly over a sphere
//     const N = 170;
//     const pts = Array.from({ length: N }, (_, i) => {
//       const y = 1 - (2 * (i + 0.5)) / N;
//       const r = Math.sqrt(1 - y * y);
//       const a = Math.PI * (3 - Math.sqrt(5)) * i;
//       return [Math.cos(a) * r, y, Math.sin(a) * r];
//     });
//     // Connect neighbours
//     const links: number[][] = [];
//     for (let i = 0; i < N; i++)
//       for (let j = i + 1; j < N; j++)
//         if (Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1], pts[i][2] - pts[j][2]) < 0.36) links.push([i, j]);
//     // Glowing data packets that travel along the links
//     const pulses = Array.from({ length: 16 }, () => ({ link: Math.floor(Math.random() * links.length), t: Math.random(), speed: 0.004 + Math.random() * 0.008, temp: false }));
//     // Cube core
//     const verts = [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x * 0.3, y * 0.3, z * 0.3])));
//     const edges = verts.flatMap((a, i) => verts.map((b, j) => [i, j, Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2])]).filter(([i2, j2, d]) => j2 > i2 && Math.abs(d - 0.6) < 0.01));

//     let size = 0, frame = 0, visible = true, start = 0;
//     let mx = 0, my = 0, tx = 0, ty = 0;
//     const ripples: number[] = [];
//     const root = document.documentElement;

//     const spin = (p: number[], yaw: number, pitch: number) => {
//       const x1 = p[0] * Math.cos(yaw) + p[2] * Math.sin(yaw);
//       const z1 = -p[0] * Math.sin(yaw) + p[2] * Math.cos(yaw);
//       return [x1, p[1] * Math.cos(pitch) - z1 * Math.sin(pitch), p[1] * Math.sin(pitch) + z1 * Math.cos(pitch)];
//     };

//     const draw = (time: number) => {
//       const dark = root.classList.contains("dark");
//       // Colours for each theme
//       const line = dark ? "233,189,58" : "150,105,0";
//       const node = dark ? "251,232,90" : "138,97,0";
//       const edge = dark ? "rgba(255,248,184,0.95)" : "#8a6100";
//       const core = dark ? "#fffbe0" : "#5c4000";
//       if (!start) start = time;
//       // Build-up: the sphere grows from the centre on load
//       const born = still ? 1 : Math.min(1, (time - start) / 1800);
//       const grow = 1 - Math.pow(1 - born, 3);
//       mx += (tx - mx) * 0.05;
//       my += (ty - my) * 0.05;
//       const yaw = still ? 0.7 : time * 0.00016 + mx * 0.9;
//       const pitch = 0.3 + my * 0.5;
//       const R = size * 0.34 * grow;
//       const c = size / 2;
//       const proj = (p: number[]) => {
//         const k = 3 / (3 - p[2]);
//         return [c + p[0] * R * k, c + p[1] * R * k, p[2]];
//       };

//       ctx.clearRect(0, 0, size, size);
//       const glow = ctx.createRadialGradient(c, c, 0, c, c, R * 1.5);
//       glow.addColorStop(0, dark ? "rgba(251,232,90,0.34)" : "rgba(233,189,58,0.38)");
//       glow.addColorStop(0.5, "rgba(233,189,58,0.12)");
//       glow.addColorStop(1, "rgba(233,189,58,0)");
//       ctx.fillStyle = glow;
//       ctx.fillRect(0, 0, size, size);
//       ctx.globalAlpha = born;

//       const P = pts.map((p) => proj(spin(p, yaw, pitch)));
//       ctx.lineWidth = 1;
//       links.forEach(([a, b]) => {
//         ctx.strokeStyle = `rgba(${line},${0.07 + 0.36 * ((P[a][2] + P[b][2]) / 2 + 1) / 2})`;
//         ctx.beginPath();
//         ctx.moveTo(P[a][0], P[a][1]);
//         ctx.lineTo(P[b][0], P[b][1]);
//         ctx.stroke();
//       });
//       P.forEach((p) => {
//         const depth = (p[2] + 1) / 2;
//         ctx.fillStyle = `rgba(${node},${0.3 + 0.7 * depth})`;
//         ctx.beginPath();
//         ctx.arc(p[0], p[1], 0.8 + 1.9 * depth, 0, 6.3);
//         ctx.fill();
//       });

//       pulses.forEach((pl) => {
//         if (!still) pl.t += pl.speed;
//         if (pl.t > 1) {
//           if (pl.temp) return;
//           Object.assign(pl, { t: 0, link: Math.floor(Math.random() * links.length) });
//         }
//         const [a, b] = links[pl.link];
//         const x = P[a][0] + (P[b][0] - P[a][0]) * pl.t;
//         const y = P[a][1] + (P[b][1] - P[a][1]) * pl.t;
//         ctx.fillStyle = "rgba(233,189,58,0.3)";
//         ctx.beginPath();
//         ctx.arc(x, y, 7, 0, 6.3);
//         ctx.fill();
//         ctx.fillStyle = core;
//         ctx.beginPath();
//         ctx.arc(x, y, 2.6, 0, 6.3);
//         ctx.fill();
//       });

//       // Glass cube in the centre, spinning the other way
//       const V = verts.map((v) => proj(spin(v, still ? 0.5 : -time * 0.0004, still ? 0.4 : time * 0.0003)));
//       ctx.strokeStyle = edge;
//       ctx.lineWidth = 1.6;
//       edges.forEach(([a, b]) => {
//         ctx.beginPath();
//         ctx.moveTo(V[a][0], V[a][1]);
//         ctx.lineTo(V[b][0], V[b][1]);
//         ctx.stroke();
//       });
//       ctx.fillStyle = core;
//       V.forEach((v) => {
//         ctx.beginPath();
//         ctx.arc(v[0], v[1], 3, 0, 6.3);
//         ctx.fill();
//       });

//       // Shockwave rings from a tap on the orb
//       for (let i = ripples.length - 1; i >= 0; i--) {
//         const k = (time - ripples[i]) / 1300;
//         if (k > 1) { ripples.splice(i, 1); continue; }
//         ctx.strokeStyle = `rgba(${line},${0.6 * (1 - k)})`;
//         ctx.lineWidth = 2;
//         ctx.beginPath();
//         ctx.arc(c, c, R * (0.3 + 1.5 * k), 0, 6.3);
//         ctx.stroke();
//       }
//       pulses.forEach((p) => { if (p.temp && p.t > 1) pulses.splice(pulses.indexOf(p), 1); });
//       ctx.globalAlpha = 1;

//       if (!still && visible) frame = requestAnimationFrame(draw);
//     };

//     // Tap the orb: a shockwave and a burst of data packets
//     const burst = () => {
//       ripples.push(performance.now());
//       for (let i = 0; i < 14; i++) pulses.push({ link: Math.floor(Math.random() * links.length), t: 0, speed: 0.02 + Math.random() * 0.02, temp: true });
//       if (still) frame = requestAnimationFrame(draw);
//     };
//     canvas.addEventListener("pointerdown", burst);
//     // Redraw when the theme is switched
//     const themeWatch = new MutationObserver(() => { if (still) frame = requestAnimationFrame(draw); });
//     themeWatch.observe(root, { attributes: true, attributeFilter: ["class"] });

//     const resize = () => {
//       const scale = Math.min(window.devicePixelRatio || 1, 2);
//       size = canvas.offsetWidth;
//       canvas.width = canvas.height = size * scale;
//       ctx.setTransform(scale, 0, 0, scale, 0, 0);
//       cancelAnimationFrame(frame);
//       if (visible) frame = requestAnimationFrame(draw);
//     };
//     const move = (e: PointerEvent) => {
//       const r = canvas.getBoundingClientRect();
//       tx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / window.innerWidth * 2));
//       ty = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / window.innerHeight * 2));
//     };

//     resize();
//     const observer = new IntersectionObserver(([entry]) => {
//       visible = entry.isIntersecting;
//       cancelAnimationFrame(frame);
//       if (visible) frame = requestAnimationFrame(draw);
//     });
//     observer.observe(canvas);
//     window.addEventListener("resize", resize);
//     window.addEventListener("pointermove", move);
//     return () => {
//       cancelAnimationFrame(frame);
//       observer.disconnect();
//       themeWatch.disconnect();
//       canvas.removeEventListener("pointerdown", burst);
//       window.removeEventListener("resize", resize);
//       window.removeEventListener("pointermove", move);
//     };
//   }, [still]);

//   return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full cursor-pointer" />;
// }

// function useTyping(still: boolean) {
//   const [index, setIndex] = useState(0);
//   const [length, setLength] = useState(0);
//   const [deleting, setDeleting] = useState(false);
//   const word = words[index];

//   useEffect(() => {
//     if (still) return;
//     const full = !deleting && length === word.length;
//     const timer = setTimeout(() => {
//       if (full) setDeleting(true);
//       else if (deleting && length === 0) {
//         setDeleting(false);
//         setIndex((i) => (i + 1) % words.length);
//       } else setLength((n) => n + (deleting ? -1 : 1));
//     }, full ? 1600 : deleting ? 45 : 95);
//     return () => clearTimeout(timer);
//   }, [length, deleting, word, still]);

//   return still ? words[0] : word.slice(0, length);
// }

// export default function Hero() {
//   const still = !!useReducedMotion();
//   const typed = useTyping(still);

//   const rise = (delay: number) => ({
//     initial: still ? false : { opacity: 0, y: 24 },
//     animate: { opacity: 1, y: 0 },
//     transition: { duration: 0.7, delay },
//   });

//   return (
//     <section className="relative isolate flex min-h-[calc(100svh-85px)] flex-col overflow-hidden">
//       <div className="hero-grid pointer-events-none absolute inset-0 -z-10" />
//       <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[900px] max-w-full -translate-x-1/2 rounded-full bg-gold/20 blur-[140px]" />

//       {/* Orb rising from the bottom edge like a horizon */}
//       <motion.div
//         initial={still ? false : { opacity: 0, y: 80 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1.4, ease: "easeOut" }}
//         className="absolute -bottom-[55%] left-1/2 -z-[5] aspect-square w-[max(130vw,520px)] max-w-[1000px] -translate-x-1/2"
//       >
//         <svg aria-hidden viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
//           <motion.g style={{ originX: "50px", originY: "50px" }} animate={still ? {} : { rotate: 360 }} transition={{ duration: 90, repeat: Infinity, ease: "linear" }}>
//             <circle cx="50" cy="50" r="48" fill="none" stroke="#b08000" strokeOpacity="0.4" strokeWidth="0.15" strokeDasharray="0.6 1.6" />
//             <polygon points="50,3 90.7,26.5 90.7,73.5 50,97 9.3,73.5 9.3,26.5" fill="none" stroke="#b08000" strokeOpacity="0.35" strokeWidth="0.15" />
//           </motion.g>
//           <motion.g style={{ originX: "50px", originY: "50px" }} animate={still ? {} : { rotate: -360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}>
//             <circle cx="50" cy="50" r="43" fill="none" stroke="#b08000" strokeOpacity="0.3" strokeWidth="0.15" />
//             <circle cx="50" cy="7" r="0.7" fill="#e9bd3a" />
//             <circle cx="93" cy="50" r="0.5" fill="#e9bd3a" />
//             <circle cx="20" cy="80" r="0.6" fill="#e9bd3a" />
//           </motion.g>
//         </svg>
//         <NeuralOrb still={still} />
//       </motion.div>

//       {/* Floating labels */}
//       <ul aria-hidden className="pointer-events-none absolute inset-0 -z-[1]">
//         {chips.map(({ icon: Icon, title, pos, float }, i) => (
//           <motion.li
//             key={title}
//             initial={still ? false : { opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1, y: still ? 0 : [0, -10, 0] }}
//             transition={{ opacity: { delay: 1 + i * 0.15 }, scale: { delay: 1 + i * 0.15 }, y: { duration: float, repeat: Infinity, ease: "easeInOut" } }}
//             className={`absolute flex items-center gap-2.5 rounded-2xl border border-border bg-surface/75 p-2.5 shadow-xl shadow-gold/20 backdrop-blur-md ${pos}`}
//           >
//             <span className="btn-gold flex h-9 w-8 shrink-0 items-center justify-center [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]">
//               <Icon size={16} />
//             </span>
//             <span className="pr-2 text-xs font-bold sm:text-sm">{title}</span>
//           </motion.li>
//         ))}
//       </ul>

//       {/* Centered content */}
//       <div className="container-main pointer-events-none flex flex-1 flex-col items-center justify-center pb-[240px] pt-14 text-center sm:pb-[300px] sm:pt-20">
//         <motion.p {...rise(0)} className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-surface/70 px-4 py-2 text-xs font-semibold text-accent backdrop-blur">
//           <span className="relative flex h-2 w-2">
//             <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
//             <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
//           </span>
//           Engineering the intelligent future
//         </motion.p>

//         <motion.h1 {...rise(0.1)} className={`${jost.className} max-w-5xl text-balance text-[clamp(2.3rem,8.5vw,5.75rem)] leading-[1.08] tracking-tight`}>
//           <span className="sr-only">Intelligence that transforms. Technology that delivers.</span>
//           <span aria-hidden>
//             <span className="font-light">Intelligence that </span>
//             <span className="font-bold">transforms.</span>
//             <span className="mt-1 block min-h-[1.15em] whitespace-nowrap">
//               <span className="font-light">Technology that </span>
//               <span className="bg-gradient-to-r from-[var(--gradient-from)] via-[var(--gradient-via)] to-[var(--gradient-to)] bg-clip-text font-bold text-transparent">{typed}</span>
//               <motion.span
//                 animate={still ? {} : { opacity: [1, 0, 1] }}
//                 transition={{ duration: 0.9, repeat: Infinity }}
//                 className="ml-1 inline-block h-[0.8em] w-[3px] translate-y-[0.08em] bg-gold"
//               />
//             </span>
//           </span>
//         </motion.h1>

//         <motion.p {...rise(0.25)} className="mt-6 max-w-xl text-lg leading-8 text-muted sm:text-xl">
//           AI, analytics and automation, engineered for the enterprise.
//         </motion.p>

//         <motion.div {...rise(0.4)} className="pointer-events-auto mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
//           <Link href="/solutions" className="btn-gold group relative flex items-center justify-center gap-3 overflow-hidden rounded-full px-8 py-4 shadow-[0_10px_40px_rgba(233,189,58,0.4)] transition hover:-translate-y-1">
//             <span aria-hidden className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/50 transition-all duration-700 group-hover:left-[130%]" />
//             Explore Solutions <ArrowRight size={18} className="transition group-hover:translate-x-1" />
//           </Link>
//           <Link href="/contact" className="flex items-center justify-center gap-2 rounded-full border border-border bg-surface/70 px-8 py-4 font-semibold backdrop-blur transition hover:border-gold">
//             Schedule Consultation <ArrowUpRight size={17} />
//           </Link>
//         </motion.div>
//       </div>

//       {/* Full-width capability bar */}
//       <div className="absolute inset-x-0 bottom-0 border-t border-border bg-surface/60 backdrop-blur-xl">
//         <ul className="container-main grid grid-cols-2 gap-y-3 py-5 text-xs font-semibold sm:text-sm md:flex md:justify-between">
//           {pillars.map((p) => (
//             <li key={p} className="flex items-center justify-center gap-3">
//               <span aria-hidden className="h-3.5 w-3 bg-gold [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]" />
//               {p}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </section>
//   );
// }
"use client";

import Link from "next/link";
import { Manrope, Sora } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const sora = Sora({ subsets: ["latin"], weight: ["200", "500"] });
const manrope = Manrope({ subsets: ["latin"] });

type Mode = "idle" | "thinking" | "answer";

const ideas = [
  { match: /find|search|answer|document|knowledge|support/i, ask: "Our teams can’t find answers", plan: "A private enterprise GPT that answers from your own documents." },
  { match: /defect|quality|inspect|camera|safety/i, ask: "Defects slip past inspection", plan: "Vision AI that checks each item on the line and flags faults." },
  { match: /report|data|analytic|dashboard|forecast/i, ask: "Reports take days to build", plan: "Automated pipelines feeding one live analytics view." },
];

function Bot({ mode }: { mode: Mode }) {
  const host = useRef<HTMLDivElement>(null);
  const state = useRef(mode);
  state.current = mode;

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // no WebGL: the text side still works
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = env.texture;
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    camera.position.set(0, -0.05, 10.3);

    const rim = new THREE.DirectionalLight("#e9bd3a", 3.5);
    rim.position.set(-4, 2, -2);
    const warm = new THREE.DirectionalLight("#fff3c4", 1.5);
    warm.position.set(4, 1, 2);
    scene.add(rim, warm);

    const pearl = new THREE.MeshPhysicalMaterial({ color: "#f2eee4", roughness: 0.28, metalness: 0.15, clearcoat: 1, envMapIntensity: 0.7 });
    const glass = new THREE.MeshPhysicalMaterial({ color: "#0a0804", roughness: 0.06, metalness: 0.6, clearcoat: 1 });
    const chrome = new THREE.MeshStandardMaterial({ color: "#d4a52c", roughness: 0.22, metalness: 1 });
    const light = new THREE.MeshBasicMaterial({ color: "#fbe85a", toneMapped: false });

    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D, x = 0, y = 0, z = 0) => {
      const o = new THREE.Mesh(g, m);
      o.position.set(x, y, z);
      parent.add(o);
      return o;
    };

    const bot = new THREE.Group();
    scene.add(bot);
    const group = (parent: THREE.Object3D, x: number, y: number, z = 0) => {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      parent.add(g);
      return g;
    };
    const ball = (r: number) => new THREE.SphereGeometry(r, 40, 40);
    const tube = (r: number, l: number) => new THREE.CapsuleGeometry(r, l, 8, 24);

    // Head
    const head = group(bot, 0, 1.7);
    head.scale.setScalar(0.7);
    const skull = group(head, 0, 0);
    skull.scale.set(1.14, 0.98, 1);
    mesh(ball(1), pearl, skull);
    mesh(new THREE.SphereGeometry(1.015, 64, 32, Math.PI / 2 - 1.05, 2.1, Math.PI / 2 - 0.55, 1.08), glass, skull);
    const eyes = [-0.34, 0.34].map((x) => {
      const eye = mesh(tube(0.085, 0.13), light, head, x, 0.03, 1.02);
      eye.rotation.y = x * 0.8;
      return eye;
    });
    [-1, 1].forEach((s) => {
      mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 48), chrome, head, s * 1.17).rotation.z = Math.PI / 2;
      mesh(new THREE.TorusGeometry(0.22, 0.022, 12, 48), light, head, s * 1.28).rotation.y = Math.PI / 2;
    });

    // Body: neck, chest, waist and hips
    mesh(new THREE.CylinderGeometry(0.17, 0.22, 0.35, 32), chrome, bot, 0, 1.0);
    mesh(ball(1), pearl, bot, 0, 0.38).scale.set(0.76, 0.66, 0.5);
    mesh(new THREE.CylinderGeometry(0.34, 0.3, 0.55, 32), chrome, bot, 0, -0.3);
    mesh(ball(1), pearl, bot, 0, -0.68).scale.set(0.52, 0.3, 0.4);
    const core = mesh(new THREE.BoxGeometry(0.17, 0.17, 0.17), light, bot, 0, 0.45, 0.55);

    // Arms with hands. s = -1 is the left of the screen, 1 the right
    const arms = [-1, 1].map((s) => {
      const shoulder = group(bot, s * 0.88, 0.66);
      mesh(ball(0.21), chrome, shoulder);
      mesh(tube(0.15, 0.42), pearl, shoulder, 0, -0.38);
      const elbow = group(shoulder, 0, -0.73);
      mesh(ball(0.13), chrome, elbow);
      mesh(tube(0.14, 0.38), pearl, elbow, 0, -0.34);
      const hand = group(elbow, 0, -0.68);
      mesh(ball(0.09), chrome, hand);
      mesh(ball(0.15), pearl, hand, 0, -0.13).scale.set(1, 1.1, 0.6);
      [-0.09, 0, 0.09].forEach((x) => mesh(tube(0.035, 0.13), chrome, hand, x, -0.33));
      mesh(tube(0.04, 0.09), chrome, hand, -s * 0.16, -0.17).rotation.z = -s * 0.7;
      return { s, shoulder, elbow };
    });

    // Legs with feet
    const legs = [-1, 1].map((s) => {
      const hip = group(bot, s * 0.3, -0.8);
      mesh(ball(0.17), chrome, hip);
      mesh(tube(0.19, 0.42), pearl, hip, 0, -0.38);
      const knee = group(hip, 0, -0.76);
      mesh(ball(0.14), chrome, knee);
      mesh(tube(0.17, 0.42), pearl, knee, 0, -0.38);
      mesh(ball(1), pearl, knee, 0, -0.82, 0.1).scale.set(0.24, 0.15, 0.4);
      return { s, hip, knee };
    });

    // Floor shadow and the halo of thought around the head
    const shade = new THREE.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.35 });
    const floor = mesh(new THREE.CircleGeometry(1, 48), shade, scene, 0, -2.55);
    floor.rotation.x = -Math.PI / 2 + 0.18;
    floor.scale.set(1.2, 0.55, 1);
    const halo = group(bot, 0, 1.8);
    halo.rotation.x = 0.32;
    const bit = new THREE.BoxGeometry(0.06, 0.06, 0.06);
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      mesh(bit, chrome, halo, Math.cos(a) * 1.25, 0, Math.sin(a) * 1.25).rotation.set(a, a, 0);
    }

    let px = 0, py = 0, frame = 0, last = 0, visible = true;

    let born = 0;
    const draw = (ms: number) => {
      born ||= ms;
      const age = still ? 10 : (ms - born) / 1000;
      const t = still ? 0 : ms / 1000;
      const dt = Math.min((ms - last) / 1000, 0.05);
      last = ms;
      const m = state.current;
      const walking = age < 2;
      const waving = m === "idle" && !walking && (age < 4.5 || t % 9 < 2);
      const ease = (o: THREE.Object3D, x: number, y: number, z: number) => {
        const k = still ? 1 : 0.09;
        o.rotation.x += (x - o.rotation.x) * k;
        o.rotation.y += (y - o.rotation.y) * k;
        o.rotation.z += (z - o.rotation.z) * k;
      };

      // Walks in from the side, then faces the visitor
      bot.position.x = walking ? 3.5 * Math.pow(1 - age / 2, 2) : 0;
      bot.position.y = walking ? Math.abs(Math.sin(age * 7)) * 0.08 : Math.sin(t * 1.4) * 0.025;
      ease(bot, 0, walking ? -0.9 : px * 0.15, 0);
      floor.position.x = bot.position.x;

      if (m === "thinking") ease(head, -0.15, 0.2, 0.1);
      else ease(head, py * 0.2, px * 0.4, 0);

      // Arm poses: [shoulder x, shoulder z, elbow x, elbow z]
      arms.forEach(({ s, shoulder, elbow }) => {
        let p = [0, s * 0.16, -0.2, 0];
        if (walking) p = [s * Math.sin(age * 7) * 0.5, s * 0.16, -0.4, 0];
        else if (s === 1 && waving) p = [0, 1.9, 0, 1 + Math.sin(t * 9) * 0.4];
        else if (s === 1 && m === "thinking") p = [-0.5, -0.15, -2.2, -0.6];
        else if (s === -1 && m === "answer") p = [-0.3, -0.6, -1.2, -0.35];
        ease(shoulder, p[0], 0, p[1]);
        ease(elbow, p[2], 0, p[3]);
      });
      legs.forEach(({ s, hip, knee }) => {
        const swing = walking ? -s * Math.sin(age * 7) * 0.55 : 0;
        ease(hip, swing, 0, s * 0.03);
        ease(knee, walking ? Math.max(0, swing) * 1.2 : 0, 0, 0);
      });

      const blink = !still && t % 4.2 < 0.12 ? 0.1 : m === "thinking" ? 0.45 : 1;
      eyes.forEach((e) => (e.scale.y = blink));
      if (!still) halo.rotation.y += dt * 2.5;
      halo.visible = m === "thinking";
      core.rotation.set(t * 0.7, t * 0.9, 0);
      renderer.render(scene, camera);
      if (visible) frame = requestAnimationFrame(draw);
    };

    const restart = () => {
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    };
    const sized = new ResizeObserver(() => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      restart();
    });
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    const move = (e: PointerEvent) => {
      px = (e.clientX / window.innerWidth) * 2 - 1;
      py = (e.clientY / window.innerHeight) * 2 - 1;
    };
    sized.observe(el);
    seen.observe(el);
    window.addEventListener("pointermove", move);

    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", move);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      [pearl, glass, chrome, light, shade].forEach((m) => m.dispose());
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} aria-hidden className="relative min-h-0 w-full flex-1 [&>canvas]:absolute [&>canvas]:inset-0" />;
}

export default function AcubeBotHero() {
  const [query, setQuery] = useState({ problem: "", id: 0 });
  const [text, setText] = useState("");
  const [mode, setMode] = useState<Mode>("idle");
  const [typed, setTyped] = useState(0);

  const found = ideas.find((idea) => idea.match.test(query.problem));
  const reply =
    mode !== "answer" ? "Hi, I’m the Acube AI assistant. What problem can we solve for you?"
      : found ? found.plan
        : "That one deserves a closer look. Book a consultation and our team will map a solution with you.";

  const ask = (problem: string) => {
    if (!problem.trim()) return;
    setText(problem);
    setMode("thinking");
    setQuery((q) => ({ problem, id: q.id + 1 }));
  };

  useEffect(() => {
    if (!query.id) return;
    const timer = setTimeout(() => setMode("answer"), 2200);
    return () => clearTimeout(timer);
  }, [query]);

  // Types the greeting and each answer one letter at a time
  useEffect(() => {
    if (mode === "thinking") return setTyped(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setTyped(reply.length);
    setTyped(0);
    const timer = setInterval(() => {
      setTyped((n) => {
        if (n >= reply.length) clearInterval(timer);
        return n + 1;
      });
    }, 28);
    return () => clearInterval(timer);
  }, [reply, mode]);

  const puff = "absolute rounded-full border border-gold/50 bg-surface";

  const rotating = ["DESIGN", "DEVELOP", "DEPLOY", "SCALE", "MAINTAIN", "REPEAT"];

  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((n) => (n + 1) % rotating.length), 2000);
    return () => clearInterval(timer);
  }, []);

  const previous = (active + rotating.length - 1) % rotating.length;

  return (
    <section className={`${manrope.className} relative isolate flex h-[calc(100svh-85px)] max-h-screen flex-col items-center overflow-hidden px-5 py-4 text-center`}>
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[420px] w-[700px] max-w-full -translate-x-1/2 rounded-full bg-gold/20 blur-[140px]" />

      <div className="grid min-h-0 w-full max-w-7xl flex-1 grid-rows-[auto_minmax(0,1fr)] gap-2 lg:grid-cols-2 lg:grid-rows-[minmax(0,1fr)] lg:gap-10">
        <div className="flex flex-col items-center text-center lg:items-start lg:self-center lg:text-left">
          <h1 className={`${sora.className} tracking-tight`}>
            <span className="edu-hand block text-5xl font-extralight leading-snug">
              Bring us the problem.
              <br />
              Acube AI thinks it through.
            </span>

            <span className="sr-only">Design, develop, deploy, scale, maintain, repeat.</span>

            <span
              aria-hidden="true"
              className="mt-2 grid overflow-hidden text-[clamp(2.5rem,min(6.5vw,11svh),5.5rem)] font-medium leading-[1.2] lg:mt-5"
            >
              {rotating.map((word, n) => (
                <span
                  key={word}
                  className={`col-start-1 row-start-1 bg-gradient-to-r from-[var(--gradient-from)] via-[var(--gradient-via)] to-[var(--gradient-to)] bg-clip-text text-transparent transition duration-500 ease-out ${n === active
                    ? "translate-y-0 opacity-100"
                    : n === previous
                      ? "-translate-y-full opacity-0"
                      : "translate-y-full opacity-0"
                    }`}
                >
                  {word}
                </span>
              ))}
            </span>
          </h1>

          <div aria-hidden="true" className="mt-2 flex w-48 gap-1.5 lg:w-80">
            {rotating.map((word, n) => (
              <span
                key={word}
                className={`h-1 flex-1 rounded-full transition-colors duration-500 ${n <= active ? "bg-gold" : "bg-gold/20"}`}
              />
            ))}
          </div>

          <p className="mt-7 hidden max-w-md text-lg leading-8 text-muted lg:block">
            We design and build AI, analytics and automation software for enterprises.
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-3 lg:mt-8 lg:justify-start">
            <Link
              href="/contact"
              className="btn-gold rounded-full px-5 py-2.5 text-sm font-bold shadow-lg shadow-gold/30 transition hover:-translate-y-0.5 lg:px-7 lg:py-3.5"
            >
              Schedule a consultation
            </Link>
            <Link
              href="/solutions"
              className="rounded-full border border-border bg-surface/70 px-5 py-2.5 text-sm font-bold backdrop-blur transition-colors hover:border-gold lg:px-7 lg:py-3.5"
            >
              Explore solutions
            </Link>
          </div>
        </div>

        <div className="flex min-h-0 flex-col">

          {/* Thought cloud while thinking, typed reply afterwards */}
          <div className="mt-3 flex h-24 w-full shrink-0 items-center justify-center">
            {mode === "thinking" ? (
              <div role="status" className="relative flex h-14 w-32 items-center justify-center rounded-full border border-gold/50 bg-surface">
                <span aria-hidden className={`${puff} -top-4 left-5 h-10 w-10 border-b-0`} />
                <span aria-hidden className={`${puff} -top-6 left-12 h-12 w-12 border-b-0`} />
                <span aria-hidden className={`${puff} -bottom-3 right-5 h-3 w-3`} />
                <span aria-hidden className={`${puff} -bottom-6 right-2 h-2 w-2`} />
                <span className="sr-only">Thinking</span>
                {[0, 150, 300].map((delay) => (
                  <span key={delay} aria-hidden style={{ animationDelay: `${delay}ms` }} className="relative mx-1 h-2.5 w-2.5 animate-bounce rounded-full bg-gold" />
                ))}
              </div>
            ) : (
              <div className="max-w-lg rounded-3xl border border-gold/50 bg-surface px-5 py-3 text-sm shadow-xl shadow-gold/20 sm:text-base">
                <span className="sr-only" aria-live="polite">{reply}</span>
                <span aria-hidden>
                  {reply.slice(0, typed)}
                  {typed < reply.length && <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-gold align-middle" />}
                </span>
              </div>
            )}
          </div>

          <Bot mode={mode} />
        </div>
      </div>

      <div className="w-full max-w-2xl shrink-0">
        <form onSubmit={(e) => { e.preventDefault(); ask(text); }} className="flex items-center gap-2 rounded-full border border-border bg-surface p-2 shadow-2xl shadow-gold/20 transition focus-within:border-gold">
          <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Describe your problem" placeholder="Ask Acube AI about your problem" className="min-w-0 flex-1 bg-transparent px-4 py-2 outline-none" />
          <button type="submit" disabled={mode === "thinking"} className="btn-gold rounded-full px-6 py-3 font-bold disabled:opacity-50">
            Ask
          </button>
        </form>
        <div className="mt-3 hidden flex-wrap justify-center gap-2 sm:flex">
          {ideas.map((idea) => (
            <button key={idea.ask} type="button" onClick={() => ask(idea.ask)} className="rounded-full border border-border bg-surface/70 px-4 py-2 text-sm hover:border-gold">
              {idea.ask}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}