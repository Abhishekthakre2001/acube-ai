import { ChartColumn, Layers } from "lucide-react";
import { GrOracle } from "react-icons/gr";
import { SiDocker, SiFlutter, SiKubernetes, SiLangchain, SiLaravel, SiMeta, SiNvidia, SiPostgresql, SiPython, SiQwen, SiRedis, SiSap } from "react-icons/si";
import { VscAzure, VscOpenai } from "react-icons/vsc";

// Power BI and Fabric use general icons; Llama uses the Meta mark
const rows = [
  [
    { name: "Microsoft Azure", icon: VscAzure, color: "#0089d6" },
    { name: "NVIDIA", icon: SiNvidia, color: "#76b900" },
    { name: "Power BI", icon: ChartColumn, color: "#d99e00" },
    { name: "Microsoft Fabric", icon: Layers, color: "#0f9d8a" },
    { name: "Python", icon: SiPython, color: "#3776ab" },
    { name: "Flutter", icon: SiFlutter, color: "#0f8fd6" },
    { name: "Laravel", icon: SiLaravel, color: "#ff2d20" },
    { name: "Docker", icon: SiDocker, color: "#2496ed" },
    { name: "Kubernetes", icon: SiKubernetes, color: "#326ce5" },
  ],
  [
    { name: "OpenAI", icon: VscOpenai, color: "currentColor" },
    { name: "Llama", icon: SiMeta, color: "#0081fb" },
    { name: "Qwen", icon: SiQwen, color: "#7b5cf0" },
    { name: "LangChain", icon: SiLangchain, color: "#2f8f83" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4f86b5" },
    { name: "Redis", icon: SiRedis, color: "#dc382d" },
    { name: "SAP", icon: SiSap, color: "#0faaff" },
    { name: "Oracle", icon: GrOracle, color: "#f80000" },
  ],
];

export default function TechEcosystem() {
  return (
    <section className="section-padding overflow-hidden" aria-labelledby="ecosystem">
      <div className="container-main text-center">
        <p className="text-sm font-bold text-accent">TECHNOLOGY ECOSYSTEM</p>
        <h2 id="ecosystem" className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
          Enterprise <span className="gradient-text">Technology Ecosystem</span>
        </h2>
        <p className="mt-5 leading-8 text-muted">Interoperable tools selected for security, scale and fit.</p>
      </div>

      <div className="mt-12 space-y-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        {rows.map((tools, row) => (
          <div key={row} className="tech-row flex w-max ">
            {/* The list is repeated so the loop has no gap */}
            {[0, 1, 2, 3].map((copy) => (
              <ul key={copy} aria-hidden={copy > 0} className={`flex shrink-0 gap-4 py-1 pr-4 ${copy > 0 ? "tech-copy" : ""}`}>
                {tools.map(({ name, icon: Icon, color }) => (
                  <li key={name} className="group flex items-center gap-3 whitespace-nowrap rounded-2xl border border-border bg-surface-secondary px-4 py-3 text-sm font-bold transition hover:border-gold hover:shadow-lg hover:shadow-gold/20 sm:px-6 sm:py-4 sm:text-lg">
                    <span className="flex h-13 w-13 items-center justify-center rounded-xl bg-surface transition-transform duration-300 group-hover:scale-110">
                      <Icon aria-hidden size={40} style={{ color }} />
                    </span>
                    {name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>

      <style>{`
        .tech-row { animation: tech-scroll 40s linear infinite; }
        .tech-row:nth-child(2) { animation-direction: reverse; }
        .tech-row:hover { animation-play-state: paused; }
        @keyframes tech-scroll { to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) {
          .tech-row { animation: none !important; width: 100%; }
          .tech-row ul { flex-wrap: wrap; flex-shrink: 1; justify-content: center; padding-inline: 16px; }
          .tech-row .tech-copy { display: none; }
        }
      `}</style>
    </section>
  );
}