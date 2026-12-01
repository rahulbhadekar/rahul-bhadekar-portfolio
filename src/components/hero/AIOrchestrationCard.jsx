import { m, useReducedMotion } from "framer-motion";
import {
  Workflow,
  Database,
  BrainCircuit,
  Sparkles,
  Layers3,
  Terminal,
} from "lucide-react";
const stages = [
  {
    id: "01",
    title: "Context Acquisition",
    subtitle: "Input & Data",
    icon: Database,
    color: "var(--c-blue)",
  },
  {
    id: "02",
    title: "Intelligence Layer",
    subtitle: "LLM & Prompts",
    icon: BrainCircuit,
    color: "var(--c-violet)",
  },
  {
    id: "03",
    title: "Response Engine",
    subtitle: "AI Generation",
    icon: Sparkles,
    color: "var(--c-accent)",
  },
  {
    id: "04",
    title: "Application Layer",
    subtitle: "Django & REST API",
    icon: Layers3,
    color: "var(--c-emerald)",
  },
];
export default function AIOrchestrationCard() {
  const reducedMotion = useReducedMotion();
  return (
    <m.div
      whileHover={reducedMotion ? undefined : {
        scale: 1.035,
        rotateY: 5,
        rotateX: -4,
      }}
      className="relative w-full overflow-hidden rounded-2xl border border-line bg-surface p-3 shadow-2xl"
      style={{
        transformPerspective: 900,
        backgroundImage:
          "radial-gradient(ellipse at 90% 0%, color-mix(in srgb, var(--c-violet) 18%, transparent), transparent 75%)",
        boxShadow:
          "0 20px 60px -20px color-mix(in srgb, var(--c-violet) 35%, transparent)",
      }}
    >
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--c-violet), var(--c-blue), transparent)",
        }}
      />
      <div className="mb-3 flex items-center gap-2">
        <div
          className="rounded-lg border border-line p-2"
          style={{
            color: "var(--c-violet)",
            background:
              "color-mix(in srgb, var(--c-violet) 12%, transparent)",
          }}
        >
          <Workflow size={17} />
        </div>
        <div>
          <p className="text-[11px] font-bold text-ink">
            AI Orchestration
          </p>
          <p className="font-mono text-[8px] tracking-widest text-muted">
            AI ARCHITECTURE / 02
          </p>
        </div>
      </div>
      <div className="relative">
        {stages.map((stage, index) => {
          const Icon = stage.icon;
          return (
            <div key={stage.id}>
              <m.div
                className="relative flex items-center gap-2 overflow-hidden rounded-lg border border-line bg-surface-2/50 p-2"
                animate={reducedMotion ? {} : {
                  borderColor: [
                    "var(--c-line)",
                    stage.color,
                    "var(--c-line)",
                  ],
                  boxShadow: [
                    "0 0 0 transparent",
                    `0 0 16px color-mix(in srgb, ${stage.color} 22%, transparent)`,
                    "0 0 0 transparent",
                  ],
                }}
                transition={{
                  duration: 2,
                  delay: index * 1.5,
                  repeat: Infinity,
                  repeatDelay: 4,
                }}
              >
                <div
                  className="shrink-0 rounded-md p-1.5"
                  style={{
                    color: stage.color,
                    background:
                      `color-mix(in srgb, ${stage.color} 12%, transparent)`,
                  }}
                >
                  <Icon size={14} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-semibold text-ink">
                    {stage.title}
                  </p>
                  <p className="text-[7px] text-muted">
                    {stage.subtitle}
                  </p>
                </div>
                <span
                  className="font-mono text-[8px]"
                  style={{ color: stage.color }}
                >
                  {stage.id}
                </span>
              </m.div>
              {index < stages.length - 1 && (
                <div className="relative mx-auto h-4 w-px overflow-hidden bg-line">
                  <m.div
                    className="absolute left-0 h-2 w-px"
                    style={{
                      background: stage.color,
                      boxShadow: `0 0 8px ${stage.color}`,
                    }}
                    animate={reducedMotion ? {} : {
                      y: [-8, 18],
                    }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      delay: index * 0.4,
                      ease: "linear",
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-3 overflow-hidden rounded-lg border border-line bg-surface-2/60 p-2">
        <div className="mb-2 flex items-center gap-1">
          <span className="size-1.5 rounded-full bg-coral" />
          <span className="size-1.5 rounded-full bg-amber" />
          <span className="size-1.5 rounded-full bg-emerald" />
          <span className="ml-auto font-mono text-[7px] text-muted">
            workflow.demo
          </span>
        </div>
        {[
          "Initializing AI workflow...",
          "Processing context...",
          "Generating response...",
          "Workflow completed.",
        ].map((line, i) => (
          <m.p
            key={line}
            className="font-mono text-[7px] leading-relaxed"
            style={{
              color: i === 3
                ? "var(--c-emerald)"
                : "var(--c-muted)",
            }}
            animate={reducedMotion ? {} : {
              opacity: [0.3, 1, 1, 0.3],
            }}
            transition={{
              duration: 6,
              delay: i * 1.5,
              repeat: Infinity,
            }}
          >
            {"> "}{line}
          </m.p>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-line pt-2">
        <span
          className="flex items-center gap-1 font-mono text-[8px]"
          style={{ color: "var(--c-violet)" }}
        >
          <Terminal size={10} />
          AI WORKFLOW
        </span>
        <span className="font-mono text-[7px] text-muted">
          SIMULATION
        </span>
      </div>
    </m.div>
  );
}
