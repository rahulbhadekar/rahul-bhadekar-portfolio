import { useId, useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Calendar,
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  MapPin,
  ArrowUpRight,
  Code2,
  Sparkles,
} from "lucide-react";
import {
  experience,
  projects,
} from "../data/portfolio.js";
import { GithubIcon } from "./icons.jsx";
import Section from "./Section.jsx";
const EASE = [0.22, 1, 0.36, 1];
const projectRoles = {
  rahultechnotes: {
    role: "AI & Full Stack Developer",
    mark: "RTN",
    color: "#22d3ee",
    type: "Independent Product Development",
  },
  hiresmart: {
    role: "AI Application Developer",
    mark: "HS",
    color: "#a78bfa",
    type: "Independent Software Development",
  },
};
const projectExperience = [
  "rahultechnotes",
  "hiresmart",
].flatMap(id => {
  const project = projects.find(p => p.id === id);
  if (!project) return [];
  return [{
    ...projectRoles[id],
    company: project.title,
    period: null,
    points: [
      project.description,
      ...project.features,
    ],
    tech: project.tech,
    github: project.github,
    live: project.live,
    kind: "project",
  }];
});
const timeline = [
  ...projectExperience,
  ...experience.map((job, index) => ({
    ...job,
    mark: index === 0 ? "ON" : "IBM",
    color: index === 0 ? "#fbbf24" : "#f472b6",
    kind: "internship",
    type: "Internship",
  })),
];
const styles = `
/* PREMIUM CAREER TIMELINE V1 */
.ex-root {
  position: relative;
  min-width: 0;
}
.ex-list {
  display: grid;
  gap: 20px;
}
.ex-item {
  position: relative;
  min-width: 0;
}
.ex-card {
  --mx: 50%;
  --my: 50%;
  position: relative;
  isolation: isolate;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--c-line);
  border-left: 3px solid var(--ex-color);
  border-radius: 21px;
  background:
    linear-gradient(
      125deg,
      color-mix(
        in srgb,
        var(--ex-color) 7%,
        var(--c-surface)
      ),
      color-mix(
        in srgb,
        var(--c-surface) 85%,
        transparent
      )
    );
  backdrop-filter: blur(12px);
  transition:
    transform .35s,
    border-color .35s,
    box-shadow .35s;
}
.ex-card:hover {
  transform: translateY(-3px);
  border-color: color-mix(
    in srgb,
    var(--ex-color) 55%,
    var(--c-line)
  );
  box-shadow: 0 20px 55px -30px
    color-mix(
      in srgb,
      var(--ex-color) 30%,
      transparent
    );
}
.ex-card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(
    400px circle at var(--mx) var(--my),
    color-mix(
      in srgb,
      var(--ex-color) 13%,
      transparent
    ),
    transparent 70%
  );
}
.ex-atmosphere {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.ex-grid {
  position: absolute;
  inset: 0;
  opacity: .12;
  background-image:
    linear-gradient(
      color-mix(
        in srgb,
        var(--ex-color) 18%,
        transparent
      ) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      color-mix(
        in srgb,
        var(--ex-color) 18%,
        transparent
      ) 1px,
      transparent 1px
    );
  background-size: 30px 30px;
}
.ex-glow {
  position: absolute;
  width: 260px;
  height: 260px;
  left: -70px;
  top: -100px;
  border-radius: 50%;
  background: var(--ex-color);
  opacity: .075;
  filter: blur(45px);
  animation: ex-drift 10s ease-in-out infinite;
}
.ex-card[data-active="false"] .ex-glow {
  animation-play-state: paused;
}
@keyframes ex-drift {
  0%,100% {
    transform: translate3d(0,0,0);
  }
  50% {
    transform: translate3d(90px,40px,0);
  }
}
.ex-header {
  position: relative;
  display: grid;
  grid-template-columns:
    minmax(0, 1fr)
    minmax(0, 1.7fr);
  align-items: start;
  gap: 28px;
  width: 100%;
  padding: 26px;
  text-align: left;
  cursor: pointer;
}
.ex-identity {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  min-width: 0;
}
.ex-brand {
  display: grid;
  place-items: center;
  width: 59px;
  height: 59px;
  border-radius: 15px;
  border: 1px solid color-mix(
    in srgb,
    var(--ex-color) 40%,
    var(--c-line)
  );
  background: color-mix(
    in srgb,
    var(--ex-color) 10%,
    var(--c-bg)
  );
  color: var(--ex-accent);
  font-size: 17px;
  font-weight: 800;
  letter-spacing: -.03em;
  transition:
    transform .35s,
    box-shadow .35s;
}
.ex-card:hover .ex-brand {
  transform: translateY(-3px) rotate(-3deg);
  box-shadow: 0 8px 25px
    color-mix(
      in srgb,
      var(--ex-color) 16%,
      transparent
    );
}
.ex-company {
  color: var(--ex-accent);
  font-family: monospace;
  font-size: 14px;
  font-weight: 700;
  overflow-wrap: anywhere;
}
.ex-period {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--c-muted);
  font-size: 12px;
  line-height: 1.6;
}
.ex-type {
  color: var(--ex-accent);
  font-family: monospace;
  font-size: 9px;
  line-height: 1.5;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.ex-role-box {
  min-width: 0;
  padding-right: 38px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.ex-role {
  display: block;
  font-size: clamp(21px, 2.3vw, 30px);
  font-weight: 700;
  letter-spacing: -.04em;
  color: var(--c-ink);
  line-height: 1.2;
}
.ex-point {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--c-muted);
}
.ex-dash {
  width: 12px;
  height: 2px;
  margin-top: 11px;
  border-radius: 8px;
  background: var(--ex-accent);
  flex-shrink: 0;
}
.ex-chevron {
  position: absolute;
  right: 23px;
  top: 24px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--c-line);
  border-radius: 50%;
  color: var(--ex-accent);
  background: var(--c-bg);
  transition: transform .3s;
}
.ex-chevron.is-open {
  transform: rotate(180deg);
}
.ex-panel {
  overflow: hidden;
}
.ex-panel-grid {
  display: grid;
  grid-template-columns:
    minmax(0, 1fr)
    minmax(0, 1.7fr);
  gap: 28px;
  padding: 0 26px 25px;
}
.ex-details {
  min-width: 0;
  grid-column: 2;
  padding-right: 38px;
}
.ex-points {
  display: grid;
  gap: 9px;
}
.ex-tech-block {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px dashed var(--c-line);
}
.ex-tech-title {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 10px;
  font-family: monospace;
  letter-spacing: .12em;
  color: var(--c-muted);
}
.ex-tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 12px;
}
.ex-tech {
  display: inline-flex;
  align-items: center;
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid var(--c-line);
  background: color-mix(
    in srgb,
    var(--c-bg) 82%,
    transparent
  );
  color: var(--c-ink);
  font-size: 11px;
  font-family: monospace;
  transition: transform .25s, border-color .25s;
}
.ex-tech:hover {
  transform: translateY(-3px);
  border-color: var(--ex-color);
}
.ex-links {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 19px;
}
.ex-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 13px;
  border-radius: 9px;
  border: 1px solid var(--c-line);
  background: var(--c-bg);
  color: var(--c-ink);
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  transition: transform .25s, border-color .25s;
}
.ex-link:hover {
  transform: translateY(-3px);
  border-color: var(--ex-color);
}
.ex-link-primary {
  color: #081321;
  background: var(--ex-color);
  border-color: transparent;
}
.ex-toggle-all {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 13px;
  border: 1px solid var(--c-line);
  background: var(--c-surface);
  color: var(--c-accent);
  border-radius: 10px;
  font-family: monospace;
  font-size: 12px;
  cursor: pointer;
}
.ex-header:focus-visible,
.ex-link:focus-visible,
.ex-toggle-all:focus-visible {
  outline: 2px solid var(--c-accent);
  outline-offset: -3px;
}
.ex-node,
.ex-rail {
  display: none;
}
@media (min-width: 1024px) {
  .ex-root {
    padding-left: 54px;
  }
  .ex-rail {
    display: block;
    position: absolute;
    left: 24px;
    top: 40px;
    bottom: 40px;
    width: 2px;
    border-radius: 3px;
    background: var(--c-line);
    overflow: hidden;
  }
  .ex-rail-progress {
    position: absolute;
    inset: 0;
    transform-origin: top;
    background: linear-gradient(
      to bottom,
      #22d3ee,
      #a78bfa,
      #fbbf24,
      #f472b6
    );
  }
  .ex-rail-signal {
    position: absolute;
    left: 0;
    width: 2px;
    height: 70px;
    background: linear-gradient(
      transparent,
      white,
      transparent
    );
    animation: ex-signal 6s linear infinite;
  }
  .ex-root[data-active="false"] .ex-rail-signal {
    animation-play-state: paused;
  }
  .ex-node {
    position: absolute;
    display: block;
    left: -36px;
    top: 34px;
    width: 14px;
    height: 14px;
    border: 3px solid var(--c-bg);
    border-radius: 50%;
    background: var(--ex-color);
    box-shadow: 0 0 14px var(--ex-color);
  }
  .ex-node::after {
    content: "";
    position: absolute;
    inset: -5px;
    border: 1px solid var(--ex-color);
    border-radius: 50%;
    animation: ex-pulse 2.5s ease-out infinite;
  }
  .ex-item[data-active="false"] .ex-node::after {
    animation-play-state: paused;
  }
}
@keyframes ex-signal {
  from {
    top: -70px;
  }
  to {
    top: 100%;
  }
}
@keyframes ex-pulse {
  0% {
    transform: scale(.75);
    opacity: .7;
  }
  100% {
    transform: scale(1.65);
    opacity: 0;
  }
}
@media (max-width: 767px) {
  .ex-header,
  .ex-panel-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
    padding: 18px;
  }
  .ex-panel-grid {
    padding-top: 0;
  }
  .ex-details {
    grid-column: 1;
    padding-right: 0;
  }
  .ex-role-box {
    padding-right: 0;
  }
  .ex-identity {
    padding-right: 42px;
  }
  .ex-chevron {
    right: 16px;
    top: 16px;
  }
  .ex-card {
    backdrop-filter: none;
    border-radius: 16px;
  }
  .ex-point {
    font-size: 13px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ex-root *,
  .ex-root *::before,
  .ex-root *::after {
    animation: none !important;
    transition: none !important;
  }
  .ex-card:hover,
  .ex-tech:hover,
  .ex-link:hover {
    transform: none;
  }
}
/* CAREER BRANDING V2 */
.ex-brand {
  position: relative;
  width: 68px;
  height: 68px;
  overflow: hidden;
  border-radius: 18px;
  background: radial-gradient(
    circle at 30% 25%,
    color-mix(
      in srgb,
      var(--ex-color) 18%,
      transparent
    ),
    var(--c-bg)
  );
}
.ex-brand-art {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
}
.ex-brand-svg {
  width: 52px;
  height: 52px;
  color: var(--ex-accent);
}
.ex-brand-orbit {
  transform-origin: 32px 32px;
  animation: ex-brand-spin 14s linear infinite;
}
.ex-brand-pulse {
  animation: ex-brand-blink 2s ease-in-out infinite;
}
@keyframes ex-brand-spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes ex-brand-blink {
  50% {
    opacity: .25;
  }
}
.ex-card[data-active="false"] .ex-brand-svg * {
  animation-play-state: paused;
}
.ex-brand::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    115deg,
    transparent 25%,
    rgba(255,255,255,.15) 50%,
    transparent 75%
  );
  transform: translateX(-130%);
}
.ex-card:hover .ex-brand::after {
  animation: ex-brand-shine 1.2s ease-out;
}
@keyframes ex-brand-shine {
  to {
    transform: translateX(130%);
  }
}
.ex-company {
  font-size: 15px;
  letter-spacing: -.025em;
}
.ex-tech {
  gap: 7px;
  padding: 7px 11px;
  min-height: 33px;
  border-radius: 9px;
}
.ex-tech-logo {
  width: 17px;
  height: 17px;
  object-fit: contain;
  flex-shrink: 0;
  transition: transform .3s ease;
}
.ex-tech-logo[src*="django-"] {
  background: #f8fafc;
  padding: 2px;
  border-radius: 3px;
}
.ex-tech-symbol {
  color: var(--ex-accent);
  flex-shrink: 0;
}
.ex-tech:hover .ex-tech-logo {
  transform: scale(1.18);
}
.ex-chevron {
  transition:
    transform .35s,
    border-color .35s,
    background .35s,
    box-shadow .35s;
}
.ex-card:hover .ex-chevron {
  border-color: var(--ex-color);
  background: color-mix(
    in srgb,
    var(--ex-color) 10%,
    var(--c-bg)
  );
  box-shadow: 0 0 18px
    color-mix(
      in srgb,
      var(--ex-color) 12%,
      transparent
    );
}
.ex-link {
  min-height: 40px;
}
@media (max-width: 767px) {
  .ex-brand {
    width: 54px;
    height: 54px;
    border-radius: 13px;
  }
  .ex-brand-svg {
    width: 43px;
    height: 43px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ex-brand-svg *,
  .ex-brand::after {
    animation: none !important;
  }
  .ex-tech-logo {
    transition: none !important;
    transform: none !important;
  }
}/* FINAL CAREER POLISH V3 */
.ex-list {
  gap: 18px;
}
.ex-card {
  border-radius: 19px;
  border-top-color: color-mix(
    in srgb,
    var(--ex-color) 18%,
    var(--c-line)
  );
}
.ex-header {
  grid-template-columns:
    minmax(0, .9fr)
    minmax(0, 1.8fr);
  padding: 23px;
  gap: 25px;
}
.ex-panel-grid {
  grid-template-columns:
    minmax(0, .9fr)
    minmax(0, 1.8fr);
  padding: 0 23px 23px;
  gap: 25px;
}
.ex-brand {
  width: 58px;
  height: 58px;
  border-radius: 15px;
}
.ex-brand-svg {
  width: 46px;
  height: 46px;
}
.ex-identity {
  gap: 8px;
}
.ex-role-box {
  gap: 10px;
}
.ex-role {
  text-wrap: balance;
}
.ex-company {
  line-height: 1.5;
}
.ex-point {
  text-wrap: pretty;
  line-height: 1.75;
}
.ex-glow {
  opacity: .12;
}
.ex-grid {
  mask-image: linear-gradient(
    120deg,
    #000,
    transparent 85%
  );
}
/* Animated glass reflection */
.ex-card::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  background: linear-gradient(
    115deg,
    transparent 25%,
    rgba(255,255,255,.025) 40%,
    rgba(255,255,255,.065) 50%,
    rgba(255,255,255,.025) 60%,
    transparent 75%
  );
  transform: translateX(-130%);
}
.ex-card:hover::after {
  animation: ex-card-reflection 1.4s ease-out;
}
@keyframes ex-card-reflection {
  to {
    transform: translateX(130%);
  }
}
/* Premium project action buttons */
.ex-link {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
.ex-link::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    110deg,
    transparent 30%,
    rgba(255,255,255,.15) 50%,
    transparent 70%
  );
  transform: translateX(-140%);
}
.ex-link:hover::before {
  animation: ex-link-shine .9s ease-out;
}
@keyframes ex-link-shine {
  to {
    transform: translateX(140%);
  }
}
.ex-link:hover {
  box-shadow: 0 8px 24px
    color-mix(
      in srgb,
      var(--ex-color) 12%,
      transparent
    );
}
.ex-tech:hover {
  box-shadow: 0 6px 20px
    color-mix(
      in srgb,
      var(--ex-color) 10%,
      transparent
    );
}
/* Tablet and mobile */
@media (max-width: 767px) {
  .ex-header,
  .ex-panel-grid {
    grid-template-columns: minmax(0, 1fr);
    padding: 17px;
    gap: 15px;
  }
  .ex-panel-grid {
    padding-top: 0;
  }
  .ex-brand {
    width: 48px;
    height: 48px;
  }
  .ex-brand-svg {
    width: 38px;
    height: 38px;
  }
  .ex-role {
    font-size: 23px;
  }
  .ex-list {
    gap: 14px;
  }
  .ex-card {
    border-radius: 16px;
  }
  .ex-tech {
    font-size: 10px;
    padding: 6px 9px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ex-card::after,
  .ex-link::before {
    animation: none !important;
  }
}`;
const careerTechLogos = {"PostgreSQL":"/tech-icons/postgresql-original.svg","Django":"/tech-icons/django-plain.svg","React":"/tech-icons/react-original.svg","CSS":"/tech-icons/css3-original.svg","JavaScript":"/tech-icons/javascript-original.svg","HTML":"/tech-icons/html5-original.svg","Python":"/tech-icons/python-original.svg","React.js":"/tech-icons/react-original.svg","Java":"/tech-icons/java-original.svg","Spring Boot":"/tech-icons/spring-original.svg","HTML5":"/tech-icons/html5-original.svg","CSS3":"/tech-icons/css3-original.svg"};

function CareerBrand({ job }) {
  return (
    <span className="ex-brand-art" aria-hidden="true">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="ex-brand-svg"
      >
        <circle
          cx="32" cy="32" r="27"
          stroke="currentColor"
          strokeOpacity=".25"
          strokeDasharray="3 6"
          className="ex-brand-orbit"
        />
        {job.mark === "RTN" ? (
          <g
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          >
            <path d="M32 19Q22 12 12 17V43Q22 39 32 47Q42 39 52 43V17Q42 12 32 19Z" />
            <path d="M32 19V47" />
            <path d="M18 24L26 26M18 31L26 33" />
            <path d="M38 26L46 24M38 33L46 31" />
          </g>
        ) : job.mark === "HS" ? (
          <g
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          >
            <circle cx="32" cy="22" r="7" />
            <path d="M19 44V39Q19 31 32 31Q45 31 45 39V44Z" />
            <path d="M10 18L15 23L21 15" />
            <path d="M44 13L48 19L53 11" />
            <path d="M12 37H17M47 37H52" />
          </g>
        ) : job.mark === "ON" ? (
          <g
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M23 20L11 32L23 44" />
            <path d="M41 20L53 32L41 44" />
            <path d="M36 16L28 48" />
          </g>
        ) : (
          <g
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          >
            <path d="M7 24L32 12L57 24L32 36Z" />
            <path d="M18 30V43Q32 53 46 43V30" />
            <path d="M54 26V44" />
          </g>
        )}
        <circle
          cx="54" cy="10" r="3"
          fill="currentColor"
          className="ex-brand-pulse"
        />
      </svg>
    </span>
  );
}
function CareerTechnology({ tech }) {
  const logo = careerTechLogos[tech];
  return (
    <li className="ex-tech">
      {logo ? (
        <img
          src={logo}
          className="ex-tech-logo"
          alt=""
          width="16"
          height="16"
          loading="lazy"
          decoding="async"
          onError={e => {
            e.currentTarget.style.display = "none";
          }}
        />
      ) : tech.includes("AI") ? (
        <Sparkles
          size={14}
          className="ex-tech-symbol"
          aria-hidden="true"
        />
      ) : (
        <Code2
          size={14}
          className="ex-tech-symbol"
          aria-hidden="true"
        />
      )}
      <span>{tech}</span>
    </li>
  );
}function Point({ children }) {
  return (
    <span className="ex-point">
      <span
        className="ex-dash"
        aria-hidden="true"
      />
      <span>{children}</span>
    </span>
  );
}
function CareerCard({
  job,
  index,
  open,
  onToggle,
}) {
  const ref = useRef(null);
  const id = useId();
  const reduce = useReducedMotion();
  const active = useInView(ref, {
    once: false,
    amount: 0.05,
  });
  const [lead, ...rest] = job.points || [];
  const onMove = e => {
    if (reduce || e.pointerType !== "mouse") {
      return;
    }
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty(
      "--mx",
      `${(e.clientX - rect.left) / rect.width * 100}%`
    );
    el.style.setProperty(
      "--my",
      `${(e.clientY - rect.top) / rect.height * 100}%`
    );
  };
  const onLeave = e => {
    e.currentTarget.style.setProperty(
      "--mx", "50%"
    );
    e.currentTarget.style.setProperty(
      "--my", "50%"
    );
  };
  return (
    <m.li
      ref={ref}
      className="ex-item"
      data-active={active && !reduce}
      style={{
        "--ex-color": job.color,
        "--ex-accent":
          `color-mix(in srgb, ${job.color} 60%, var(--c-ink))`,
      }}
      initial={reduce ? false : {
        opacity: 0,
        y: 22,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: false,
        amount: 0.1,
      }}
      transition={{
        duration: .55,
        ease: EASE,
      }}
    >
      <span
        className="ex-node"
        aria-hidden="true"
      />
      <article
        className="ex-card"
        data-active={active && !reduce}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div
          className="ex-atmosphere"
          aria-hidden="true"
        >
          <div className="ex-grid" />
          <div className="ex-glow" />
        </div>
        <h3>
          <button
            id={`${id}-button`}
            type="button"
            className="ex-header"
            aria-expanded={open}
            aria-controls={`${id}-panel`}
            onClick={onToggle}
          >
            <span className="ex-identity">
              <span
                className="ex-brand"
                aria-hidden="true"
              >
                <CareerBrand job={job} /></span>
              <span className="ex-company">
                {job.company}
              </span>
              {job.period && (
                <span className="ex-period">
                  <Calendar size={13} />
                  {job.period}
                </span>
              )}
              {job.location && (
                <span className="ex-period">
                  <MapPin size={13} />
                  {job.location}
                </span>
              )}
              <span className="ex-type">
                {job.type}
              </span>
            </span>
            <span className="ex-role-box">
              <span className="ex-type">
                {String(index + 1).padStart(2, "0")}
                {" / "}
                {job.kind === "project"
                  ? "PROJECT EXPERIENCE"
                  : "PROFESSIONAL INTERNSHIP"}
              </span>
              <span className="ex-role">
                {job.role}
              </span>
              {lead && (
                <Point>{lead}</Point>
              )}
            </span>
            <span
              className={
                `ex-chevron ${open ? "is-open" : ""}`
              }
              aria-hidden="true"
            >
              <ChevronDown size={16} />
            </span>
          </button>
        </h3>
        <AnimatePresence initial={false}>
          {open && (
            <m.div
              key="panel"
              id={`${id}-panel`}
              role="region"
              aria-labelledby={`${id}-button`}
              className="ex-panel"
              initial={{
                height: 0,
                opacity: 0,
              }}
              animate={{
                height: "auto",
                opacity: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
              }}
              transition={{
                duration: reduce ? 0 : .4,
                ease: EASE,
              }}
            >
              <div className="ex-panel-grid">
                <div className="ex-details">
                  <ul className="ex-points">
                    {rest.map((point, i) => (
                      <li key={i}>
                        <Point>{point}</Point>
                      </li>
                    ))}
                  </ul>
                  {!!job.tech?.length && (
                    <div className="ex-tech-block">
                      <div className="ex-tech-title">
                        <Code2 size={14} />
                        TECHNOLOGIES
                      </div>
                      <ul className="ex-tech-list">
                        {job.tech.map(tech => (
                          <CareerTechnology key={tech} tech={tech} />
                        ))}
                      </ul>
                    </div>
                  )}
                  {(job.github || job.live) && (
                    <div className="ex-links">
                      {job.live && (
                        <a
                          href={job.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ex-link ex-link-primary"
                        >
                          Live Demo
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                      {job.github && (
                        <a
                          href={job.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ex-link"
                        >
                          <GithubIcon className="size-4" />
                          Source Code
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </article>
    </m.li>
  );
}
export default function Experience() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const active = useInView(ref, {
    once: false,
    amount: "some",
  });
  const [open, setOpen] = useState(
    () => new Set(timeline.length ? [0] : [])
  );
  const allOpen =
    open.size === timeline.length;
  const toggle = index => {
    setOpen(previous => {
      const next = new Set(previous);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };
  const toggleAll = () => {
    setOpen(
      allOpen
        ? new Set()
        : new Set(timeline.map((_, i) => i))
    );
  };
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 65%"],
  });
  const progress = useSpring(
    scrollYProgress,
    {
      stiffness: 150,
      damping: 30,
    }
  );
  const scaleY = useTransform(
    progress,
    value => Math.max(0, Math.min(1, value))
  );
  return (
    <Section
      id="experience"
      eyebrow="Professional & Engineering Journey"
      title="Learning. Building."
      accent="Evolving."
      accentClass="text-accent"
      intro="My journey brings together practical internship experience and independent AI-powered product development, combining frontend development, intelligent applications, backend engineering, and modern full stack technologies."
      aside={
        <button
          type="button"
          className="ex-toggle-all"
          onClick={toggleAll}
        >
          {allOpen ? (
            <ChevronsDownUp size={16} />
          ) : (
            <ChevronsUpDown size={16} />
          )}
          {allOpen
            ? "Collapse all"
            : "Expand all"}
        </button>
      }
    >
      <style>{styles}</style>
      <div
        ref={ref}
        className="ex-root"
        data-active={active && !reduce}
      >
        <div
          className="ex-rail"
          aria-hidden="true"
        >
          <m.div
            className="ex-rail-progress"
            style={{
              scaleY: reduce ? 1 : scaleY,
            }}
          />
          <div className="ex-rail-signal" />
        </div>
        <ol className="ex-list">
          {timeline.map((job, i) => (
            <CareerCard
              key={job.company}
              job={job}
              index={i}
              open={open.has(i)}
              onToggle={() => toggle(i)}
            />
          ))}
        </ol>
      </div>
    </Section>
  );
}