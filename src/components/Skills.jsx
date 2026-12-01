import { useRef, useState } from "react";
import {
  m,
  useInView,
  useReducedMotion,
} from "framer-motion";
import Section from "./Section.jsx";
import { skills } from "../data/portfolio.js";
const techLogos = {"Django":"/tech-icons/django-plain.svg","MySQL":"/tech-icons/mysql-original.svg","MongoDB":"/tech-icons/mongodb-original.svg","PostgreSQL":"/tech-icons/postgresql-original.svg","JavaScript":"/tech-icons/javascript-original.svg","Python":"/tech-icons/python-original.svg","React.js":"/tech-icons/react-original.svg","Tailwind CSS":"/tech-icons/tailwindcss-original.svg","Java":"/tech-icons/java-original.svg","Spring Boot":"/tech-icons/spring-original.svg","HTML5":"/tech-icons/html5-original.svg","CSS3":"/tech-icons/css3-original.svg","Firebase":"/tech-icons/firebase-original.svg","Bootstrap":"/tech-icons/bootstrap-original.svg","Git":"/tech-icons/git-original.svg","GitHub":"/tech-icons/github-original.svg","Postman":"/tech-icons/postman-original.svg","VS Code":"/tech-icons/vscode-original.svg","Maven":"/tech-icons/maven-original.svg","IntelliJ IDEA":"/tech-icons/intellij-original.svg","NumPy":"/tech-icons/numpy-original.svg","Pandas":"/tech-icons/pandas-original.svg","Scikit-learn":"/tech-icons/scikitlearn-original.svg","Netlify":"/tech-icons/netlify-original.svg","Hibernate":"/tech-icons/hibernate-original.svg"};
function existingItems(pattern) {
  return skills
    .filter(group => pattern.test(group.category))
    .flatMap(group => group.items || []);
}
function unique(items) {
  return [...new Set(items)];
}
const categories = [
  {
    title: "Artificial Intelligence",
    label: "PRIMARY FOCUS",
    color: "#a78bfa",
    art: "ai",
    items: [
      "Generative AI",
      "AI API Integration",
      "Prompt Engineering",
      "Document Summarization",
      "AI Assistants",
      "PDF Question Answering",
    ],
  },
  {
    title: "Programming Languages",
    label: "CORE ENGINEERING",
    color: "#fbbf24",
    art: "code",
    items: unique([
      "Python",
      "Java",
      "JavaScript",
      "SQL",
      ...existingItems(/programming|language/i),
    ]),
  },
  {
    title: "Backend Engineering",
    label: "SERVER & APIs",
    color: "#60a5fa",
    art: "server",
    compact: true,
    items: unique([
      "Django",
      "Django REST Framework",
      "Spring Boot",
      "REST API Development",
      "JWT Authentication",
      ...existingItems(/backend/i),
    ]),
  },
  {
    title: "Frontend Development",
    label: "USER EXPERIENCE",
    color: "#22d3ee",
    art: "frontend",
    compact: true,
    items: unique([
      "React.js",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Tailwind CSS",
      "Bootstrap",
      "Framer Motion",
      ...existingItems(/frontend/i),
    ]),
  },
  {
    title: "Database Technologies",
    label: "DATA SYSTEMS",
    color: "#34d399",
    art: "database",
    compact: true,
    items: unique([
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Firebase",
      ...existingItems(/database/i),
    ]),
  },
  {
    title: "Tools & Computer Science",
    label: "ENGINEERING WORKFLOW",
    color: "#f472b6",
    art: "terminal",
    items: unique([
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Netlify",
      "Render",
      ...existingItems(/tools|computer science/i),
    ]),
  },
  {
    title: "Currently Exploring",
    label: "CONTINUOUS LEARNING",
    color: "#818cf8",
    art: "learning",
    learning: true,
    items: [
      "LLM Engineering",
      "AI Agents",
      "RAG",
      "Embeddings",
      "Vector Databases",
      "Machine Learning",
      "NumPy",
      "Pandas",
      "Scikit-learn",
    ],
  },
];
const artPaths = {
  ai: [
    "M50 19V81M19 50H81",
    "M24 24L76 76M76 24L24 76",
  ],
  code: [
    "M35 20L8 50L35 80",
    "M65 20L92 50L65 80",
    "M59 13L41 87",
  ],
  server: [
    "M16 15H84V33H16Z",
    "M16 41H84V59H16Z",
    "M16 67H84V85H16Z",
    "M25 24H34M25 50H34M25 76H34",
  ],
  frontend: [
    "M8 15H92V78H8Z",
    "M8 30H92",
    "M50 78V89M32 89H68",
    "M37 40L24 53L37 66",
    "M63 40L76 53L63 66",
  ],
  database: [
    "M14 23V78C14 96 86 96 86 78V23",
    "M14 50C14 68 86 68 86 50",
  ],
  terminal: [
    "M8 15H92V85H8Z",
    "M23 34L39 50L23 66",
    "M46 66H75",
  ],
  learning: [
    "M50 10V90M10 50H90",
    "M30 30L70 70M70 30L30 70",
  ],
};
function SkillArt({ type }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "ai" && (
        <>
          <g className="sk-orbit">
            <ellipse
              cx="50" cy="50"
              rx="43" ry="20"
              transform="rotate(45 50 50)"
            />
            <ellipse
              cx="50" cy="50"
              rx="43" ry="20"
              transform="rotate(-45 50 50)"
            />
          </g>
          <circle
            cx="50" cy="50" r="7"
            fill="currentColor"
          />
          <circle cx="50" cy="50" r="35" />
        </>
      )}
      {type === "database" && (
        <ellipse
          cx="50" cy="23"
          rx="36" ry="14"
        />
      )}
      {type === "learning" && (
        <g className="sk-orbit">
          <circle
            cx="50" cy="50" r="39"
            strokeDasharray="5 8"
          />
          <circle cx="50" cy="50" r="24" />
        </g>
      )}
      {artPaths[type]?.map((path, index) => (
        <path key={index} d={path} />
      ))}
    </svg>
  );
}

function ConceptIcon({ name }) {
  const paths = {
    "Framer Motion": "M4 3H16L10 9H16L4 17V10L10 9Z",
    "Spring Data JPA": "M3 5Q10 0 17 5Q10 10 3 5ZM3 5V15Q10 21 17 15V5M7 10L10 13L14 8",
    "Spring Security": "M10 2L17 5V11Q17 16 10 19Q3 16 3 11V5ZM7 10L9 12L13 8",
    "Django REST Framework": "M2 4H18V16H2ZM5 7H9V13H5ZM12 7H15M12 10H15M12 13H15",
    "Render": "M3 18V3H12Q18 3 18 9Q18 14 12 14H8V18Z",
    "OOP": "M10 2L18 6V14L10 18L2 14V6ZM2 6L10 10L18 6M10 10V18",
    "DSA": "M10 3V8M4 14V11H16V14M7 8H13V11H7ZM1 14H7V19H1ZM13 14H19V19H13Z",
    "Computer Networks": "M10 3V10M3 16L10 10L17 16M7 1H13V5H7ZM1 14H5V18H1ZM15 14H19V18H15Z",
    "Generative AI": "M10 1L12 8L19 10L12 12L10 19L8 12L1 10L8 8Z",
    "AI API Integration": "M4 5L10 10L16 5M10 10V17M2 2H6V6H2ZM14 2H18V6H14ZM8 15H12V19H8Z",
    "Prompt Engineering": "M2 3H18V17H2ZM5 7L8 10L5 13M10 13H15",
    "Document Summarization": "M4 1H12L16 5V19H4ZM7 8H13M7 11H13M7 14H10",
    "AI Assistants": "M4 6H16V17H4ZM10 2V6M7 10H8M12 10H13M7 14H13",
    "PDF Question Answering": "M2 3H18V14H8L4 18V14H2ZM8 7H12V10H10V11M10 12V13",
    "LLM Engineering": "M10 2L3 6V14L10 18L17 14V6ZM10 2V18M3 6L17 14M17 6L3 14",
    "AI Agents": "M10 2V5M4 5H16V15H4ZM7 8V10M13 8V10M7 12H13M1 8V13M19 8V13",
    "RAG": "M2 2H7V7H2ZM13 13H18V18H13ZM7 4H15V13M13 10L15 13L17 10M4 7V16H13",
    "Embeddings": "M2 5L10 1L18 5L10 9ZM2 10L10 14L18 10M2 15L10 19L18 15",
    "Vector Databases": "M3 5Q10 0 17 5Q10 10 3 5ZM3 5V15Q10 21 17 15V5M3 10Q10 15 17 10",
    "Machine Learning": "M2 18H18M2 18V2M4 14L9 9L12 12L18 4",
    "SQL": "M3 5Q10 0 17 5Q10 10 3 5ZM3 5V15Q10 21 17 15V5M3 10Q10 15 17 10",
    "REST API Development": "M6 4L1 10L6 16M14 4L19 10L14 16M12 2L8 18",
    "JWT Authentication": "M10 2L17 5V11Q17 16 10 19Q3 16 3 11V5ZM6 10L9 13L14 7",
    "Database Design": "M2 2H8V8H2ZM12 12H18V18H12ZM8 5H15V12M5 8V15H12"
  };
  return (
    <svg
      viewBox="0 0 20 20"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] || "M6 5L1 10L6 15M14 5L19 10L14 15M12 3L8 17"} />
    </svg>
  );
}
function Technology({ name }) {
  const [failed, setFailed] = useState(false);
  const logo = techLogos[name];
  return (
    <li className="sk-tech">
      {logo && !failed ? (
        <img
          src={logo}
          alt=""
          width="17"
          height="17"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <ConceptIcon name={name} />
      )}
      <span>{name}</span>
    </li>
  );
}
const styles = `
/* PREMIUM AI SKILLS BENTO V1 */
.sk-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 18px;
}
.sk-slot {
  grid-column: span 3;
  min-width: 0;
}
.sk-slot.is-compact {
  grid-column: span 2;
}
.sk-card {
  --mx: 50%;
  --my: 50%;
  --rx: 0deg;
  --ry: 0deg;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  height: 100%;
  min-height: 215px;
  padding: 25px;
  border: 1px solid var(--c-line);
  border-radius: 21px;
  background: linear-gradient(
    125deg,
    color-mix(
      in srgb,
      var(--sk-color) 8%,
      var(--c-surface)
    ),
    color-mix(
      in srgb,
      var(--c-surface) 88%,
      transparent
    )
  );
  backdrop-filter: blur(12px);
  transition:
    transform .3s ease,
    box-shadow .3s ease,
    border-color .3s ease;
}
.sk-card:hover {
  border-color: color-mix(
    in srgb,
    var(--sk-color) 60%,
    var(--c-line)
  );
  box-shadow: 0 20px 50px -25px
    color-mix(
      in srgb,
      var(--sk-color) 35%,
      transparent
    );
  transform:
    perspective(1000px)
    rotateX(var(--rx))
    rotateY(var(--ry))
    translateY(-4px);
}
.sk-card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(
    340px circle at var(--mx) var(--my),
    color-mix(
      in srgb,
      var(--sk-color) 15%,
      transparent
    ),
    transparent 75%
  );
}
.sk-card::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  background: linear-gradient(
    115deg,
    transparent 30%,
    rgba(255,255,255,.055) 50%,
    transparent 70%
  );
  transform: translateX(-140%);
}
.sk-card:hover::after {
  animation: sk-reflection 1.4s ease-out;
}
.sk-pattern {
  position: absolute;
  inset: 0;
  z-index: -1;
  opacity: .1;
  pointer-events: none;
  background-image:
    linear-gradient(
      var(--sk-color) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      var(--sk-color) 1px,
      transparent 1px
    );
  background-size: 36px 36px;
  mask-image: radial-gradient(
    ellipse at bottom right,
    #000,
    transparent 75%
  );
}
.sk-watermark {
  position: absolute;
  right: -24px;
  bottom: -35px;
  width: 170px;
  height: 170px;
  z-index: -1;
  pointer-events: none;
  color: var(--sk-color);
  opacity: .085;
  animation: sk-floating 8s ease-in-out infinite;
}
.sk-watermark svg {
  width: 100%;
  height: 100%;
}
.sk-header {
  display: flex;
  align-items: center;
  gap: 12px;
}
.sk-icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 13px;
  color: var(--sk-accent);
  border: 1px solid color-mix(
    in srgb,
    var(--sk-color) 30%,
    var(--c-line)
  );
  background: color-mix(
    in srgb,
    var(--sk-color) 10%,
    var(--c-bg)
  );
  transition: transform .3s;
}
.sk-icon svg {
  width: 29px;
  height: 29px;
}
.sk-card:hover .sk-icon {
  transform: rotate(-5deg) scale(1.06);
}
.sk-title {
  color: var(--c-ink);
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -.025em;
  line-height: 1.35;
}
.sk-index {
  margin-left: auto;
  align-self: flex-start;
  color: var(--c-muted);
  font-family: monospace;
  font-size: 11px;
}
.sk-label {
  margin-top: 12px;
  color: var(--sk-accent);
  font-family: monospace;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .11em;
}
.sk-list {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 8px;
  margin-top: 15px;
}
.sk-tech {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 11px;
  max-width: 100%;
  border: 1px solid var(--c-line);
  border-radius: 8px;
  background: color-mix(
    in srgb,
    var(--c-bg) 85%,
    transparent
  );
  color: var(--c-ink);
  font-family: monospace;
  font-size: 11px;
  line-height: 1.5;
  transition:
    transform .25s,
    border-color .25s,
    box-shadow .25s;
}
.sk-tech:hover {
  transform: translateY(-3px);
  border-color: var(--sk-color);
  box-shadow: 0 7px 20px
    color-mix(
      in srgb,
      var(--sk-color) 10%,
      transparent
    );
}
.sk-tech img,
.sk-tech svg {
  flex-shrink: 0;
  object-fit: contain;
  color: var(--sk-accent);
  transition: transform .25s;
}
.sk-tech img[src*="django-"] {
  padding: 2px;
  border-radius: 3px;
  background: #f8fafc;
}
.sk-tech:hover img {
  transform: scale(1.18);
}
.sk-orbit {
  transform-origin: 50px 50px;
  animation: sk-rotate 18s linear infinite;
}
.sk-learning-note {
  margin-top: 15px;
  color: var(--c-muted);
  font-size: 11px;
  line-height: 1.6;
}
.sk-card[data-active="false"] .sk-watermark,
.sk-card[data-active="false"] .sk-orbit {
  animation-play-state: paused;
}
@keyframes sk-rotate {
  to {
    transform: rotate(360deg);
  }
}
@keyframes sk-floating {
  0%,100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-12px) rotate(6deg);
  }
}
@keyframes sk-reflection {
  to {
    transform: translateX(140%);
  }
}
@media (max-width: 1023px) {
  .sk-slot,
  .sk-slot.is-compact {
    grid-column: span 3;
  }
  .sk-slot:last-child {
    grid-column: span 6;
  }
  .sk-card {
    padding: 21px;
  }
}
@media (max-width: 639px) {
  .sk-grid {
    grid-template-columns: 1fr;
    gap: 13px;
  }
  .sk-slot,
  .sk-slot.is-compact,
  .sk-slot:last-child {
    grid-column: span 1;
  }
  .sk-card {
    min-height: auto;
    padding: 18px;
    border-radius: 16px;
    backdrop-filter: none;
  }
  .sk-title {
    font-size: 17px;
  }
  .sk-tech {
    padding: 6px 9px;
  }
  .sk-icon {
    width: 40px;
    height: 40px;
  }
}
@media (hover: none) {
  .sk-card:hover {
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .sk-grid *,
  .sk-grid *::after,
  .sk-grid *::before {
    animation: none !important;
    transition: none !important;
  }
  .sk-card:hover,
  .sk-tech:hover,
  .sk-card:hover .sk-icon {
    transform: none;
  }
}

/* ADVANCED SKILLS ICONS V2 */
.sk-tech img,
.sk-tech svg {
  width: 17px;
  height: 17px;
}
.sk-tech img[src*="github-"],
.sk-tech img[src*="pandas-"],
.sk-tech img[src*="maven-"],
.sk-tech img[src*="hibernate-"] {
  background: #f1f5f9;
  border-radius: 3px;
  padding: 2px;
}
.sk-tech:hover svg {
  transform: scale(1.12);
  filter: drop-shadow(
    0 0 5px var(--sk-color)
  );
}
@media (prefers-reduced-motion: reduce) {
  .sk-tech:hover svg {
    transform: none;
  }
}

/* CINEMATIC SKILLS MOTION V3 */
.sk-motion-art {
  position: absolute;
  right: -5px;
  bottom: 0;
  width: min(58%, 250px);
  height: auto;
  color: var(--sk-color);
  opacity: .12;
  z-index: -1;
  pointer-events: none;
  mask-image: linear-gradient(
    125deg,
    transparent 3%,
    #000 65%
  );
  transition: opacity .4s ease;
}
.sk-motion-art svg {
  display: block;
  width: 100%;
  height: auto;
}
.sk-card:hover .sk-motion-art {
  opacity: .24;
}
.sk-watermark {
  opacity: .035;
}
.sk-signal-line {
  stroke-dasharray: 5 13;
  animation: sk-data-flow 3s linear infinite;
}
.sk-live-node {
  fill: currentColor;
  animation: sk-node-breathe 2.8s ease-in-out infinite;
}
.sk-code-line {
  stroke-dasharray: 20 6;
  animation: sk-code-stream 4s linear infinite;
}
.sk-scan-line {
  stroke-width: 3;
  animation: sk-interface-scan 4s ease-in-out infinite;
}
.sk-research-orbit {
  transform-origin: 120px 75px;
  animation: sk-research-spin 20s linear infinite;
}
@keyframes sk-data-flow {
  to {
    stroke-dashoffset: -72;
  }
}
@keyframes sk-node-breathe {
  0%, 100% {
    opacity: .35;
  }
  50% {
    opacity: 1;
  }
}
@keyframes sk-code-stream {
  to {
    stroke-dashoffset: -104;
  }
}
@keyframes sk-interface-scan {
  0%, 100% {
    transform: translateY(0);
    opacity: .2;
  }
  50% {
    transform: translateY(74px);
    opacity: 1;
  }
}
@keyframes sk-research-spin {
  to {
    transform: rotate(360deg);
  }
}
/* Pause when the card is outside the viewport */
.sk-card[data-active="false"] .sk-motion-art * {
  animation-play-state: paused;
}
/* Theme and mobile refinements */
.sk-tech {
  position: relative;
  z-index: 1;
}
.sk-card:hover .sk-pattern {
  opacity: .15;
}
.sk-pattern {
  transition: opacity .4s ease;
}
@media (max-width: 767px) {
  .sk-motion-art {
    width: min(50%, 200px);
    opacity: .08;
  }
}
@media (prefers-reduced-motion: reduce) {
  .sk-motion-art * {
    animation: none !important;
  }
  .sk-motion-art {
    transition: none;
  }
}
/* FINAL SKILLS POLISH V4 */
.sk-card {
  min-height: 195px;
  padding: 23px;
}
.sk-grid {
  gap: 18px;
}
.sk-header {
  gap: 12px;
}
.sk-title {
  text-wrap: balance;
}
.sk-tech span {
  overflow-wrap: anywhere;
}
.sk-tech {
  min-height: 33px;
}
.sk-motion-art {
  opacity: .15;
}
.sk-card:hover .sk-motion-art {
  opacity: .27;
}
.sk-card:hover .sk-icon {
  box-shadow: 0 0 24px
    color-mix(
      in srgb,
      var(--sk-color) 18%,
      transparent
    );
}
.sk-icon {
  transition:
    transform .3s,
    box-shadow .3s;
}
.sk-learning-note {
  border-top: 1px dashed var(--c-line);
  padding-top: 12px;
}
@media (min-width: 640px) and (max-width: 1023px) {
  .sk-card {
    padding: 20px;
  }
  .sk-title {
    font-size: 17px;
  }
}
@media (max-width: 639px) {
  .sk-card {
    min-height: auto;
    padding: 17px;
  }
  .sk-grid {
    gap: 12px;
  }
  .sk-list {
    gap: 6px;
    margin-top: 12px;
  }
  .sk-tech {
    font-size: 10px;
    padding: 6px 9px;
  }
  .sk-motion-art {
    opacity: .08;
  }
}
@media (prefers-reduced-motion: reduce) {
  .sk-icon,
  .sk-tech,
  .sk-motion-art {
    transition: none !important;
  }
}`;

function SkillBackgroundMotion({ type }) {
  return (
    <div
      className="sk-motion-art"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 240 150"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {type === "ai" && (
          <>
            {[30, 75, 120].map(y =>
              [18, 58, 98, 138].map(z => (
                <path
                  key={y + "-" + z}
                  d={
                    "M25 " + y +
                    " L120 " + z +
                    " L215 " + y
                  }
                  className="sk-signal-line"
                />
              ))
            )}
            {[30, 75, 120].map(y => (
              <g key={y}>
                <circle cx="25" cy={y} r="5"
                  className="sk-live-node" />
                <circle cx="215" cy={y} r="5"
                  className="sk-live-node" />
              </g>
            ))}
            {[18, 58, 98, 138].map(y => (
              <circle
                key={y}
                cx="120"
                cy={y}
                r="6"
                className="sk-live-node"
              />
            ))}
          </>
        )}
        {type === "code" && (
          <>
            <rect
              x="25" y="15"
              width="190" height="120"
              rx="12"
            />
            <path d="M25 37H215" />
            {[38, 49, 60].map(x => (
              <circle
                key={x}
                cx={x}
                cy="26"
                r="2.5"
                fill="currentColor"
              />
            ))}
            {[52, 69, 86, 103, 120].map(
              (y, i) => (
                <path
                  key={y}
                  d={
                    "M45 " + y +
                    "H" + (105 + i * 18)
                  }
                  className="sk-code-line"
                  style={{
                    animationDelay: i * .45 + "s"
                  }}
                />
              )
            )}
          </>
        )}
        {type === "server" && (
          <>
            {[10, 58, 106].map((y, i) => (
              <g key={y}>
                <rect
                  x="55" y={y}
                  width="140" height="34"
                  rx="7"
                />
                <circle
                  cx="69"
                  cy={y + 17}
                  r="4"
                  className="sk-live-node"
                  style={{
                    animationDelay: i * .6 + "s"
                  }}
                />
                <path
                  d={
                    "M90 " + (y + 17) +
                    "H180"
                  }
                  className="sk-signal-line"
                />
              </g>
            ))}
            <path
              d="M55 27H30V123H55M30 75H55"
              className="sk-signal-line"
            />
          </>
        )}
        {type === "frontend" && (
          <>
            <rect
              x="20" y="15"
              width="200" height="120"
              rx="10"
            />
            <path d="M20 35H220" />
            <rect
              x="34" y="47"
              width="48" height="73"
              rx="5"
            />
            <rect
              x="94" y="47"
              width="111" height="27"
              rx="5"
            />
            <rect
              x="94" y="85"
              width="48" height="35"
              rx="5"
            />
            <rect
              x="153" y="85"
              width="52" height="35"
              rx="5"
            />
            <path
              d="M30 47H210"
              className="sk-scan-line"
            />
          </>
        )}
        {type === "database" && (
          <>
            <ellipse
              cx="120" cy="26"
              rx="52" ry="19"
            />
            <path d="M68 26V122C68 147 172 147 172 122V26" />
            <path d="M68 58C68 83 172 83 172 58" />
            <path d="M68 90C68 115 172 115 172 90" />
            <path
              d="M10 50H58M182 50H230M10 100H58M182 100H230"
              className="sk-signal-line"
            />
            {[45, 75, 105].map((y, i) => (
              <circle
                key={y}
                cx="155"
                cy={y}
                r="3"
                className="sk-live-node"
                style={{
                  animationDelay: i * .4 + "s"
                }}
              />
            ))}
          </>
        )}
        {type === "terminal" && (
          <>
            <rect
              x="20" y="15"
              width="200" height="120"
              rx="9"
            />
            <path d="M20 35H220" />
            <path d="M36 52L45 61L36 70M54 70H78" />
            {[84, 101, 118].map((y, i) => (
              <path
                key={y}
                d={
                  "M36 " + y +
                  "H" + (140 + i * 22)
                }
                className="sk-code-line"
                style={{
                  animationDelay: i * .6 + "s"
                }}
              />
            ))}
            <rect
              x="86" y="58"
              width="8" height="12"
              fill="currentColor"
              className="sk-live-node"
            />
          </>
        )}
        {type === "learning" && (
          <>
            <circle
              cx="120" cy="75"
              r="19"
              className="sk-live-node"
            />
            <g className="sk-research-orbit">
              <ellipse
                cx="120" cy="75"
                rx="85" ry="37"
              />
              <ellipse
                cx="120" cy="75"
                rx="85" ry="37"
                transform="rotate(60 120 75)"
              />
              <ellipse
                cx="120" cy="75"
                rx="85" ry="37"
                transform="rotate(-60 120 75)"
              />
              <circle
                cx="205" cy="75"
                r="5"
                fill="currentColor"
              />
              <circle
                cx="78" cy="32"
                r="4"
                fill="currentColor"
              />
            </g>
          </>
        )}
      </svg>
    </div>
  );
}
function SkillCard({ group, index }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const active = useInView(ref, {
    once: false,
    amount: 0.05,
  });
  function handleMove(event) {
    if (reduce || event.pointerType !== "mouse") {
      return;
    }
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const x =
      (event.clientX - rect.left) / rect.width * 100;
    const y =
      (event.clientY - rect.top) / rect.height * 100;
    element.style.setProperty("--mx", `${x}%`);
    element.style.setProperty("--my", `${y}%`);
    element.style.setProperty(
      "--rx",
      `${(50 - y) * .045}deg`
    );
    element.style.setProperty(
      "--ry",
      `${(x - 50) * .045}deg`
    );
  }
  function handleLeave(event) {
    const element = event.currentTarget;
    element.style.setProperty("--mx", "50%");
    element.style.setProperty("--my", "50%");
    element.style.setProperty("--rx", "0deg");
    element.style.setProperty("--ry", "0deg");
  }
  return (
    <m.div
      ref={ref}
      className={
        `sk-slot ${group.compact ? "is-compact" : ""}`
      }
      initial={
        reduce ? false : {
          opacity: 0,
          y: 24,
        }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: false,
        amount: .1,
      }}
      transition={{
        duration: reduce ? 0 : .55,
        delay: reduce ? 0 : (index % 3) * .06,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <article
        className="sk-card"
        data-active={active && !reduce}
        style={{
          "--sk-color": group.color,
          "--sk-accent":
            `color-mix(in srgb, ${group.color} 60%, var(--c-ink))`,
        }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <div
          className="sk-pattern"
          aria-hidden="true"
        />
        <div
          className="sk-watermark"
          aria-hidden="true"
        >
          <SkillArt type={group.art} />
        </div>
        <SkillBackgroundMotion type={group.art} />

        <div className="sk-header">
          <span className="sk-icon">
            <SkillArt type={group.art} />
          </span>
          <h3 className="sk-title">
            {group.title}
          </h3>
          <span className="sk-index">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <p className="sk-label">
          {group.label}
        </p>
        <ul className="sk-list">
          {group.items.map(name => (
            <Technology
              key={name}
              name={name}
            />
          ))}
        </ul>
        {group.learning && (
          <p className="sk-learning-note">
            Expanding my knowledge through
            continuous learning and experimentation.
          </p>
        )}
      </article>
    </m.div>
  );
}
export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical Expertise"
      title="Technologies I"
      accent="engineer with."
      accentClass="text-accent"
      intro="My technical toolkit combines Python, artificial intelligence, backend engineering, and modern full stack development to build intelligent, practical software solutions."
    >
      <style>{styles}</style>
      <div className="sk-grid">
        {categories.map((group, index) => (
          <SkillCard
            key={group.title}
            group={group}
            index={index}
          />
        ))}
      </div>
    </Section>
  );
}