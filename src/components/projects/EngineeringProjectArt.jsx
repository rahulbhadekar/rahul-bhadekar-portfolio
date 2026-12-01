import { useEffect, useId, useRef, useState } from "react";
const styles = `
.ep-art {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 16px;
  background: radial-gradient(
    ellipse at 50% 45%,
    var(--ep-glow),
    #0a1220 76%
  );
}
.ep-art svg {
  display: block;
  width: 100%;
  height: auto;
}
.ep-float {
  animation: ep-float 5s ease-in-out infinite;
}
.ep-float-alt {
  animation: ep-float 5.8s ease-in-out infinite reverse;
}
.ep-flow {
  stroke-dasharray: 7 15;
  animation: ep-flow 1.8s linear infinite;
}
.ep-spin {
  transform-origin: 300px 150px;
  animation: ep-spin 24s linear infinite;
}
.ep-pulse {
  animation: ep-pulse 2.6s ease-in-out infinite;
}
.ep-wave {
  transform-box: fill-box;
  transform-origin: center;
  animation: ep-wave 1.4s ease-in-out infinite;
}
.ep-scan {
  animation: ep-scan 4s ease-in-out infinite;
}
.ep-chat {
  animation: ep-chat 4.5s ease-in-out infinite;
}
.ep-flight {
  offset-path: path("M100 218 Q225 20 500 100");
  offset-rotate: auto;
  animation: ep-flight 7s ease-in-out infinite;
}
.ep-art[data-active="false"] * {
  animation-play-state: paused !important;
}
@keyframes ep-float {
  50% { transform: translateY(-10px); }
}
@keyframes ep-flow {
  to { stroke-dashoffset: -44; }
}
@keyframes ep-spin {
  to { transform: rotate(360deg); }
}
@keyframes ep-pulse {
  50% { opacity: .35; }
}
@keyframes ep-wave {
  50% { transform: scaleY(.35); }
}
@keyframes ep-scan {
  0%,100% { transform: translateY(0); opacity: 0; }
  25% { opacity: .9; }
  75% { transform: translateY(90px); opacity: .7; }
}
@keyframes ep-chat {
  0%,100% { opacity: .45; }
  50% { opacity: 1; }
}
@keyframes ep-flight {
  0% { offset-distance: 0%; opacity: 0; }
  10%,90% { opacity: 1; }
  100% { offset-distance: 100%; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ep-art * {
    animation: none !important;
  }
  .ep-flight {
    offset-distance: 50%;
  }
}
`;
const themes = {
  ecommerce: {
    color: "#34d399",
    glow: "#134235",
    title: "COMMERCE ENGINE",
  },
  travel: {
    color: "#60a5fa",
    glow: "#173959",
    title: "CONNECTED DESTINATIONS",
  },
  "ai-assistant": {
    color: "#a78bfa",
    glow: "#32234f",
    title: "CONVERSATIONAL INTELLIGENCE",
  },
  environment: {
    color: "#4ade80",
    glow: "#19452e",
    title: "SUSTAINABLE ECOSYSTEM",
  },
};
function Label({ x, y, title, subtitle, color, width = 142 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={width}
        height="44"
        rx="8"
        fill="#142235"
        stroke={color}
        strokeOpacity=".4"
      />
      <circle cx="12" cy="13" r="2.5"
        fill={color} className="ep-pulse" />
      <text x="22" y="17" fontSize="9"
        fill={color} fontWeight="700">
        {title}
      </text>
      <text x="12" y="32" fontSize="8.5"
        fill="#94a3b8">
        {subtitle}
      </text>
    </g>
  );
}
function Circuit({ d, color, delay = 0 }) {
  return (
    <g fill="none" stroke={color}>
      <path d={d} opacity=".14" />
      <path
        d={d}
        strokeWidth="1.8"
        className="ep-flow"
        style={{ animationDelay: `${delay}s` }}
      />
    </g>
  );
}
function Package({ x, y, color, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="ep-float"
        style={{ animationDelay: `${delay}s` }}>
        <path
          d="M0 18L38 0L76 18L38 36Z"
          fill="#286b53" stroke={color}
        />
        <path
          d="M0 18V60L38 78V36Z"
          fill="#164b3b" stroke={color}
        />
        <path
          d="M38 36V78L76 60V18Z"
          fill="#113d32" stroke={color}
        />
        <path
          d="M18 9L56 27V69"
          fill="none" stroke="#a7f3d0"
          strokeOpacity=".7" strokeWidth="5"
        />
        <path
          d="M8 44L27 53M8 50L20 56"
          stroke="#a7f3d0" strokeWidth="2"
        />
      </g>
    </g>
  );
}
function Commerce({ color, uid }) {
  return (
    <g>
      <Circuit d="M0 75H140L220 150H380L460 75H600"
        color={color} />
      <Circuit d="M0 230H130L205 175H395L475 230H600"
        color={color} delay={-1} />
      <ellipse cx="300" cy="244" rx="175" ry="29"
        fill={color} opacity=".055" />
      <g stroke={color} fill="none" opacity=".2">
        <ellipse cx="300" cy="150" rx="210" ry="90" />
        <circle cx="300" cy="150" r="112"
          strokeDasharray="3 8" className="ep-spin" />
      </g>
      <Package x={100} y={70} color={color} />
      <Package x={428} y={42} color={color} delay={-1.8} />
      <Package x={426} y={181} color={color} delay={-3.2} />
      <g className="ep-float-alt">
        <circle cx="300" cy="148" r="83"
          fill={`url(#${uid}-glow)`} />
        <circle cx="300" cy="148" r="69"
          fill="#102f2a" stroke={color}
          strokeOpacity=".7" />
        <g fill="none" stroke="#6ee7b7"
          strokeWidth="5" strokeLinejoin="round"
          strokeLinecap="round">
          <path d="M251 109H265L279 166H328L344 121H268" />
          <path d="M282 138H336M289 151H331" />
          <circle cx="285" cy="184" r="7" />
          <circle cx="325" cy="184" r="7" />
        </g>
        <circle cx="348" cy="98" r="15"
          fill="#34d399" />
        <path d="M342 98L347 103L355 94"
          fill="none" stroke="#052e25"
          strokeWidth="3" strokeLinecap="round" />
      </g>
      <Label x={20} y={12} color={color}
        title="PRODUCT CATALOG"
        subtitle="Product management" />
      <Label x={20} y={225} color={color}
        title="SECURE BACKEND"
        subtitle="Spring Boot + REST" />
      <Label x={438} y={115} color={color}
        title="DATA LAYER"
        subtitle="PostgreSQL" />
    </g>
  );
}
function Travel({ color, uid }) {
  const route = "M100 218 Q225 20 500 100";
  return (
    <g>
      <circle cx="300" cy="150" r="132"
        fill={`url(#${uid}-glow)`} />
      <circle cx="300" cy="150" r="107"
        fill="#142b45" stroke={color}
        strokeOpacity=".65" />
      <g fill="none" stroke={color}
        strokeOpacity=".22">
        <ellipse cx="300" cy="150" rx="46" ry="107" />
        <ellipse cx="300" cy="150" rx="81" ry="107" />
        <ellipse cx="300" cy="150" rx="107" ry="40" />
        <ellipse cx="300" cy="150" rx="107" ry="77" />
        <path d="M193 150H407M300 43V257" />
        <ellipse cx="300" cy="150" rx="245" ry="99"
          transform="rotate(-14 300 150)"
          strokeDasharray="3 9" />
      </g>
      <g fill="#60a5fa" opacity=".25">
        <path d="M225 85L257 65L278 78L271 99L289 114L269 142L248 127L236 108Z" />
        <path d="M315 100L345 72L376 88L386 115L366 129L354 156L329 148L321 126Z" />
        <path d="M331 165L358 152L371 179L352 222L333 208Z" />
      </g>
      <path d={route} stroke={color}
        strokeWidth="1.5" fill="none"
        strokeDasharray="4 7" opacity=".5" />
      <path d={route} stroke="#bfdbfe"
        strokeWidth="2" fill="none"
        className="ep-flow" />
      {[[100,218],[500,100]].map(([x,y],i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="19"
            fill={color} opacity=".16"
            className="ep-pulse" />
          <circle cx={x} cy={y} r="7"
            fill="#93c5fd" stroke="#dbeafe" />
        </g>
      ))}
      <g className="ep-flight">
        <path
          d="M-24 -4L-8 -2L2 -24L9 -24L8 -3L26 0L8 4L9 24L2 24L-8 5L-24 7Z"
          fill="#bfdbfe" stroke="#60a5fa"
          strokeLinejoin="round"
        />
      </g>
      <Label x={22} y={25} color={color}
        title="TRAVEL PLATFORM"
        subtitle="Connected experience" />
      <Label x={435} y={217} color={color}
        title="SECURE SERVICES"
        subtitle="JWT + Spring Boot" />
    </g>
  );
}
function Assistant({ color, uid }) {
  const nodes = Array.from({ length: 10 }, (_, i) => {
    const a = i * Math.PI / 5;
    return [
      300 + Math.cos(a) * 175,
      150 + Math.sin(a) * 105,
    ];
  });
  return (
    <g>
      <circle cx="300" cy="150" r="145"
        fill={`url(#${uid}-glow)`} />
      {nodes.map(([x,y],i) => (
        <g key={i}>
          <Circuit
            d={`M${x} ${y} L300 150`}
            color={color}
            delay={i * -.25}
          />
          <circle cx={x} cy={y} r="4"
            fill={color}
            className="ep-pulse"
            style={{ animationDelay: `${i * -.3}s` }}
          />
        </g>
      ))}
      {[63,82,101].map((r,i) => (
        <circle key={r} cx="300" cy="150" r={r}
          fill="none" stroke={color}
          strokeOpacity=".4"
          strokeDasharray={i === 1 ? "4 12" : undefined}
          className={i === 1 ? "ep-spin" : "ep-pulse"}
        />
      ))}
      <circle cx="300" cy="150" r="51"
        fill="#282341" stroke="#c4b5fd"
        strokeWidth="1.5" />
      {[18,32,54,73,45,60,27,15].map((h,i) => (
        <rect
          key={i}
          x={265 + i * 10}
          y={150 - h / 2}
          width="5"
          height={h}
          rx="2.5"
          fill="#c4b5fd"
          className="ep-wave"
          style={{ animationDelay: `${i * -.12}s` }}
        />
      ))}
      <g transform="translate(22 45)">
        <g className="ep-float">
          <rect width="158" height="62" rx="10"
            fill="#20223b" stroke={color}
            strokeOpacity=".65" />
          <text x="14" y="19" fontSize="9"
            fill="#a78bfa">USER QUERY</text>
          <text x="14" y="38" fontSize="11"
            fill="#e2e8f0">Explain this topic.</text>
          <rect x="14" y="46" width="90" height="3"
            rx="2" fill="#4c4267" />
        </g>
      </g>
      <g transform="translate(420 180)">
        <g className="ep-float-alt">
          <rect width="158" height="75" rx="10"
            fill="#29213f" stroke={color}
            strokeOpacity=".75" />
          <text x="14" y="19" fontSize="9"
            fill="#c4b5fd">AI RESPONSE</text>
          {[120,95,110].map((w,i) => (
            <rect key={i} x="14" y={31+i*11}
              width={w} height="4" rx="2"
              fill="#a78bfa"
              className="ep-chat"
              style={{ animationDelay: `${i * -.4}s` }}
            />
          ))}
        </g>
      </g>
      <Label x={229} y={242} color={color}
        title="GEMINI API"
        subtitle="Generative AI engine" />
    </g>
  );
}
function Environment({ color, uid }) {
  return (
    <g>
      <circle cx="300" cy="150" r="130"
        fill={`url(#${uid}-glow)`} />
      <Circuit color={color}
        d="M0 65H135L185 115H300L415 115L465 65H600" />
      <Circuit color={color}
        d="M0 245H140L205 190H395L460 245H600"
        delay={-1.2} />
      <circle cx="300" cy="150" r="105"
        stroke={color} strokeDasharray="3 9"
        strokeOpacity=".45" fill="none"
        className="ep-spin" />
      <g className="ep-spin"
        stroke="#4ade80" fill="none"
        strokeWidth="5" strokeLinecap="round"
        strokeLinejoin="round">
        <path d="M241 82A91 91 0 0 1 375 100M375 100L356 94M375 100L373 81" />
        <path d="M389 131A91 91 0 0 1 316 240M316 240L329 224M316 240L336 247" />
        <path d="M276 238A91 91 0 0 1 218 112M218 112L202 126M218 112L225 132" />
      </g>
      <g className="ep-float">
        <circle cx="300" cy="150" r="66"
          fill="#143526" stroke={color}
          strokeOpacity=".65" />
        <path d="M271 184Q242 116 350 98Q350 184 271 184Z"
          fill="#23653f" stroke="#86efac"
          strokeWidth="2" />
        <path d="M266 195L330 120M288 168L281 138M305 149L334 151"
          stroke="#86efac" strokeWidth="2.5"
          fill="none" strokeLinecap="round" />
      </g>
      {[
        {x:65,y:102,c:"#60a5fa",t:"PAPER"},
        {x:121,y:147,c:"#fbbf24",t:"PLASTIC"},
        {x:65,y:192,c:"#4ade80",t:"ORGANIC"},
      ].map(({x,y,c,t},i) => (
        <g key={t}>
          <rect x={x} y={y} width="85" height="33"
            rx="6" fill="#142637"
            stroke={c} strokeOpacity=".5" />
          <circle cx={x+11} cy={y+16} r="3"
            fill={c} className="ep-pulse"
            style={{animationDelay:`${i * -.4}s`}} />
          <text x={x+21} y={y+19} fontSize="8"
            fill={c}>{t}</text>
        </g>
      ))}
      <g transform="translate(470 108)">
        <g className="ep-float-alt">
          <path
            d="M0 -27C-20 -27 -28 -9 -22 6L0 36L22 6C28 -9 20 -27 0 -27Z"
            fill="#1e5839" stroke="#86efac"
            strokeWidth="2"
          />
          <circle cy="-5" r="9"
            fill="#86efac" />
        </g>
      </g>
      <Label x={410} y={155} color={color}
        title="RECYCLING"
        subtitle="Center discovery" />
      <Label x={22} y={20} color={color}
        title="WASTE SORTING"
        subtitle="Intelligent organization" />
      <Label x={432} y={230} color={color}
        title="MERN STACK"
        subtitle="Full stack ecosystem" />
    </g>
  );
}
export default function EngineeringProjectArt({ art }) {
  const ref = useRef(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [active, setActive] = useState(false);
  const theme = themes[art] || themes.ecommerce;
  const Visual = {
    ecommerce: Commerce,
    travel: Travel,
    "ai-assistant": Assistant,
    environment: Environment,
  }[art] || Commerce;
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
      className="ep-art"
      data-active={active}
      style={{ "--ep-glow": theme.glow }}
    >
      <style>{styles}</style>
      <svg
        viewBox="0 0 600 300"
        role="img"
        aria-label={`${theme.title} animated illustration`}
        fontFamily="Inter, system-ui, sans-serif"
      >
        <defs>
          <pattern
            id={`${uid}-grid`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path d="M24 0H0V24"
              fill="none" stroke={theme.color}
              strokeOpacity=".045" />
          </pattern>
          <radialGradient id={`${uid}-glow`}>
            <stop offset="0"
              stopColor={theme.color}
              stopOpacity=".24" />
            <stop offset="1"
              stopColor={theme.color}
              stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="300"
          fill={`url(#${uid}-grid)`} />
        <Visual color={theme.color} uid={uid} />
        <text
          x="300"
          y="289"
          fill={theme.color}
          textAnchor="middle"
          fontSize="8"
          letterSpacing="2"
        >
          {theme.title}
        </text>
      </svg>
    </div>
  );
}