import { useState, useEffect, useRef } from "react";
import {
  BrainCircuit,
  Sparkles,
  Bot,
  Database,
  Workflow,
  Code2,
  Network,
  Terminal,


} from "lucide-react";
const base =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";
const aiTechnologies = [
  { name: "Python", logo: "python", color: "#3776ab" },
  { name: "Generative AI", Icon: Sparkles, color: "#22d3ee" },
  { name: "Large Language Models", Icon: BrainCircuit, color: "#8b5cf6" },
  { name: "Prompt Engineering", Icon: Terminal, color: "#22d3ee" },
  { name: "AI Agents", Icon: Bot, color: "#a78bfa" },
  { name: "AI API Integration", Icon: Workflow, color: "#34d399" },
  { name: "Machine Learning", Icon: Network, color: "#60a5fa", learning: true },
  { name: "NumPy", logo: "numpy", color: "#4dabcf", learning: true },
  { name: "Pandas", logo: "pandas", color: "#a78bfa", learning: true },
  { name: "Scikit-learn", logo: "scikitlearn", color: "#f89939", learning: true },
  { name: "RAG", Icon: Database, color: "#34d399", learning: true },
  { name: "Embeddings", Icon: Network, color: "#818cf8", learning: true },
  { name: "Vector Databases", Icon: Database, color: "#38bdf8", learning: true },
];
const engineeringTechnologies = [
  { name: "Django", logo: "django", color: "#44b78b" },
  { name: "Django REST Framework", Icon: Workflow, color: "#ef4444" },
  { name: "REST APIs", Icon: Network, color: "#60a5fa" },
  { name: "React.js", logo: "react", color: "#61dafb" },
  { name: "Java", logo: "java", color: "#f89820" },
  { name: "Spring Boot", logo: "spring", color: "#6db33f" },
  { name: "PostgreSQL", logo: "postgresql", color: "#336791" },
  { name: "MySQL", logo: "mysql", color: "#00758f" },
  { name: "SQL", Icon: Database, color: "#38bdf8" },
  { name: "JavaScript", logo: "javascript", color: "#f7df1e" },
  { name: "HTML5", logo: "html5", color: "#e34f26" },
  { name: "CSS3", logo: "css3", color: "#1572b6" },
  { name: "Tailwind CSS", logo: "tailwindcss", color: "#38bdf8" },
  { name: "Framer Motion", logo: "framermotion", color: "#a78bfa" },
  { name: "JWT", Icon: Code2, color: "#ec4899" },
  { name: "Git", logo: "git", color: "#f05032" },
  { name: "GitHub", logo: "github", color: "#94a3b8" },
  { name: "Postman", logo: "postman", color: "#ff6c37" },
  { name: "VS Code", logo: "vscode", color: "#007acc" },
  { name: "Netlify", logo: "netlify", color: "#00c7b7" },
  { name: "Render", Icon: Terminal, color: "#a78bfa" },
];
const styles = `
.tech-ecosystem {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 42px 0 30px;
}
.tech-ecosystem::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(
    ellipse at 50% 45%,
    color-mix(in srgb, var(--c-blue) 7%, transparent),
    transparent 72%
  );
}
.te-head {
  text-align: center;
  padding-inline: 16px;
  margin-bottom: 24px;
}
.te-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--c-accent);
  font-family: monospace;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 2.5px;
}
.te-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--c-accent);
  box-shadow: 0 0 12px var(--c-accent);
  animation: te-pulse 2s ease-in-out infinite;
}
.te-title {
  margin-top: 10px;
  color: var(--c-ink);
  font-size: clamp(24px, 3vw, 38px);
  font-weight: 800;
  letter-spacing: -1.4px;
  line-height: 1.2;
}
.te-title span {
  background: linear-gradient(
    100deg,
    var(--c-accent),
    var(--c-blue),
    var(--c-violet)
  );
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.te-description {
  color: var(--c-muted);
  font-size: 12px;
  margin-top: 9px;
}
.te-row {
  overflow: hidden;
  padding-block: 10px;
  mask-image: linear-gradient(
    90deg,
    transparent,
    #000 6%,
    #000 94%,
    transparent
  );
}
.te-track {
  display: flex;
  width: max-content;
  animation: te-scroll 52s linear infinite;
  will-change: transform;
}
.te-track.reverse {
  animation-direction: reverse;
  animation-duration: 75s;
}
.te-group {
  display: flex;
  align-items: stretch;
  gap: 14px;
  padding-right: 14px;
  flex-shrink: 0;
}
.te-item {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 19px;
  min-height: 60px;
  border: 1px solid var(--c-line);
  border-radius: 13px;
  background: linear-gradient(
    135deg,
    var(--c-surface),
    var(--c-surface-2)
  );
  box-shadow: 0 8px 24px #00000008;
  white-space: nowrap;
  transition:
    transform .3s ease,
    box-shadow .3s ease,
    border-color .3s ease;
}
.te-item::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  opacity: 0;
  background: radial-gradient(
    ellipse at top left,
    color-mix(in srgb, var(--tech-color) 22%, transparent),
    transparent 75%
  );
  transition: opacity .3s;
}
.te-item:hover {
  transform: translateY(-5px);
  border-color: var(--tech-color);
  box-shadow: 0 10px 30px
    color-mix(in srgb, var(--tech-color) 18%, transparent);
}
.te-item:hover::before {
  opacity: 1;
}
.te-logo {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  color: var(--tech-color);
  transition: transform .35s ease;
}
.te-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.te-item:hover .te-logo {
  transform: scale(1.13) rotate(-5deg);
}
.te-name {
  font-size: 12px;
  font-weight: 650;
  color: var(--c-ink);
}
.te-learning {
  display: block;
  margin-top: 3px;
  color: var(--c-muted);
  font-size: 8px;
  font-family: monospace;
  letter-spacing: .8px;
}
.te-row:hover .te-track,
.te-rows.paused .te-track {
  animation-play-state: paused;
}
.te-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 19px;
  color: var(--c-muted);
  font-size: 9px;
  font-family: monospace;
  letter-spacing: 1px;
}
.te-separator {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--c-accent);
}
.te-control {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px solid var(--c-line);
  border-radius: 7px;
  padding: 5px 8px;
  color: var(--c-muted);
  cursor: pointer;
}
.te-control:hover {
  color: var(--c-accent);
}
@keyframes te-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@keyframes te-pulse {
  50% { opacity: .35; }
}
@media (max-width: 640px) {
  .tech-ecosystem {
    padding: 28px 0 20px;
  }
  .te-head {
    margin-bottom: 15px;
  }
  .te-item {
    padding: 10px 14px;
    min-height: 50px;
    gap: 9px;
  }
  .te-logo {
    width: 27px;
    height: 27px;
  }
  .te-name {
    font-size: 11px;
  }
  .te-group {
    gap: 10px;
    padding-right: 10px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .te-track {
    animation: none;
    transform: none;
    will-change: auto;
  }
  .te-row {
    overflow-x: auto;
    mask-image: none;
  }
  .te-group[aria-hidden="true"] {
    display: none;
  }
  .te-status-dot {
    animation: none;
  }
  .te-item,
  .te-logo {
    transition: none;
  }
  .te-item:hover,
  .te-item:hover .te-logo {
    transform: none;
  }
}
`;
function TechnologyLogo({ tech }) {
  const [failed, setFailed] = useState(false);
  const Icon = tech.Icon || Code2;
  return (
    <div className="te-logo" aria-hidden="true">
      {tech.logo && !failed ? (
        <img
          src={`${base}${tech.logo}/${tech.logo}-original.svg`}
          alt=""
          width="34"
          height="34"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <Icon size={28} strokeWidth={1.7} />
      )}
    </div>
  );
}
function TechnologyGroup({ technologies, duplicate }) {
  return (
    <div
      className="te-group"
      aria-hidden={duplicate ? "true" : undefined}
      role="list"
    >
      {technologies.map((tech) => (
        <div
          key={tech.name}
          role="listitem"
          className="te-item"
          style={{ "--tech-color": tech.color }}
        >
          <TechnologyLogo tech={tech} />
          <div>
            <div className="te-name">
              {tech.name}
            </div>
            {tech.learning && (
              <span className="te-learning">
                LEARNING FOCUS
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
function TechnologyRow({ technologies, reverse }) {
  return (
    <div className="te-row">
      <div className={`te-track ${reverse ? "reverse" : ""}`}>
        <TechnologyGroup technologies={technologies} />
        <TechnologyGroup
          technologies={technologies}
          duplicate
        />
      </div>
    </div>
  );
}
export default function Marquee() {
  const sectionRef = useRef(null);

  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      ref={sectionRef}
      className="tech-ecosystem"
      aria-labelledby="tech-ecosystem-title"
    >
      <style>{styles}</style>
      <div className="te-head">
        <div className="te-eyebrow">
          <span className="te-status-dot" />
          MY TECH ECOSYSTEM
        </div>
        <h2
          id="tech-ecosystem-title"
          className="te-title"
        >
          Powered by <span>Intelligence.</span>
        </h2>
        <p className="te-description">
          Artificial Intelligence / Backend / Full Stack Engineering
        </p>
      </div>
      <div className={`te-rows ${!inView ? "paused" : ""}`}>
        <TechnologyRow
          technologies={aiTechnologies}
        />
        <TechnologyRow
          technologies={engineeringTechnologies}
          reverse
        />
      </div>
      <div className="te-footer">
        <span>AI FIRST</span>
        <span className="te-separator" />
        <span>ENGINEERING DRIVEN</span>
        <span className="te-separator" />
        <span>CONTINUOUS LEARNING</span>

      </div>
    </section>
  );
}
