import { useEffect, useId, useRef, useState } from "react";
const styles = `
.fp-art {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-width: 0;
  border-radius: 18px;
  background: radial-gradient(
    ellipse at 50% 45%,
    var(--fp-glow),
    #0b1220 75%
  );
}
.fp-art svg {
  display: block;
  width: 100%;
  height: auto;
}
.fp-art .fp-device {
  transform-box: fill-box;
  transform-origin: center;
  animation: fp-float 6s ease-in-out infinite;
}
.fp-art .fp-orbit {
  transform-origin: 300px 175px;
  animation: fp-spin 28s linear infinite;
}
.fp-art .fp-signal {
  stroke-dasharray: 8 90;
  animation: fp-signal 4s linear infinite;
}
.fp-art .fp-overlay {
  animation: fp-overlay 4.5s ease-in-out infinite;
}
.fp-art .fp-overlay-alt {
  animation: fp-overlay 5.5s ease-in-out infinite reverse;
}
.fp-art .fp-pulse {
  animation: fp-pulse 2s ease-in-out infinite;
}
.fp-art .fp-scan {
  animation: fp-scan 5s ease-in-out infinite;
}
.fp-art .fp-cursor {
  animation: fp-blink 1s steps(2,start) infinite;
}
.fp-art .fp-meter {
  transform-origin: center;
  transform-box: fill-box;
  animation: fp-meter 7s ease-in-out infinite;
}
.fp-art[data-active="false"] * {
  animation-play-state: paused !important;
}
@keyframes fp-float {
  0%,100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
@keyframes fp-overlay {
  0%,100% { transform: translateY(0px); }
  50% { transform: translateY(-7px); }
}
@keyframes fp-spin {
  to { transform: rotate(360deg); }
}
@keyframes fp-signal {
  to { stroke-dashoffset: -196; }
}
@keyframes fp-pulse {
  50% { opacity: .35; }
}
@keyframes fp-scan {
  0%,100% { transform: translateY(0); opacity: 0; }
  20% { opacity: .8; }
  80% { transform: translateY(150px); opacity: .6; }
}
@keyframes fp-blink {
  50% { opacity: 0; }
}
@keyframes fp-meter {
  0%,100% { stroke-dashoffset: 18; }
  50% { stroke-dashoffset: 45; }
}
@media (prefers-reduced-motion: reduce) {
  .fp-art * {
    animation: none !important;
  }
}
`;
function Background({ color, uid }) {
  const paths = [
    "M0 60 H85 L145 120 H230",
    "M600 40 H500 L450 95 H375",
    "M0 285 H100 L150 235 H220",
    "M600 300 H510 L445 245 H370",
  ];
  return (
    <g>
      <rect
        width="600"
        height="350"
        fill={`url(#${uid}-grid)`}
      />
      <circle
        cx="300"
        cy="175"
        r="170"
        fill={`url(#${uid}-glow)`}
      />
      <g
        stroke={color}
        fill="none"
        opacity=".2"
      >
        <ellipse
          cx="300" cy="175"
          rx="260" ry="106"
          transform="rotate(-18 300 175)"
        />
        <ellipse
          cx="300" cy="175"
          rx="260" ry="106"
          transform="rotate(18 300 175)"
        />
        <circle
          cx="300" cy="175"
          r="145"
          strokeDasharray="4 13"
          className="fp-orbit"
        />
      </g>
      {paths.map((d, i) => (
        <g key={d} fill="none" stroke={color}>
          <path d={d} opacity=".15" />
          <path
            d={d}
            className="fp-signal"
            strokeWidth="2"
            style={{ animationDelay: `${i * -.8}s` }}
          />
        </g>
      ))}
      {[
        [42, 120], [540, 70],
        [82, 290], [555, 260],
        [180, 30], [430, 320],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="2.5"
          fill={color}
          className="fp-pulse"
          style={{ animationDelay: `${i * -.3}s` }}
        />
      ))}
    </g>
  );
}
function BrowserFrame({ name, children, color, uid }) {
  return (
    <g className="fp-device">
      <rect
        x="91" y="59"
        width="418" height="246"
        rx="14"
        fill="#000"
        opacity=".25"
        filter={`url(#${uid}-shadow)`}
      />
      <rect
        x="91" y="48"
        width="418" height="246"
        rx="12"
        fill="#0b1423"
        stroke={color}
        strokeOpacity=".55"
      />
      <path
        d="M103 48H497Q509 48 509 60V76H91V60Q91 48 103 48Z"
        fill="#213045"
      />
      {["#fb7185", "#fbbf24", "#34d399"].map((c, i) => (
        <circle
          key={c}
          cx={106 + i * 13}
          cy="62"
          r="4"
          fill={c}
        />
      ))}
      <rect
        x="166" y="54"
        width="285" height="16"
        rx="5"
        fill="#101b2c"
      />
      <text
        x="308" y="65"
        textAnchor="middle"
        fontSize="9"
        fill="#94a3b8"
      >
        {name} / application workspace
      </text>
      {children}
    </g>
  );
}
function LearningWorkspace({ color }) {
  return (
    <g>
      <rect
        x="101" y="86"
        width="82" height="197"
        rx="6"
        fill="#142337"
      />
      <text
        x="112" y="105"
        fontSize="12"
        fontWeight="700"
        fill={color}
      >
        RTN
      </text>
      {["Dashboard", "Documents", "AI Assistant", "Library"].map(
        (label, i) => (
          <g key={label}>
            <rect
              x="108" y={121 + i * 29}
              width="68" height="22"
              rx="4"
              fill={i === 2 ? "#164251" : "#1c2b40"}
            />
            <text
              x="115" y={135 + i * 29}
              fontSize="7.5"
              fill={i === 2 ? color : "#94a3b8"}
            >
              {label}
            </text>
          </g>
        )
      )}
      <rect
        x="191" y="86"
        width="162" height="197"
        rx="6"
        fill="#e2e8f0"
      />
      <text
        x="205" y="105"
        fontSize="10"
        fontWeight="700"
        fill="#334155"
      >
        Study Document
      </text>
      {Array.from({ length: 13 }, (_, i) => (
        <rect
          key={i}
          x="205"
          y={118 + i * 11}
          width={i % 4 === 3 ? 83 : 133}
          height="3"
          rx="1.5"
          fill="#94a3b8"
        />
      ))}
      <rect
        x="201" y="163"
        width="142" height="20"
        rx="3"
        fill="#22d3ee"
        opacity=".22"
      />
      <line
        x1="200" x2="344"
        y1="111" y2="111"
        stroke={color}
        strokeWidth="2"
        className="fp-scan"
      />
      <rect
        x="361" y="86"
        width="138" height="197"
        rx="6"
        fill="#14273a"
      />
      <text
        x="373" y="105"
        fontSize="11"
        fontWeight="700"
        fill={color}
      >
        AI Copilot
      </text>
      {[
        "Document analyzed",
        "Extracting key concepts",
        "Generating insights",
      ].map((label, i) => (
        <g key={label}>
          <rect
            x="369" y={119 + i * 43}
            width="121" height="35"
            rx="5"
            fill="#1a3c4c"
            stroke={color}
            strokeOpacity=".18"
          />
          <text
            x="378" y={132 + i * 43}
            fontSize="7.5"
            fill="#a5f3fc"
          >
            {label}
          </text>
          <rect
            x="378" y={139 + i * 43}
            width={88 - i * 9}
            height="3"
            rx="1.5"
            fill="#397082"
          />
        </g>
      ))}
      <rect
        x="369" y="252"
        width="121" height="22"
        rx="5"
        fill="#0c1929"
      />
      <text
        x="378" y="266"
        fontSize="8"
        fill="#94a3b8"
      >
        Ask anything...
      </text>
      <rect
        x="458" y="258"
        width="2" height="9"
        fill={color}
        className="fp-cursor"
      />
    </g>
  );
}
function RecruitmentWorkspace({ color }) {
  return (
    <g>
      <rect
        x="101" y="86"
        width="174" height="197"
        rx="7"
        fill="#1b2036"
      />
      <text
        x="113" y="106"
        fontSize="10"
        fontWeight="700"
        fill={color}
      >
        Candidate Intelligence
      </text>
      <circle
        cx="188" cy="172"
        r="48"
        stroke="#34344f"
        strokeWidth="7"
        fill="#151a2c"
      />
      <circle
        cx="188" cy="172"
        r="48"
        fill="none"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="245 302"
        className="fp-meter"
      />
      <circle
        cx="188" cy="172"
        r="34"
        fill="none"
        stroke={color}
        strokeDasharray="3 8"
        opacity=".4"
      />
      <text
        x="188" y="176"
        fill={color}
        fontSize="25"
        fontWeight="700"
        textAnchor="middle"
      >
        AI
      </text>
      <text
        x="188" y="192"
        fill="#94a3b8"
        fontSize="8"
        textAnchor="middle"
      >
        MATCH ENGINE
      </text>
      <rect
        x="115" y="243"
        width="146" height="25"
        rx="5"
        fill="#302748"
      />
      <circle
        cx="128" cy="255"
        r="3"
        fill={color}
        className="fp-pulse"
      />
      <text
        x="139" y="258"
        fontSize="8"
        fill="#ddd6fe"
      >
        Resume analysis active
      </text>
      <rect
        x="285" y="86"
        width="214" height="197"
        rx="7"
        fill="#151e32"
      />
      {[
        ["Resume Analysis", 132],
        ["Candidate Matching", 154],
        ["Skill Gap Analysis", 100],
        ["Job Recommendations", 145],
      ].map(([label, width], i) => (
        <g key={label}>
          <rect
            x="296" y={96 + i * 45}
            width="192" height="39"
            rx="5"
            fill="#27243d"
          />
          <text
            x="307" y={110 + i * 45}
            fontSize="9"
            fill="#ddd6fe"
          >
            {label}
          </text>
          <rect
            x="307" y={120 + i * 45}
            width="170" height="4"
            rx="2"
            fill="#3c3b55"
          />
          <rect
            x="307" y={120 + i * 45}
            width={width}
            height="4"
            rx="2"
            fill={color}
            className="fp-pulse"
            style={{ animationDelay: `${i * -.4}s` }}
          />
        </g>
      ))}
    </g>
  );
}
function FloatingLabel({
  x, y, title, subtitle, color, alternate
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={alternate ? "fp-overlay-alt" : "fp-overlay"}>
        <rect
          width="158" height="49"
          rx="9"
          fill="#111e30"
          stroke={color}
          strokeOpacity=".8"
        />
        <circle
          cx="23" cy="24"
          r="13"
          fill={color}
          opacity=".12"
        />
        <path
          d="M23 14L26 21L33 24L26 27L23 34L20 27L13 24L20 21Z"
          fill={color}
        />
        <text
          x="44" y="20"
          fontSize="9"
          fontWeight="700"
          fill={color}
        >
          {title}
        </text>
        <text
          x="44" y="34"
          fontSize="8"
          fill="#94a3b8"
        >
          {subtitle}
        </text>
      </g>
    </g>
  );
}
export default function FlagshipProjectArt({ art }) {
  const ref = useRef(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [active, setActive] = useState(false);
  const recruitment = art === "ai-recruitment";
  const color = recruitment ? "#a78bfa" : "#22d3ee";
  const name = recruitment ? "HireSmart" : "RahulTechNotes";
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setActive(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.01 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className="fp-art"
      data-active={active}
      style={{
        "--fp-glow": recruitment ? "#35234f" : "#153d4e",
      }}
    >
      <style>{styles}</style>
      <svg
        viewBox="0 0 600 350"
        role="img"
        aria-label={`${name} animated product illustration`}
        fontFamily="Inter, system-ui, sans-serif"
      >
        <defs>
          <pattern
            id={`${uid}-grid`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M24 0H0V24"
              fill="none"
              stroke={color}
              strokeOpacity=".055"
            />
          </pattern>
          <radialGradient id={`${uid}-glow`}>
            <stop
              offset="0"
              stopColor={color}
              stopOpacity=".2"
            />
            <stop
              offset="1"
              stopColor={color}
              stopOpacity="0"
            />
          </radialGradient>
          <filter
            id={`${uid}-shadow`}
            x="-50%" y="-50%"
            width="200%" height="200%"
          >
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>
        <Background color={color} uid={uid} />
        <BrowserFrame
          name={name}
          color={color}
          uid={uid}
        >
          {recruitment ? (
            <RecruitmentWorkspace color={color} />
          ) : (
            <LearningWorkspace color={color} />
          )}
        </BrowserFrame>
        <FloatingLabel
          x={recruitment ? 12 : 430}
          y={recruitment ? 238 : 254}
          title={
            recruitment
              ? "AI MATCHING"
              : "PDF INTELLIGENCE"
          }
          subtitle={
            recruitment
              ? "Candidate analysis"
              : "Document analysis"
          }
          color={color}
        />
        <FloatingLabel
          x={recruitment ? 430 : 12}
          y={18}
          title={
            recruitment
              ? "RESUME AI"
              : "GEN AI ENGINE"
          }
          subtitle={
            recruitment
              ? "Smart recommendations"
              : "Intelligent responses"
          }
          color={color}
          alternate
        />
        <circle
          cx="300"
          cy="327"
          r="3"
          fill={color}
          className="fp-pulse"
        />
        <text
          x="312"
          y="330"
          fill={color}
          fontSize="8"
          letterSpacing="1.5"
        >
          AI WORKSPACE
        </text>
      </svg>
    </div>
  );
}