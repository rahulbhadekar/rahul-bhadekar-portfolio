import { useId } from "react";
import { m, useReducedMotion } from "framer-motion";
import { BrainCircuit, Sparkles } from "lucide-react";
const nodes = Array.from({ length: 64 }, (_, i) => {
  const y = 1 - 2 * (i + 0.5) / 64;
  const r = Math.sqrt(1 - y * y);
  const a = i * 2.399963;
  return {
    x: 100 + r * Math.cos(a) * 57,
    y: 90 + y * 57,
    z: r * Math.sin(a),
  };
});
const edges = [];
nodes.forEach((a, i) => {
  nodes.slice(i + 1).forEach((b, j) => {
    const distance = Math.hypot(
      a.x - b.x,
      a.y - b.y,
      (a.z - b.z) * 57
    );
    if (distance < 29) {
      edges.push([i, i + j + 1]);
    }
  });
});
export default function NeuralCoreCard() {
  const reducedMotion = useReducedMotion();
  const uid = useId();
  const glow = `${uid}-glow`;
  const gradient = `${uid}-gradient`;
  return (
    <m.div
      whileHover={reducedMotion ? undefined : {
        scale: 1.035,
        rotateY: -5,
        rotateX: 4,
      }}
      className="relative w-full overflow-hidden rounded-2xl border border-line bg-surface p-3 shadow-2xl"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 50% 35%, color-mix(in srgb, var(--c-blue) 14%, transparent), transparent 75%)",
        boxShadow:
          "0 20px 60px -20px color-mix(in srgb, var(--c-accent) 30%, transparent)",
        transformPerspective: 900,
      }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
      <div className="flex items-center gap-2">
        <div className="rounded-lg border border-accent/20 bg-accent-soft p-2 text-accent">
          <BrainCircuit size={17} />
        </div>
        <div>
          <p className="text-[11px] font-bold text-ink">
            Neural Intelligence
          </p>
          <p className="font-mono text-[8px] tracking-widest text-muted">
            AI ENGINEERING / 01
          </p>
        </div>
      </div>
      <svg
        viewBox="0 0 200 180"
        className="mx-auto w-full max-w-[210px]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={glow}>
            <stop
              stopColor="var(--c-violet)"
              stopOpacity=".32"
            />
            <stop
              offset="1"
              stopColor="var(--c-accent)"
              stopOpacity="0"
            />
          </radialGradient>
          <linearGradient id={gradient}>
            <stop stopColor="var(--c-accent)" />
            <stop offset="1" stopColor="var(--c-violet)" />
          </linearGradient>
        </defs>
        <circle
          cx="100"
          cy="90"
          r="85"
          fill={`url(#${glow})`}
        />
        <m.g
          style={{ transformOrigin: "100px 90px" }}
          animate={reducedMotion ? {} : { rotate: 360 }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[-60, 0, 60].map((angle) => (
            <ellipse
              key={angle}
              cx="100"
              cy="90"
              rx="87"
              ry="29"
              transform={`rotate(${angle} 100 90)`}
              fill="none"
              stroke={`url(#${gradient})`}
              strokeWidth=".7"
              opacity=".5"
            />
          ))}
          <circle cx="187" cy="90" r="3" fill="var(--c-accent)" />
          <circle cx="56" cy="15" r="2" fill="var(--c-violet)" />
        </m.g>
        <m.g
          style={{ transformOrigin: "100px 90px" }}
          animate={reducedMotion ? {} : {
            rotate: [0, 12, 0, -12, 0],
            scaleX: [1, 0.88, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {edges.map(([a, b], i) => (
            <line
              key={i}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
              stroke={`url(#${gradient})`}
              strokeWidth=".6"
              opacity=".32"
            />
          ))}
          {nodes.map((node, i) => (
            <m.circle
              key={i}
              cx={node.x}
              cy={node.y}
              r={1.4 + (node.z + 1) * 0.5}
              fill={i % 3 === 0
                ? "var(--c-violet)"
                : "var(--c-accent)"}
              animate={reducedMotion ? {} : {
                opacity: [0.35, 1, 0.35],
              }}
              transition={{
                duration: 2.5,
                delay: (i % 8) * 0.2,
                repeat: Infinity,
              }}
            />
          ))}
        </m.g>
      </svg>
      <div className="grid grid-cols-2 gap-1.5">
        {[
          ["Python", "Core Language"],
          ["Generative AI", "Intelligence"],
          ["LLM Integration", "Model Interface"],
          ["Prompt Engineering", "Orchestration"],
        ].map(([title, label]) => (
          <div
            key={title}
            className="rounded-lg border border-line bg-surface-2/50 p-2"
          >
            <p className="text-[9px] font-semibold text-ink">
              {title}
            </p>
            <p className="text-[7px] text-muted">
              {label}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-line pt-2">
        <span className="flex items-center gap-1 font-mono text-[8px] text-accent">
          <Sparkles size={10} />
          AI CORE
        </span>
        <span className="font-mono text-[7px] text-muted">
          VISUAL SIMULATION
        </span>
      </div>
    </m.div>
  );
}
