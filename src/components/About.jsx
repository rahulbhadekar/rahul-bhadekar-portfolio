import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { experience, projects, education } from "../data/portfolio.js";
import CountUp from "./about/CountUp.jsx";
import { useEffect, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Workflow,
  Layers,
  Terminal,
  Sparkles,
  Braces,
  ArrowUpRight,
} from "lucide-react";
import { about } from "../data/portfolio.js";
import Section, { Reveal } from "./Section.jsx";
const styles = `
.ab-intro {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  align-items: start;
  gap: clamp(25px, 5vw, 70px);
}
.ab-copy {
  color: var(--c-muted);
  font-size: clamp(15px, 1.4vw, 18px);
  line-height: 1.9;
}
.ab-copy p + p {
  margin-top: 17px;
}
.ab-lead {
  font-weight: 650;
  color: var(--c-ink);
}
.ab-terminal {
  margin-top: 25px;
  overflow: hidden;
  border: 1px solid var(--c-line);
  border-radius: 14px;
  background: var(--c-surface);
}
.ab-window {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--c-line);
  background: var(--c-surface-2);
}
.ab-window i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}
.ab-window i:nth-child(1) {
  background: var(--c-coral);
}
.ab-window i:nth-child(2) {
  background: var(--c-amber);
}
.ab-window i:nth-child(3) {
  background: var(--c-emerald);
}
.ab-window span {
  margin-left: auto;
  color: var(--c-muted);
  font-family: monospace;
  font-size: 10px;
}
.ab-terminal-body {
  padding: 20px;
  font-family: monospace;
  font-size: 12px;
  line-height: 1.9;
  min-height: 94px;
}
.ab-command {
  color: var(--c-muted);
}
.ab-output {
  margin-top: 6px;
  color: var(--c-accent);
}
.ab-cursor {
  display: inline-block;
  width: 7px;
  height: 13px;
  margin-left: 3px;
  vertical-align: middle;
  background: var(--c-accent);
  animation: ab-blink 1s infinite;
}
.ab-profile {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border: 1px solid var(--c-line);
  border-radius: 20px;
  background: linear-gradient(
    145deg,
    var(--c-surface),
    var(--c-surface-2)
  );
  box-shadow: 0 15px 45px #0000000c;
}
.ab-profile::before {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 70%;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--c-accent),
    var(--c-violet),
    transparent
  );
  animation: ab-sweep 5s linear infinite;
}
.ab-profile-head {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 17px 20px;
  border-bottom: 1px solid var(--c-line);
  color: var(--c-accent);
}
.ab-profile-head strong {
  color: var(--c-ink);
  font-size: 13px;
}
.ab-profile-head small {
  margin-left: auto;
  color: var(--c-muted);
  font-family: monospace;
  font-size: 10px;
}
.ab-json {
  padding: 22px 18px;
  font-family: monospace;
  font-size: clamp(11px, 1vw, 13px);
  line-height: 2.1;
  color: var(--c-muted);
}
.ab-json-row {
  display: grid;
  grid-template-columns: 23px minmax(0,1fr);
  gap: 7px;
  padding: 4px 0;
  overflow-wrap: anywhere;
}
.ab-json-number {
  color: var(--c-muted);
  opacity: .5;
  user-select: none;
}
.ab-json-key {
  color: var(--c-violet);
}
.ab-json-value {
  color: var(--c-emerald);
}
.ab-profile-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 12px 18px;
  border-top: 1px solid var(--c-line);
  font-family: monospace;
  color: var(--c-muted);
  font-size: 9px;
}
.ab-focus {
  margin-top: 60px;
}
.ab-focus-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 22px;
}
.ab-focus-header span {
  color: var(--c-accent);
  font-family: monospace;
  font-size: 10px;
  letter-spacing: 2px;
}
.ab-focus-header i {
  flex: 1;
  height: 1px;
  background: var(--c-line);
}
.ab-bento {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 15px;
}
.ab-card {
  --mx: 50%;
  --my: 50%;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  height: 100%;
  min-width: 0;
  padding: 25px;
  border: 1px solid var(--c-line);
  border-radius: 20px;
  background: linear-gradient(
    145deg,
    var(--c-surface),
    var(--c-surface-2)
  );
  transition:
    border-color .3s,
    box-shadow .3s;
}
.ab-card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(
    280px circle at var(--mx) var(--my),
    color-mix(
      in srgb,
      var(--ab-accent) 12%,
      transparent
    ),
    transparent 75%
  );
  opacity: 0;
  transition: opacity .3s;
}
.ab-card:hover::before {
  opacity: 1;
}
.ab-card:hover {
  border-color: var(--ab-accent);
  box-shadow: 0 15px 40px
    color-mix(
      in srgb,
      var(--ab-accent) 9%,
      transparent
    );
}
.ab-card-head {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--ab-accent);
}
.ab-card-icon {
  display: grid;
  place-items: center;
  width: 43px;
  height: 43px;
  border-radius: 12px;
  background: color-mix(
    in srgb,
    var(--ab-accent) 12%,
    transparent
  );
}
.ab-card-index {
  font-family: monospace;
  font-size: 10px;
  letter-spacing: 1px;
}
.ab-card h3 {
  margin-top: 17px;
  color: var(--c-ink);
  font-size: 21px;
  font-weight: 750;
  letter-spacing: -.6px;
}
.ab-card p {
  margin-top: 7px;
  color: var(--c-muted);
  font-size: 13px;
  line-height: 1.7;
}
.ab-art {
  display: grid;
  place-items: center;
  min-height: 115px;
  margin: 13px 0;
}
.ab-network {
  width: 100%;
  max-width: 350px;
  height: 115px;
}
.ab-signal {
  stroke-dasharray: 5 15;
  animation: ab-flow 2s linear infinite;
}
.ab-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 14px;
}
.ab-tags span {
  border: 1px solid var(--c-line);
  border-radius: 6px;
  padding: 6px 9px;
  color: var(--c-ink);
  font-family: monospace;
  font-size: 10px;
}
.ab-code {
  width: 100%;
  font-family: monospace;
  font-size: 12px;
  line-height: 2;
  color: var(--c-ink);
}
.ab-code div {
  animation: ab-code-glow 5s infinite;
}
.ab-pipeline {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  gap: 8px;
}
.ab-stage {
  flex: 1;
  min-width: 0;
  text-align: center;
  padding: 13px 6px;
  border: 1px solid var(--c-line);
  border-radius: 10px;
  background: var(--c-surface);
  color: var(--ab-accent);
  font-family: monospace;
  font-size: 10px;
  animation: ab-stage-glow 4.5s infinite;
}
.ab-connector {
  width: 20px;
  height: 1px;
  flex-shrink: 0;
  position: relative;
  background: var(--c-line);
}
.ab-connector::after {
  content: "";
  position: absolute;
  top: -2px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--ab-accent);
  animation: ab-packet 1.5s infinite linear;
}
.ab-stack {
  width: 100%;
  display: grid;
  gap: 8px;
}
.ab-stack-layer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 13px;
  border: 1px solid var(--c-line);
  border-radius: 8px;
  background: var(--c-surface);
  font-size: 11px;
  color: var(--c-ink);
}
.ab-stack-layer span {
  font-family: monospace;
  color: var(--ab-accent);
  font-size: 9px;
}
@keyframes ab-blink {
  50% { opacity: 0; }
}
@keyframes ab-sweep {
  to { left: 110%; }
}
@keyframes ab-flow {
  to { stroke-dashoffset: -40; }
}
@keyframes ab-code-glow {
  0%,100% { opacity: .5; }
  30%,70% { opacity: 1; }
}
@keyframes ab-stage-glow {
  0%,40%,100% {
    border-color: var(--c-line);
  }
  20% {
    border-color: var(--ab-accent);
    background: color-mix(
      in srgb,
      var(--ab-accent) 10%,
      var(--c-surface)
    );
  }
}
@keyframes ab-packet {
  from { left: 0; }
  to { left: 100%; }
}
@media (max-width: 768px) {
  .ab-intro,
  .ab-bento {
    grid-template-columns: 1fr;
  }
  .ab-card {
    padding: 20px;
  }
  .ab-focus {
    margin-top: 40px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ab-terminal *,
  .ab-profile *,
  .ab-profile::before,
  .ab-card *,
  .ab-card *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;
function PhilosophyTerminal() {
  const reduced = useReducedMotion();
  const text =
    about.motto || "Think. Engineer. Innovate.";
  const [length, setLength] = useState(0);
  useEffect(() => {
    if (reduced || length >= text.length) return;
    const timer = setTimeout(
      () => setLength((n) => n + 1),
      65
    );
    return () => clearTimeout(timer);
  }, [length, text, reduced]);
  return (
    <div className="ab-terminal">
      <div className="ab-window">
        <i />
        <i />
        <i />
        <span>philosophy.sh</span>
      </div>
      <div className="ab-terminal-body">
        <div className="ab-command">
          <Terminal
            size={12}
            className="mr-2 inline-block"
          />
          engineer --philosophy
        </div>
        <div className="ab-output">
          {"> "}
          {reduced ? text : text.slice(0, length)}
          <span className="ab-cursor" />
        </div>
      </div>
    </div>
  );
}
function EngineerProfile() {
  const details = [
    ["name", "Rahul Bhadekar"],
    ["role", "AI Engineer"],
    ["primary_language", "Python"],
    ["specialization", "Generative AI & LLMs"],
    ["backend", "Django, REST APIs"],
    ["full_stack", "React, Java, Spring Boot"],
    ["databases", "PostgreSQL, MySQL"],
    ["education", "B.Tech - Computer Science"],
    ["university", "RGPV, Bhopal"],
    ["location", "Pune, India"],
    ["mindset", "Learn. Build. Innovate."],
  ];
  return (
    <div className="ab-final-profile">
      <div className="ab-final-window">
        <div className="ab-window-dots">
          <i />
          <i />
          <i />
        </div>
        <span>identity.json</span>
        <Braces size={16} />
      </div>
      <div className="ab-final-heading">
        <div className="ab-final-icon">
          <Code2 size={23} />
        </div>
        <div>
          <h3>Engineer Profile</h3>
          <p>PERSONAL & TECHNICAL IDENTITY</p>
        </div>
      </div>
      <div className="ab-final-code">
        <div className="ab-final-brace">{"{"}</div>
        {details.map(([key, value], index) => (
          <m.div
            key={key}
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{
              duration: .35,
              delay: index * .045,
            }}
            className="ab-final-row"
          >
            <span className="ab-final-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="ab-final-line">
              <span className="ab-final-key">
                "{key}"
              </span>
              <span className="ab-final-punctuation">
                {": "}
              </span>
              <span className="ab-final-value">
                "{value}"
              </span>
              {index < details.length - 1 && ","}
            </div>
          </m.div>
        ))}
        <div className="ab-final-brace">{"}"}</div>
      </div>
      <div className="ab-final-footer">
        <span>JSON / UTF-8</span>
        <span className="ab-profile-status">
          <i />
          PROFILE LOADED
        </span>
      </div>
    </div>
  );
}
function ProfessionalStats() {
  const items = [
    {
      value: experience.length,
      label: "Internship Experiences",
      subtitle: "PROFESSIONAL JOURNEY",
      color: "var(--c-accent)",
      Icon: BriefcaseBusiness,
    },
    {
      value: projects.length,
      label: "Featured Projects",
      subtitle: "BUILDING & INNOVATING",
      color: "var(--c-violet)",
      Icon: Layers,
    },
    {
      value: education.length,
      label: "Academic Qualifications",
      subtitle: "EDUCATIONAL FOUNDATION",
      color: "var(--c-emerald)",
      Icon: GraduationCap,
    },
  ];
  return (
    <Reveal className="ab-stat-section">
      <div className="ab-stat-grid">
        {items.map((item, index) => (
          <div
            className="ab-stat-item"
            key={item.label}
            style={{ "--stat-accent": item.color }}
          >
            <div className="ab-stat-top">
              <item.Icon size={21} />
              <span>
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="ab-stat-value">
              <CountUp value={item.value} />
            </div>
            <h3>{item.label}</h3>
            <p>{item.subtitle}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}function NeuralVisual() {
  const paths = [
    "M12 25 L65 48 L120 60 L178 25 L228 60",
    "M12 95 L65 72 L120 60 L178 95 L228 60",
    "M12 60 L65 48 L178 95",
    "M12 60 L65 72 L178 25",
  ];
  const nodes = [
    [12,25], [12,60], [12,95],
    [65,48], [65,72],
    [178,25], [178,95], [228,60],
  ];
  return (
    <svg
      viewBox="0 0 240 120"
      className="ab-network"
      aria-hidden="true"
    >
      {paths.map((path, i) => (
        <g key={i}>
          <path
            d={path}
            fill="none"
            stroke="var(--c-accent)"
            strokeOpacity=".25"
          />
          <path
            d={path}
            fill="none"
            stroke="var(--c-accent)"
            className="ab-signal"
            style={{ animationDelay: `${i * .4}s` }}
          />
        </g>
      ))}
      {nodes.map(([x,y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="3.5"
          fill="var(--c-accent)"
        />
      ))}
      <circle
        cx="120"
        cy="60"
        r="31"
        fill="none"
        stroke="var(--c-accent)"
        strokeOpacity=".2"
      />
      <circle
        cx="120"
        cy="60"
        r="23"
        fill="var(--c-surface)"
        stroke="var(--c-accent)"
      />
      <text
        x="120"
        y="65"
        textAnchor="middle"
        fill="var(--c-accent)"
        fontSize="15"
        fontWeight="bold"
      >
        AI
      </text>
    </svg>
  );
}
function PythonVisual() {
  return (
    <div className="ab-code" aria-hidden="true">
      {[
        "def engineer():",
        "    learn()",
        "    build()",
        "    improve()",
      ].map((line, index) => (
        <div
          key={line}
          style={{
            animationDelay: `${index * .5}s`,
            color: index === 0
              ? "var(--c-violet)"
              : "var(--c-ink)",
            whiteSpace: "pre",
          }}
        >
          {line}
        </div>
      ))}
    </div>
  );
}
function PipelineVisual() {
  return (
    <div className="ab-pipeline" aria-hidden="true">
      {["Input", "AI Model", "Output"].map((stage, i) => (
        <div
          key={stage}
          style={{ display: "contents" }}
        >
          <div
            className="ab-stage"
            style={{ animationDelay: `${i * 1.5}s` }}
          >
            {stage}
          </div>
          {i < 2 && <div className="ab-connector" />}
        </div>
      ))}
    </div>
  );
}
function StackVisual() {
  return (
    <div className="ab-stack" aria-hidden="true">
      {[
        ["React.js", "INTERFACE"],
        ["Django / Spring Boot", "BACKEND"],
        ["PostgreSQL / MySQL", "DATABASE"],
      ].map(([name, label]) => (
        <div className="ab-stack-layer" key={name}>
          {name}
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
const visualConfig = [
  {
    Icon: BrainCircuit,
    Visual: NeuralVisual,
    color: "var(--c-accent)",
    tags: ["GenAI", "LLMs", "Prompts"],
    label: "PRIMARY FOCUS",
  },
  {
    Icon: Code2,
    Visual: PythonVisual,
    color: "var(--c-blue)",
    tags: ["Python", "Backend", "APIs"],
    label: "CORE LANGUAGE",
  },
  {
    Icon: Workflow,
    Visual: PipelineVisual,
    color: "var(--c-violet)",
    tags: ["AI Integration", "Django", "REST"],
    label: "INTELLIGENT SYSTEMS",
  },
  {
    Icon: Layers,
    Visual: StackVisual,
    color: "var(--c-emerald)",
    tags: ["React", "Java", "Spring Boot"],
    label: "SOFTWARE ENGINEERING",
  },
];
function FocusCard({ area, index }) {
  const reduced = useReducedMotion();
  const {
    Icon,
    Visual,
    color,
    tags,
    label,
  } = visualConfig[index % visualConfig.length];
  function spotlight(event) {
    if (reduced || event.pointerType !== "mouse") {
      return;
    }
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty(
      "--mx",
      `${event.clientX - rect.left}px`
    );
    card.style.setProperty(
      "--my",
      `${event.clientY - rect.top}px`
    );
  }
  return (
    <m.article
      initial={reduced ? false : {
        opacity: 0,
        y: 24,
      }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{
        duration: reduced ? 0 : .6,
        delay: reduced ? 0 : index * .1,
      }}
      whileHover={reduced ? undefined : { y: -4 }}
      onPointerMove={spotlight}
      className="ab-card"
      style={{ "--ab-accent": color }}
    >
      <div className="ab-card-head">
        <div className="ab-card-icon">
          <Icon size={22} />
        </div>
        <span className="ab-card-index">
          {String(index + 1).padStart(2, "0")} / {label}
        </span>
        <ArrowUpRight
          size={15}
          className="ml-auto opacity-50"
        />
      </div>
      <h3>{area.title}</h3>
      <p>{area.text}</p>
      <div className="ab-art">
        <Visual />
      </div>
      <div className="ab-tags">
        {tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </m.article>
  );
}
export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title="Curiosity drives me."
      accent="Intelligence inspires me."
    >
      <style>{styles + `/* COMPACT ENGINEERING CARDS */
.ab-bento {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}
.ab-card {
  display: flex;
  flex-direction: column;
  padding: 18px;
  border-radius: 15px;
}
.ab-card-icon {
  width: 35px;
  height: 35px;
  flex-shrink: 0;
}
.ab-card-icon svg {
  width: 18px;
  height: 18px;
}
.ab-card-head {
  gap: 7px;
}
.ab-card-index {
  font-size: 8px;
  letter-spacing: .3px;
}
.ab-card h3 {
  font-size: 17px;
  line-height: 1.3;
  margin-top: 14px;
}
.ab-card p {
  font-size: 11px;
  line-height: 1.6;
  margin-top: 6px;
}
.ab-art {
  min-height: 80px;
  margin: 10px 0;
  flex: 1;
}
.ab-network {
  height: 80px;
}
.ab-code {
  font-size: 10px;
  line-height: 1.7;
}
.ab-pipeline {
  gap: 3px;
}
.ab-stage {
  padding: 9px 3px;
  font-size: 8px;
}
.ab-connector {
  width: 9px;
}
.ab-stack {
  gap: 5px;
}
.ab-stack-layer {
  padding: 7px 8px;
  font-size: 9px;
}
.ab-stack-layer span {
  font-size: 7px;
}
.ab-tags {
  gap: 5px;
  margin-top: auto;
  padding-top: 8px;
}
.ab-tags span {
  font-size: 9px;
  padding: 4px 6px;
}
.ab-focus {
  margin-top: 40px;
}
@media (max-width: 1100px) {
  .ab-bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 540px) {
  .ab-bento {
    grid-template-columns: 1fr;
  }
}/* FINAL JSON PROFILE AND STATISTICS */
.ab-intro {
  grid-template-columns:
    minmax(0, 1.15fr)
    minmax(0, 1fr);
  gap: clamp(25px, 4vw, 55px);
  align-items: start;
}
.ab-sticky-profile {
  position: sticky;
  top: 105px;
  align-self: start;
  min-width: 0;
}
.ab-final-profile {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border: 1px solid var(--c-line);
  border-radius: 17px;
  background: var(--c-surface);
  box-shadow: 0 14px 40px #0000000d;
}
.ab-final-profile::before {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 70%;
  height: 2px;
  z-index: 2;
  background: linear-gradient(
    90deg,
    transparent,
    var(--c-accent),
    var(--c-violet),
    transparent
  );
  animation: ab-sweep 5s linear infinite;
}
.ab-final-window {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 17px;
  border-bottom: 1px solid var(--c-line);
  background: var(--c-surface-2);
  color: var(--c-muted);
  font-family: monospace;
  font-size: 11px;
}
.ab-window-dots {
  display: flex;
  gap: 5px;
}
.ab-window-dots i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.ab-window-dots i:nth-child(1) {
  background: #fb7185;
}
.ab-window-dots i:nth-child(2) {
  background: #fbbf24;
}
.ab-window-dots i:nth-child(3) {
  background: #34d399;
}
.ab-final-heading {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 20px 8px;
}
.ab-final-icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 10px;
  background: var(--c-accent-soft);
  color: var(--c-accent);
}
.ab-final-heading h3 {
  color: var(--c-ink);
  font-size: 17px;
  font-weight: 750;
}
.ab-final-heading p {
  margin-top: 3px;
  color: var(--c-muted);
  font-family: monospace;
  font-size: 9px;
  letter-spacing: .8px;
}
.ab-final-code {
  padding: 13px 20px 17px;
  font-family: monospace;
  font-size: 12px;
  line-height: 1.75;
  color: var(--c-muted);
}
.ab-final-row {
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  align-items: start;
  gap: 9px;
  padding: 4px 0;
}
.ab-final-number {
  color: var(--c-muted);
  opacity: .6;
  font-size: 10px;
  user-select: none;
}
.ab-final-line {
  overflow-wrap: anywhere;
}
.ab-final-key {
  color: var(--c-violet);
}
.ab-final-value {
  color: var(--c-emerald);
}
.ab-final-punctuation {
  color: var(--c-muted);
}
.ab-final-brace {
  color: var(--c-accent);
  padding: 4px 0;
}
.ab-final-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-top: 1px solid var(--c-line);
  padding: 11px 20px;
  font-family: monospace;
  font-size: 9px;
  color: var(--c-muted);
}
.ab-profile-status {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--c-emerald);
}
.ab-profile-status i {
  width: 6px;
  height: 6px;
  background: var(--c-emerald);
  border-radius: 50%;
  animation: ab-blink 2s infinite;
}
.ab-stat-section {
  margin-top: 35px;
}
.ab-stat-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  overflow: hidden;
  border: 1px solid var(--c-line);
  border-radius: 16px;
  background: var(--c-surface);
}
.ab-stat-item {
  padding: 20px 25px;
  border-right: 1px solid var(--c-line);
  transition: background .3s ease;
}
.ab-stat-item:last-child {
  border-right: none;
}
.ab-stat-item:hover {
  background: color-mix(
    in srgb,
    var(--stat-accent) 5%,
    var(--c-surface)
  );
}
.ab-stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--stat-accent);
}
.ab-stat-top span {
  font-family: monospace;
  font-size: 10px;
  opacity: .7;
}
.ab-stat-value {
  margin-top: 12px;
  font-size: 39px;
  line-height: 1;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--stat-accent);
  letter-spacing: -1.5px;
}
.ab-stat-item h3 {
  margin-top: 9px;
  font-size: 13px;
  font-weight: 650;
  color: var(--c-ink);
}
.ab-stat-item p {
  margin-top: 5px;
  color: var(--c-muted);
  font-size: 9px;
  font-family: monospace;
  letter-spacing: .6px;
}
@media (max-width: 1023px) {
  .ab-sticky-profile {
    position: static;
  }
}
@media (max-width: 768px) {
  .ab-intro {
    grid-template-columns: 1fr;
  }
  .ab-stat-item {
    padding: 16px;
  }
  .ab-stat-value {
    font-size: 32px;
  }
}
@media (max-width: 540px) {
  .ab-final-code {
    font-size: 11px;
    padding-inline: 13px;
  }
  .ab-stat-grid {
    grid-template-columns: 1fr;
  }
  .ab-stat-item {
    border-right: none;
    border-bottom: 1px solid var(--c-line);
  }
  .ab-stat-item:last-child {
    border-bottom: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ab-final-profile::before,
  .ab-profile-status i {
    animation: none;
  }
}/* STICKY PROFILE SCROLL V3 */
.ab-intro {
  position: relative;
  align-items: start;
  overflow: visible;
}
.ab-sticky-profile {
  position: sticky;
  top: 100px;
  align-self: start;
  min-width: 0;
  height: fit-content;
}
.ab-scroll-copy {
  min-width: 0;
}
.ab-copy {
  line-height: 1.95;
}
.ab-copy p + p {
  margin-top: 23px;
}
@media (min-width: 1024px) {
  .ab-scroll-copy {
    min-height: 640px;
  }
  .ab-final-row {
    padding-block: 3px;
  }
  .ab-final-code {
    line-height: 1.7;
  }
}
@media (max-width: 1023px) {
  .ab-sticky-profile {
    position: static;
  }
  .ab-scroll-copy {
    min-height: auto;
  }
}
@media (max-height: 650px) {
  .ab-sticky-profile {
    position: static;
  }
}`}</style>
      <div className="ab-intro">
        <div className="ab-scroll-copy">
          <div className="ab-copy">
            {about.paragraphs.map((text, i) => (
              <m.p
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: .65,
                  delay: i * .08,
                }}
                className={i === 0 ? "ab-lead" : ""}
              >
                {text}
              </m.p>
            ))}
          </div>
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: .6 }}
          >
            <PhilosophyTerminal />
          </m.div>
        </div>
        <div className="ab-sticky-profile">
          <m.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: .65 }}
          >
            <EngineerProfile />
          </m.div>
        </div>
      </div>
      <ProfessionalStats />

      <div className="ab-focus">
        <Reveal>
          <div className="ab-focus-header">
            <Sparkles
              size={16}
              className="text-accent"
            />
            <span>ENGINEERING FOCUS</span>
            <i />
          </div>
        </Reveal>
        <div className="ab-bento">
          {about.focusAreas.map((area, index) => (
            <FocusCard
              key={area.title}
              area={area}
              index={index}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
