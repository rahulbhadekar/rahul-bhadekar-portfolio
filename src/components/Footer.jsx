import { useRef } from "react";
import { m, useInView, useReducedMotionConfig } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { contact, profile } from "../data/portfolio.js";

const ease = [0.22, 1, 0.36, 1];

// The big name's letters rise into place one after another, once, when the name scrolls into view
const nameVariants = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const letterVariants = {
  hidden: { opacity: 0, y: "0.45em" },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

// Footer links; null fields in data/portfolio.js are skipped
const links = [
  contact.linkedin && { label: "LinkedIn", href: contact.linkedin, external: true },
  contact.github && { label: "GitHub", href: contact.github, external: true },
  profile.resumeFile && { label: "Resume (PDF)", href: profile.resumeFile, external: true },
  contact.email && { label: "Email", href: `mailto:${contact.email}` },
].filter(Boolean);



function AuroraWaveBackground() {
  return (
    <div
      className="ft-aurora-background"
      aria-hidden="true"
    >



      <div className="ft-horizon">
        <div className="ft-horizon-grid" />
      </div>
      <svg
        className="ft-energy-waves"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        fill="none"
      >
        {[0, 1].map((group) => (
          <g
            key={group}
            className={
              group === 0
                ? "ft-wave-primary"
                : "ft-wave-secondary"
            }
          >
            {Array.from({ length: 12 }, (_, i) => {
              const offset = i * 9 + group * 28;
              const path =
                "M -90 " + (305 + offset) +
                " C 170 " + (25 + offset) +
                " 350 " + (370 - offset * .5) +
                " 700 " + (205 + offset * .6) +
                " S 1160 " + (45 + offset) +
                " 1530 " + (250 + offset * .7);
              return (
                <path
                  key={i}
                  d={path}
                  className="ft-wave-line"
                  style={{
                    opacity: .3 + i * .035
                  }}
                />
              );
            })}
          </g>
        ))}
        <g className="ft-wave-signals">
          {Array.from({ length: 4 }, (_, i) => (
            <path
              key={i}
              d={
                "M -90 " + (305 + i * 27) +
                " C 170 " + (25 + i * 27) +
                " 350 " + (370 - i * 13.5) +
                " 700 " + (205 + i * 16.2) +
                " S 1160 " + (45 + i * 27) +
                " 1530 " + (250 + i * 18.9)
              }
              style={{
                animationDelay: i * -2 + "s"
              }}
            />
          ))}
        </g>
      </svg>
      <div className="ft-aurora-spotlight" />
    </div>
  );
}
function moveFooterLight(event) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) return;
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  element.style.setProperty(
    "--ft-x",
    (event.clientX - rect.left) /
    rect.width * 100 + "%"
  );
  element.style.setProperty(
    "--ft-y",
    (event.clientY - rect.top) /
    rect.height * 100 + "%"
  );
}
function resetFooterLight(event) {
  event.currentTarget.style.setProperty(
    "--ft-x", "50%"
  );
  event.currentTarget.style.setProperty(
    "--ft-y", "70%"
  );
}
const footerStyles = "\n/* CINEMATIC AURORA WAVES V2 */\n.ft-cinematic {\n  --ft-x: 50%;\n  --ft-y: 70%;\n  isolation: isolate;\n}\n/* Original full-width layout */\n.ft-content {\n  z-index: 1;\n}\n.ft-aurora-background {\n  position: absolute;\n  inset: 0;\n  z-index: 0;\n  overflow: hidden;\n  pointer-events: none;\n  mask-image: linear-gradient(\n    to bottom,\n    transparent,\n    black 25%,\n    black 80%,\n    transparent\n  );\n}\n/* Cinematic ambient aurora */\n.ft-aurora-layer {\n  position: absolute;\n  inset: -10%;\n  will-change: transform;\n  animation: ft-aurora-drift 12s\n    ease-in-out infinite alternate;\n}\n.ft-aurora-cyan {\n  background: radial-gradient(\n    ellipse at 24% 85%,\n    color-mix(\n      in srgb,\n      var(--c-accent) 15%,\n      transparent\n    ),\n    transparent 62%\n  );\n}\n.ft-aurora-violet {\n  background: radial-gradient(\n    ellipse at 70% 75%,\n    color-mix(\n      in srgb,\n      var(--c-violet) 12%,\n      transparent\n    ),\n    transparent 60%\n  );\n  animation-delay: -5s;\n  animation-duration: 15s;\n}\n.ft-aurora-blue {\n  background: radial-gradient(\n    ellipse at 90% 90%,\n    color-mix(\n      in srgb,\n      var(--c-blue) 14%,\n      transparent\n    ),\n    transparent 64%\n  );\n  animation-delay: -8s;\n  animation-duration: 18s;\n}\n/* Flowing digital energy ribbons */\n.ft-energy-waves {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  opacity: .45;\n}\n.ft-wave-primary,\n.ft-wave-secondary {\n  stroke-width: 1.1;\n  transform-origin: center;\n  animation: ft-wave-drift 8s\n    ease-in-out infinite alternate;\n}\n.ft-wave-primary {\n  stroke: var(--c-accent);\n}\n.ft-wave-secondary {\n  stroke: var(--c-violet);\n  animation-delay: -4s;\n  animation-duration: 11s;\n}\n.ft-wave-line {\n  vector-effect: non-scaling-stroke;\n}\n.ft-wave-signals path {\n  stroke: var(--c-accent);\n  stroke-width: 1.8;\n  stroke-linecap: round;\n  stroke-dasharray: 16 300;\n  vector-effect: non-scaling-stroke;\n  opacity: .55;\n  animation: ft-energy-flow 8s linear infinite;\n}\n/* Ambient light follows the pointer */\n.ft-aurora-spotlight {\n  position: absolute;\n  inset: 0;\n  background: radial-gradient(\n    420px circle at var(--ft-x) var(--ft-y),\n    color-mix(\n      in srgb,\n      var(--c-accent) 10%,\n      transparent\n    ),\n    transparent 75%\n  );\n}\n/* Original name and entrance remain unchanged.\n   Only inner letters receive hover effects. */\n.ft-letter {\n  display: inline-block;\n  transition:\n    color .35s ease,\n    text-shadow .35s ease,\n    transform .35s ease;\n}\n@media (hover: hover) and (pointer: fine) {\n  .ft-original-name:hover .ft-letter {\n    text-shadow: 0 0 18px\n      color-mix(\n        in srgb,\n        var(--c-accent) 12%,\n        transparent\n      );\n  }\n  .ft-letter:hover {\n    color: var(--c-accent);\n    transform: translateY(-.035em)\n      scale(1.025);\n    text-shadow: 0 0 24px\n      color-mix(\n        in srgb,\n        var(--c-accent) 35%,\n        transparent\n      );\n  }\n}\n/* Existing text-only footer navigation */\n.ft-cinematic nav a {\n  position: relative;\n}\n.ft-cinematic nav a::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: -5px;\n  height: 1px;\n  background: var(--c-accent);\n  transform: scaleX(0);\n  transform-origin: left;\n  transition: transform .3s ease;\n}\n.ft-cinematic nav a:hover {\n  color: var(--c-accent);\n}\n.ft-cinematic nav a:hover::after,\n.ft-cinematic nav a:focus-visible::after {\n  transform: scaleX(1);\n}\n/* Dark-mode cinematic contrast */\n.dark .ft-energy-waves {\n  opacity: .65;\n}\n.dark .ft-aurora-cyan {\n  background: radial-gradient(\n    ellipse at 24% 85%,\n    color-mix(\n      in srgb,\n      var(--c-accent) 22%,\n      transparent\n    ),\n    transparent 62%\n  );\n}\n.dark .ft-aurora-violet {\n  background: radial-gradient(\n    ellipse at 70% 75%,\n    color-mix(\n      in srgb,\n      var(--c-violet) 18%,\n      transparent\n    ),\n    transparent 60%\n  );\n}\n/* Pause animation outside viewport */\n.ft-cinematic[data-active=\"false\"]\n.ft-aurora-background * {\n  animation-play-state: paused;\n}\n@keyframes ft-aurora-drift {\n  0% {\n    transform:\n      translate3d(-3%, 3%, 0)\n      scale(1);\n  }\n  100% {\n    transform:\n      translate3d(7%, -6%, 0)\n      scale(1.12);\n  }\n}\n@keyframes ft-wave-drift {\n  0% {\n    transform:\n      translateY(8px)\n      scaleY(.98);\n  }\n  100% {\n    transform:\n      translateY(-18px)\n      scaleY(1.12);\n  }\n}\n@keyframes ft-energy-flow {\n  to {\n    stroke-dashoffset: -632;\n  }\n}\n/* Mobile performance */\n@media (max-width: 767px) {\n  .ft-energy-waves,\n  .dark .ft-energy-waves {\n    opacity: .28;\n  }\n  .ft-wave-secondary {\n    opacity: .5;\n  }\n  .ft-wave-signals {\n    display: none;\n  }\n  .ft-aurora-layer {\n    opacity: .65;\n  }\n  .ft-aurora-spotlight {\n    display: none;\n  }\n}\n/* Accessibility */\n@media (prefers-reduced-motion: reduce) {\n  .ft-aurora-background *,\n  .ft-letter,\n  .ft-cinematic nav a::after {\n    animation: none !important;\n    transition: none !important;\n  }\n  .ft-letter:hover {\n    transform: none;\n  }\n  .ft-aurora-layer {\n    will-change: auto;\n  }\n}\n\n/* CINEMATIC HORIZON V3 */\n.ft-original-glow {\n  opacity: .25;\n}\n.ft-aurora-background {\n  mask-image: linear-gradient(\n    to bottom,\n    transparent,\n    black 24%,\n    black 85%,\n    transparent\n  );\n}\n/* Animated 3D perspective horizon */\n.ft-horizon {\n  position: absolute;\n  inset: 0;\n  overflow: hidden;\n  perspective: 360px;\n  perspective-origin: 50% 36%;\n  pointer-events: none;\n  mask-image: linear-gradient(\n    to bottom,\n    transparent 15%,\n    black 62%,\n    black 90%,\n    transparent\n  );\n}\n.ft-horizon-grid {\n  position: absolute;\n  top: 34%;\n  left: -60%;\n  width: 220%;\n  height: 200%;\n  transform: rotateX(58deg);\n  transform-origin: center top;\n  background-image:\n    linear-gradient(\n      to bottom,\n      color-mix(\n        in srgb,\n        var(--c-accent) 20%,\n        transparent\n      ) 1px,\n      transparent 1px\n    ),\n    linear-gradient(\n      to right,\n      color-mix(\n        in srgb,\n        var(--c-accent) 20%,\n        transparent\n      ) 1px,\n      transparent 1px\n    );\n  background-size: 58px 58px;\n  opacity: .35;\n  animation: ft-horizon-travel\n    7s linear infinite;\n}\n.dark .ft-horizon-grid {\n  opacity: .55;\n}\n/* Subtle energy waves */\n.ft-energy-waves {\n  opacity: .24;\n}\n.dark .ft-energy-waves {\n  opacity: .36;\n}\n.ft-wave-primary,\n.ft-wave-secondary {\n  stroke-width: .85;\n  animation-duration: 14s;\n}\n.ft-wave-secondary {\n  opacity: .55;\n  animation-duration: 18s;\n}\n.ft-wave-signals path {\n  stroke-width: 1.2;\n  opacity: .30;\n  stroke-dasharray: 10 350;\n  animation-duration: 12s;\n}\n/* Minimal ambient lighting */\n.ft-aurora-spotlight {\n  background: radial-gradient(\n    300px circle at var(--ft-x) var(--ft-y),\n    color-mix(\n      in srgb,\n      var(--c-accent) 4%,\n      transparent\n    ),\n    transparent 80%\n  );\n}\n/* Preserve original name motion */\n@media (hover: hover) and (pointer: fine) {\n  .ft-original-name:hover .ft-letter {\n    text-shadow: 0 0 12px\n      color-mix(\n        in srgb,\n        var(--c-accent) 7%,\n        transparent\n      );\n  }\n  .ft-letter:hover {\n    color: var(--c-accent);\n    transform:\n      translateY(-.025em)\n      scale(1.015);\n    text-shadow: 0 0 15px\n      color-mix(\n        in srgb,\n        var(--c-accent) 18%,\n        transparent\n      );\n  }\n}\n/* Moving perspective grid */\n@keyframes ft-horizon-travel {\n  from {\n    background-position: 0 0;\n  }\n  to {\n    background-position: 0 58px;\n  }\n}\n/* Smooth, slow waves */\n@keyframes ft-wave-drift {\n  from {\n    transform:\n      translateY(4px)\n      scaleY(1);\n  }\n  to {\n    transform:\n      translateY(-10px)\n      scaleY(1.06);\n  }\n}\n/* Pause off-screen animations */\n.ft-cinematic[data-active=\"false\"]\n.ft-horizon-grid {\n  animation-play-state: paused;\n}\n/* Mobile optimization */\n@media (max-width: 767px) {\n  .ft-horizon-grid,\n  .dark .ft-horizon-grid {\n    opacity: .25;\n    background-size: 42px 42px;\n    animation-name: ft-horizon-mobile;\n  }\n  .ft-energy-waves,\n  .dark .ft-energy-waves {\n    opacity: .19;\n  }\n  .ft-wave-secondary {\n    opacity: .3;\n  }\n  .ft-wave-signals {\n    display: none;\n  }\n}\n@keyframes ft-horizon-mobile {\n  from {\n    background-position: 0 0;\n  }\n  to {\n    background-position: 0 42px;\n  }\n}\n/* Reduced-motion support */\n@media (prefers-reduced-motion: reduce) {\n  .ft-horizon-grid,\n  .ft-energy-waves *,\n  .ft-letter {\n    animation: none !important;\n    transition: none !important;\n  }\n  .ft-letter:hover {\n    transform: none;\n  }\n}\n";

export default function Footer() {
  const year = new Date().getFullYear();
  const nameRef = useRef(null);
  const footerRef = useRef(null);
  const footerVisible = useInView(footerRef, {
    once: false,
    amount: "some"
  });
  const reduceMotion = useReducedMotionConfig();
  // Watch the static name block (not the moving letters) so the reveal fires however the footer is reached
  const nameInView = useInView(nameRef, { once: true, amount: 0.3 });

  return (
    <footer
    ref={footerRef}
    className="relative overflow-hidden border-t border-line ft-cinematic"
    data-active={footerVisible && !reduceMotion}
    onPointerMove={moveFooterLight}
    onPointerLeave={resetFooterLight}
  >
    <style>{footerStyles}</style>

      {/* Faint grid + glow from the bottom edge (teal in dark mode, a soft cream spill in light mode) */}
      <div aria-hidden="true" className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="ft-original-glow pointer-events-none absolute -bottom-48 left-1/2 h-96 w-3xl max-w-full -translate-x-1/2 rounded-full bg-surface blur-3xl dark:bg-accent/15"
      />

      <AuroraWaveBackground />
      <div className="ft-content relative mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8 sm:pt-28">
        <p
          ref={nameRef}
          className="ft-original-name font-display text-[clamp(2.75rem,12vw,9.5rem)] font-bold leading-[0.95] tracking-tighter text-ink"
        >
          <span className="sr-only">{profile.name}</span>
          {/* Solid letters under a static mask fade (bottom stays at 65% so it keeps > 4.5:1 contrast).
              A mask on the wrapper survives the letter animation, unlike bg-clip-text on each letter. */}
          <m.span
            aria-hidden="true"
            className="flex flex-wrap gap-x-[0.22em] gap-y-[0.06em] mask-[linear-gradient(to_bottom,black_35%,rgb(0_0_0/0.65))]"
            variants={nameVariants}
            initial={reduceMotion ? "show" : "hidden"}
            animate={nameInView || reduceMotion ? "show" : "hidden"}
          >
            {profile.name.split(" ").map((word, w) => (
              <span key={w} className="inline-flex">
                {[...word].map((letter, i) => (
                  <m.span key={i} variants={letterVariants} className="inline-block pb-[0.06em]">
                    <span className="ft-letter">{letter}</span>
                  </m.span>
                ))}
              </span>
            ))}
          </m.span>
        </p>
        <p className="mt-5 font-mono text-sm text-muted sm:text-base">
          {profile.role} <span className="text-accent">/</span> {profile.roleAccent}
        </p>

        <div className="mt-14 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-muted">
            © {year} {profile.name}. All rights reserved.
          </p>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs">
              {links.map(({ label, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="text-muted transition-colors hover:text-ink"
                  >
                    {label}
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="#top" className="group inline-flex items-center gap-2 self-start font-mono text-xs text-accent md:self-auto">
            Back to top
            <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
