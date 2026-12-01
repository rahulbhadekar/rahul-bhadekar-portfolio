import { useEffect, useRef, useState } from "react";
import {
  m,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CalendarDays,
  GraduationCap,
  BookOpen,
  Code2,
  Layers,
  Cloud,
} from "lucide-react";
import {
  certifications,
  education,
} from "../data/portfolio.js";
import Section from "./Section.jsx";
const colors = [
  "#22d3ee",
  "#60a5fa",
  "#f472b6",
  "#fbbf24",
];
const certificateIcons = [
  Code2,
  BookOpen,
  Layers,
  Cloud,
];
function cleanIssuer(issuer) {
  return issuer.replace(
    /\s+[^\x00-\x7F]+\s+(Course|Learning) Completed$/,
    " - $1 Completed"
  );
}
function ColumnTitle({ Icon, count, children }) {
  return (
    <div className="ed-column-title">
      <h3>
        <Icon size={17} aria-hidden="true" />
        {children}
      </h3>
      <span>
        {String(count).padStart(2, "0")}
      </span>
    </div>
  );
}
function AcademicMotion({ type }) {
  return (
    <div className="ed-motion-art" aria-hidden="true">
      <svg
        viewBox="0 0 220 160"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {type === "degree" ? (
          <>
            <path
              d="M20 55L110 15L200 55L110 95Z"
              className="ed-outline"
            />
            <path
              d="M55 72V110Q110 145 165 110V72"
              className="ed-outline"
            />
            <path d="M192 60V115" />
            <path
              d="M15 130H48L68 150H205"
              className="ed-signal"
            />
          </>
        ) : type === "diploma" ? (
          <>
            <path
              d="M110 35Q65 8 20 25V125Q65 108 110 145Q155 108 200 125V25Q155 8 110 35Z"
            />
            <path d="M110 35V145" />
            {[50,68,86].map(y => (
              <g key={y}>
                <path d={"M40 " + y + "L90 " + (y+10)}
                  className="ed-signal" />
                <path d={"M130 " + (y+10) + "L180 " + y}
                  className="ed-signal" />
              </g>
            ))}
          </>
        ) : (
          <>
            <rect
              x="35" y="15"
              width="150" height="110"
              rx="9"
            />
            <path
              d="M55 35H165M55 48H140M55 65H115M55 80H105"
              className="ed-signal"
            />
            <g className="ed-medal">
              <circle cx="145" cy="96" r="22" />
              <path d="M134 112L128 145L145 136L162 145L156 112" />
              <path d="M135 96L142 103L155 88" />
            </g>
          </>
        )}
        <circle
          cx="20" cy="130" r="4"
          fill="currentColor"
          className="ed-pulse"
        />
      </svg>
    </div>
  );
}
function AcademicCard({
  children,
  color,
  type,
  index,
  className = "",
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const visible = useInView(ref, {
    once: false,
    amount: .1,
  });
  function move(event) {
    if (reduce || event.pointerType !== "mouse") return;
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const x = Math.max(0, Math.min(100,
      (event.clientX - rect.left) / rect.width * 100
    ));
    const y = Math.max(0, Math.min(100,
      (event.clientY - rect.top) / rect.height * 100
    ));
    element.style.setProperty("--mx", x + "%");
    element.style.setProperty("--my", y + "%");
    element.style.setProperty("--rx", (50-y)*.035 + "deg");
    element.style.setProperty("--ry", (x-50)*.035 + "deg");
  }
  function reset(event) {
    const style = event.currentTarget.style;
    style.setProperty("--mx", "50%");
    style.setProperty("--my", "50%");
    style.setProperty("--rx", "0deg");
    style.setProperty("--ry", "0deg");
  }
  return (
    <m.div
      ref={ref}
      className="ed-slot"
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: .1 }}
      transition={{
        duration: reduce ? 0 : .5,
        delay: reduce ? 0 : index * .05,
      }}
    >
      <article
        className={"ed-card " + className}
        data-active={visible && !reduce}
        style={{
          "--ed-color": color,
          "--ed-accent":
            "color-mix(in srgb, " +
            color + " 65%, var(--c-ink))",
        }}
        onPointerMove={move}
        onPointerLeave={reset}
      >
        <AcademicMotion type={type} />
        {children}
      </article>
    </m.div>
  );
}
function CGPA({ value }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const visible = useInView(ref, {
    once: false,
    amount: .3,
  });
  const [score, setScore] = useState(value);
  useEffect(() => {
    if (!visible || reduce) {
      setScore(value);
      return;
    }
    let frame;
    const start = performance.now();
    function animate(now) {
      const progress = Math.min((now-start)/1000, 1);
      const eased = 1 - Math.pow(1-progress, 3);
      setScore(value * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [visible, reduce, value]);
  const percentage = Math.max(
    0, Math.min(100, value * 10)
  );
  return (
    <div
      ref={ref}
      className="ed-cgpa"
      aria-label={value + " CGPA out of 10"}
    >
      <div aria-hidden="true">
        <strong>{score.toFixed(1)}</strong>
        <span> / 10</span>
        <p>ACADEMIC CGPA</p>
      </div>
      <svg
        viewBox="0 0 64 64"
        className="ed-score-ring"
        aria-hidden="true"
      >
        <circle
          cx="32" cy="32" r="25"
          fill="none"
          stroke="var(--c-line)"
          strokeWidth="4"
        />
        <m.circle
          cx="32" cy="32" r="25"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength="100"
          transform="rotate(-90 32 32)"
          initial={false}
          animate={{
            strokeDasharray:
              (visible || reduce ? percentage : 0) +
              " 100",
          }}
          transition={{ duration: reduce ? 0 : 1 }}
        />
        <text
          x="32" y="36"
          fill="currentColor"
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
        >
          {score.toFixed(1)}
        </text>
      </svg>
    </div>
  );
}
function DegreeCard({ item, index }) {
  const match = item.degree.match(
    /\s*-\s*(\d+(?:\.\d+)?)\s*CGPA\s*$/i
  );
  const title = match
    ? item.degree.slice(0, match.index)
    : item.degree;
  const Icon = index === 0
    ? GraduationCap
    : BookOpen;
  return (
    <AcademicCard
      color={index === 0 ? "#22d3ee" : "#a78bfa"}
      type={index === 0 ? "degree" : "diploma"}
      index={index}
      className="ed-degree"
    >
      <span className="ed-year-watermark" aria-hidden="true">
        {item.year}
      </span>
      <div className="ed-degree-main">
        <div className="ed-brand">
          <Icon size={25} aria-hidden="true" />
        </div>
        <div className="ed-copy">
          <p className="ed-kicker">
            {index === 0 ? "BACHELOR'S DEGREE" : "DIPLOMA"}
          </p>
          <h4>{title}</h4>
          <p className="ed-institution">
  {item.institution.replace(/\s*-\s*RGPV\s*$/i, "")}
</p>
<p className="ed-university">
  <GraduationCap size={15} aria-hidden="true" />
  RGPV University
</p>
          {item.year && (
            <span className="ed-year">
              <CalendarDays size={13} />
              {item.year}
            </span>
          )}
        </div>
      </div>
      {match && <CGPA value={Number(match[1])} />}
    </AcademicCard>
  );
}
const credentialLogos = {"ibm":"/credential-icons/ibm.svg","infosys":"/credential-icons/infosys.svg","cisco":"/credential-icons/cisco.svg"};
function credentialBrand(item) {
  const issuer = item.issuer.toLowerCase();
  if (issuer.includes("cisco")) {
    return {
      key: "cisco",
      label: "CISCO",
      type: "Certificate",
    };
  }
  if (issuer.includes("ibm")) {
    return {
      key: "ibm",
      label: "IBM",
      type: "Digital Badge",
    };
  }
  if (issuer.includes("infosys")) {
    return {
      key: "infosys",
      label: "Infosys",
      type: "Course Completed",
    };
  }
  if (issuer.includes("aws")) {
    return {
      key: "aws",
      label: "AWS",
      type: "Learning Completed",
    };
  }
  return {
    key: "other",
    label: "Course",
    type: "Credential",
  };
}
function CredentialBrand({ item }) {
  const brand = credentialBrand(item);
  const [failed, setFailed] = useState(false);
  const logo = credentialLogos[brand.key];
  return (
    <div
      className="ed-brand ed-credential-brand"
      aria-hidden="true"
    >
      <div className="ed-brand-orbit" />
      <div className="ed-brand-plate">
        {logo && !failed ? (
          <img
            src={logo}
            alt=""
            width="42"
            height="42"
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        ) : (
          <span className="ed-brand-fallback">
            {brand.label}
          </span>
        )}
      </div>
    </div>
  );
}
function CertificateCard({ item, index }) {
  const Icon = certificateIcons[
    index % certificateIcons.length
  ];
  return (
    <AcademicCard
      color={colors[index % colors.length]}
      type="certificate"
      index={index}
      className="ed-certificate"
    >
      <div className="ed-cert-main">
        <CredentialBrand item={item} />
        <div className="ed-copy">
          <h4>{item.name}</h4>
          <p className="ed-issuer">
  {cleanIssuer(item.issuer).split(" - ")[0]}
</p>
<span className="ed-credential-type">
  <Award size={12} aria-hidden="true" />
  {credentialBrand(item).type}
</span>
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-credential"
            >
              View Credential
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
        <Award
          className="ed-award"
          size={18}
          aria-hidden="true"
        />
      </div>
    </AcademicCard>
  );
}
const styles = `
/* PREMIUM ACADEMIC DESIGN V1 */
.ed-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0,1fr));
  gap: 26px;
  align-items: stretch;
}
.ed-column {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}
.ed-column-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 13px;
  border-bottom: 1px solid var(--c-line);
  color: var(--c-muted);
  font: 11px monospace;
  letter-spacing: .13em;
}
.ed-column-title h3 {
  display: flex;
  align-items: center;
  gap: 9px;
  text-transform: uppercase;
}
.ed-column-title svg {
  color: var(--c-accent);
}
.ed-slot {
  flex: 1;
  display: flex;
  min-width: 0;
}
.ed-card {
  --mx: 50%;
  --my: 50%;
  --rx: 0deg;
  --ry: 0deg;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: 100%;
  padding: 22px;
  border: 1px solid var(--c-line);
  border-left: 3px solid var(--ed-color);
  border-radius: 19px;
  background: linear-gradient(
    125deg,
    color-mix(in srgb,var(--ed-color) 8%,var(--c-surface)),
    color-mix(in srgb,var(--c-surface) 90%,transparent)
  );
  transition: transform .3s, border-color .3s,
    box-shadow .3s;
  backdrop-filter: blur(10px);
}
.ed-card:hover {
  transform: perspective(1000px)
    rotateX(var(--rx))
    rotateY(var(--ry))
    translateY(-3px);
  border-color: var(--ed-color);
  box-shadow: 0 18px 45px -25px
    color-mix(in srgb,var(--ed-color) 38%,transparent);
}
.ed-card::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  background: radial-gradient(
    300px circle at var(--mx) var(--my),
    color-mix(in srgb,var(--ed-color) 14%,transparent),
    transparent 75%
  );
}
.ed-card::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    115deg,
    transparent 30%,
    rgba(255,255,255,.06) 50%,
    transparent 70%
  );
  transform: translateX(-140%);
}
.ed-card:hover::after {
  animation: ed-shine 1.3s ease-out;
}
.ed-degree {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 235px;
}
.ed-degree-main,
.ed-cert-main {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}
.ed-copy {
  flex: 1;
  min-width: 0;
}
.ed-brand {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 13px;
  border: 1px solid var(--c-line);
  color: var(--ed-accent);
  background: color-mix(
    in srgb,var(--ed-color) 12%,var(--c-bg)
  );
  transition: transform .3s, box-shadow .3s;
}
.ed-card:hover .ed-brand {
  transform: rotate(-5deg) scale(1.06);
  box-shadow: 0 0 20px
    color-mix(in srgb,var(--ed-color) 20%,transparent);
}
.ed-kicker {
  color: var(--ed-accent);
  font: 10px monospace;
  letter-spacing: .1em;
  margin-bottom: 7px;
}
.ed-degree h4 {
  font-size: clamp(18px,1.8vw,23px);
  line-height: 1.35;
  font-weight: 700;
  color: var(--c-ink);
  letter-spacing: -.025em;
  text-wrap: balance;
}
.ed-institution {
  margin-top: 8px;
  font-size: 13px;
  color: var(--c-muted);
  line-height: 1.65;
}
.ed-year {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 12px;
  padding: 5px 9px;
  border: 1px solid var(--c-line);
  border-radius: 6px;
  background: var(--c-bg);
  color: var(--ed-accent);
  font: 11px monospace;
}
.ed-year-watermark {
  position: absolute;
  right: 9px;
  bottom: -17px;
  font-size: 94px;
  font-weight: 800;
  line-height: 1;
  opacity: .035;
  color: var(--c-ink);
  pointer-events: none;
  z-index: -1;
}
.ed-cgpa {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 17px;
  padding-top: 13px;
  border-top: 1px dashed var(--c-line);
}
.ed-cgpa strong {
  color: var(--ed-accent);
  font-size: 33px;
  line-height: 1;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.ed-cgpa span {
  color: var(--c-muted);
  font-size: 12px;
}
.ed-cgpa p {
  margin-top: 6px;
  font: 9px monospace;
  letter-spacing: .12em;
  color: var(--c-muted);
}
.ed-score-ring {
  width: 62px;
  height: 62px;
  color: var(--ed-accent);
}
.ed-certificate {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 19px 22px;
  min-height: 108px;
}
.ed-cert-main {
  align-items: center;
}
.ed-certificate .ed-brand {
  width: 44px;
  height: 44px;
  border-radius: 11px;
}
.ed-certificate h4 {
  font-size: 17px;
  line-height: 1.4;
  font-weight: 650;
  color: var(--c-ink);
}
.ed-issuer {
  margin-top: 6px;
  color: var(--c-muted);
  font: 11px/1.65 monospace;
  overflow-wrap: anywhere;
}
.ed-award {
  flex-shrink: 0;
  color: var(--ed-accent);
  opacity: .7;
}
.ed-credential {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: 9px;
  color: var(--c-accent);
  font-size: 12px;
}
.ed-credential:hover {
  text-decoration: underline;
}
.ed-credential:focus-visible {
  outline: 2px solid var(--c-accent);
  outline-offset: 3px;
}
.ed-motion-art {
  position: absolute;
  right: -12px;
  bottom: -15px;
  width: 155px;
  color: var(--ed-color);
  opacity: .12;
  z-index: -1;
  pointer-events: none;
  animation: ed-float 7s ease-in-out infinite;
}
.ed-motion-art svg {
  display: block;
  width: 100%;
  height: auto;
}
.ed-certificate .ed-motion-art {
  width: 115px;
  opacity: .1;
}
.ed-signal {
  stroke-dasharray: 5 9;
  animation: ed-flow 3s linear infinite;
}
.ed-pulse {
  animation: ed-pulse 2.5s ease-in-out infinite;
}
.ed-medal {
  transform-origin: 145px 96px;
  animation: ed-medal 6s ease-in-out infinite;
}
.ed-card[data-active="false"] .ed-motion-art,
.ed-card[data-active="false"] .ed-motion-art * {
  animation-play-state: paused;
}
@keyframes ed-shine {
  to { transform: translateX(140%); }
}
@keyframes ed-float {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-9px); }
}
@keyframes ed-flow {
  to { stroke-dashoffset: -56; }
}
@keyframes ed-pulse {
  50% { opacity: .25; }
}
@keyframes ed-medal {
  0%,100% { transform: rotate(-6deg); }
  50% { transform: rotate(6deg); }
}
@media (max-width: 1023px) {
  .ed-grid { gap: 16px; }
  .ed-card { padding: 17px; }
  .ed-brand { width: 42px; height: 42px; }
  .ed-degree-main { gap: 10px; }
}
@media (max-width: 767px) {
  .ed-grid {
    grid-template-columns: 1fr;
    gap: 27px;
  }
  .ed-degree { min-height: 0; }
  .ed-card {
    padding: 17px;
    border-radius: 16px;
    backdrop-filter: none;
  }
  .ed-certificate { min-height: 96px; }
  .ed-certificate h4 { font-size: 15px; }
  .ed-year-watermark { font-size: 75px; }
  .ed-motion-art { opacity: .08; }
}
@media (hover: none) {
  .ed-card:hover { transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .ed-grid *,
  .ed-grid *::before,
  .ed-grid *::after {
    animation: none !important;
    transition: none !important;
  }
  .ed-card:hover,
  .ed-card:hover .ed-brand {
    transform: none;
  }
}
/* PREMIUM CREDENTIAL BRANDING V2 */
.ed-certificate {
  padding: 17px 22px;
}
.ed-cert-main {
  gap: 15px;
}
.ed-certificate .ed-credential-brand {
  position: relative;
  width: 66px;
  height: 66px;
  border-radius: 15px;
  overflow: hidden;
}
.ed-brand-plate {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  padding: 7px;
  border-radius: 10px;
  background: #f8fafc;
  box-shadow: 0 5px 16px
    rgba(0,0,0,.12);
  transition: transform .35s ease;
}
.ed-brand-plate img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.ed-brand-fallback {
  color: #164e80;
  font-size: 10px;
  font-weight: 800;
  text-align: center;
}
.ed-brand-orbit {
  position: absolute;
  inset: 2px;
  border-radius: 13px;
  border: 1px dashed var(--ed-color);
  opacity: .4;
  animation: ed-brand-breathe 3s
    ease-in-out infinite;
}
.ed-card:hover .ed-brand-plate {
  transform: scale(1.06);
}
.ed-credential-brand::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: linear-gradient(
    115deg,
    transparent 25%,
    rgba(255,255,255,.22) 50%,
    transparent 75%
  );
  transform: translateX(-140%);
}
.ed-card:hover .ed-credential-brand::after {
  animation: ed-shine 1.2s ease-out;
}
.ed-credential-type {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: 7px;
  padding: 4px 7px;
  border-radius: 5px;
  color: var(--ed-accent);
  font: 9px monospace;
  border: 1px solid color-mix(
    in srgb,
    var(--ed-color) 23%,
    var(--c-line)
  );
  background: color-mix(
    in srgb,
    var(--ed-color) 8%,
    var(--c-bg)
  );
}
.ed-certificate .ed-motion-art {
  width: 135px;
  opacity: .18;
}
.ed-certificate:hover .ed-motion-art {
  opacity: .28;
}
.ed-card[data-active="false"] .ed-brand-orbit {
  animation-play-state: paused;
}
@keyframes ed-brand-breathe {
  0%,100% {
    opacity: .25;
  }
  50% {
    opacity: .85;
  }
}
@media (max-width: 1023px) {
  .ed-certificate {
    padding: 15px;
  }
  .ed-certificate .ed-credential-brand {
    width: 55px;
    height: 55px;
  }
  .ed-brand-plate {
    width: 41px;
    height: 41px;
    padding: 5px;
  }
  .ed-cert-main {
    gap: 12px;
  }
}
@media (max-width: 380px) {
  .ed-cert-main {
    gap: 9px;
  }
  .ed-award {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ed-brand-orbit,
  .ed-credential-brand::after {
    animation: none !important;
  }
  .ed-card:hover .ed-brand-plate {
    transform: none;
  }
}/* FINAL ACADEMIC POLISH V3 */
.ed-grid {
  gap: 24px;
}
.ed-column {
  gap: 13px;
}
.ed-card {
  border-radius: 19px;
}
.ed-degree {
  min-height: 225px;
  padding: 21px;
}
.ed-degree-main {
  gap: 13px;
}
.ed-degree h4 {
  line-height: 1.35;
}
.ed-year-watermark {
  font-size: 105px;
  opacity: .055;
  transition: transform .5s, opacity .5s;
}
.ed-card:hover .ed-year-watermark {
  transform: translateY(-7px);
  opacity: .09;
}
.ed-degree .ed-motion-art {
  width: 195px;
  opacity: .18;
  transition: opacity .35s;
}
.ed-degree:hover .ed-motion-art {
  opacity: .29;
}
.ed-signal {
  stroke-width: 1.8;
  animation-duration: 2.5s;
}
.ed-cgpa {
  margin-top: 15px;
  padding-top: 12px;
}
.ed-score-ring {
  width: 66px;
  height: 66px;
  transition: filter .35s;
}
.ed-card:hover .ed-score-ring {
  filter: drop-shadow(
    0 0 10px
    color-mix(
      in srgb,
      var(--ed-color) 35%,
      transparent
    )
  );
}
.ed-certificate {
  min-height: 106px;
  padding: 17px 20px;
}
.ed-certificate h4 {
  font-size: 17px;
  text-wrap: balance;
}
.ed-cert-main {
  align-items: center;
  gap: 14px;
}
.ed-issuer {
  font-size: 11px;
  line-height: 1.6;
}
.ed-credential-type {
  margin-top: 6px;
}
.ed-certificate .ed-motion-art {
  width: 145px;
  opacity: .18;
}
.ed-award {
  transition: transform .35s, opacity .35s;
}
.ed-card:hover .ed-award {
  transform: rotate(12deg) scale(1.12);
  opacity: 1;
}
/* Moving academic border light */
.ed-card {
  background-image:
    radial-gradient(
      ellipse at 90% 100%,
      color-mix(
        in srgb,
        var(--ed-color) 7%,
        transparent
      ),
      transparent 65%
    ),
    linear-gradient(
      125deg,
      color-mix(
        in srgb,
        var(--ed-color) 8%,
        var(--c-surface)
      ),
      var(--c-surface)
    );
}
.ed-card[data-active="true"] .ed-pulse {
  animation: ed-academic-signal 2.8s ease-in-out infinite;
}
@keyframes ed-academic-signal {
  0%,100% {
    opacity: .35;
  }
  50% {
    opacity: 1;
  }
}
/* Tablet */
@media (min-width: 768px) and (max-width: 1023px) {
  .ed-grid {
    gap: 16px;
  }
  .ed-degree,
  .ed-certificate {
    padding: 16px;
  }
  .ed-certificate h4 {
    font-size: 15px;
  }
}
/* Mobile */
@media (max-width: 767px) {
  .ed-grid {
    gap: 27px;
  }
  .ed-degree {
    min-height: 0;
    padding: 17px;
  }
  .ed-certificate {
    min-height: 96px;
    padding: 14px;
  }
  .ed-certificate h4 {
    font-size: 15px;
  }
  .ed-certificate .ed-credential-brand {
    width: 52px;
    height: 52px;
  }
  .ed-brand-plate {
    width: 39px;
    height: 39px;
  }
  .ed-year-watermark {
    font-size: 78px;
  }
  .ed-degree .ed-motion-art {
    width: 150px;
    opacity: .10;
  }
  .ed-score-ring {
    width: 56px;
    height: 56px;
  }
  .ed-cgpa strong {
    font-size: 29px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ed-card *,
  .ed-card::before,
  .ed-card::after {
    animation: none !important;
    transition: none !important;
  }
  .ed-card:hover,
  .ed-card:hover .ed-award,
  .ed-card:hover .ed-year-watermark {
    transform: none;
  }
}/* ACADEMIC TYPOGRAPHY V4 */
.ed-degree .ed-institution {
  margin-top: 11px;
  font-size: 16px;
  font-weight: 550;
  line-height: 1.6;
  color: color-mix(
    in srgb,
    var(--c-ink) 88%,
    var(--c-muted)
  );
  letter-spacing: -.015em;
  overflow-wrap: anywhere;
}
.ed-university {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 6px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--ed-accent);
}
.ed-university svg {
  flex-shrink: 0;
  transition: transform .3s ease;
}
.ed-card:hover .ed-university svg {
  transform: translateY(-2px);
}
.ed-degree .ed-year {
  margin-top: 13px;
}
.ed-degree {
  min-height: 240px;
}
@media (max-width: 1023px) {
  .ed-degree .ed-institution {
    font-size: 14px;
  }
}
@media (max-width: 767px) {
  .ed-degree {
    min-height: 0;
  }
  .ed-degree .ed-institution {
    font-size: 14px;
  }
  .ed-university {
    font-size: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ed-university svg {
    transition: none !important;
    transform: none !important;
  }
}`;
export default function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education & Continuous Learning"
      title="My academic"
      accent="journey."
      accentClass="text-amber"
      intro="Building a strong computer science foundation through formal education, practical engineering, and continuous professional learning."
    >
      <style>{styles}</style>
      <div className="ed-grid">
        <div className="ed-column">
          <ColumnTitle
            Icon={GraduationCap}
            count={education.length}
          >
            Education
          </ColumnTitle>
          {education.map((item,index) => (
            <DegreeCard
              key={item.degree}
              item={item}
              index={index}
            />
          ))}
        </div>
        <div className="ed-column">
          <ColumnTitle
            Icon={Award}
            count={certifications.length}
          >
            Courses & Credentials
          </ColumnTitle>
          {certifications.map((item,index) => (
            <CertificateCard
              key={item.name}
              item={item}
              index={index}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}