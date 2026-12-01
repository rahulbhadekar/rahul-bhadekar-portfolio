import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useScroll, useSpring } from "framer-motion";
import { FileText } from "lucide-react";
import { navLinks, profile } from "../data/portfolio.js";
import ThemeToggle from "./ThemeToggle.jsx";

const ease = [0.22, 1, 0.36, 1];

// Mobile menu links slide in one after another
const menuList = { hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: 0.08 } } };
const menuItem = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35, ease } },
};

const navbarStyles = "\n/* PREMIUM NAVBAR POLISH V3 */\n.nb-premium {\n  background-color: color-mix(\n    in srgb,\n    var(--c-bg) 87%,\n    transparent\n  );\n  box-shadow: 0 6px 28px -22px\n    color-mix(\n      in srgb,\n      var(--c-accent) 30%,\n      transparent\n    );\n}\n/* Original scroll progress with subtle glow */\n.nb-progress {\n  box-shadow: 0 0 10px\n    color-mix(\n      in srgb,\n      var(--c-accent) 30%,\n      transparent\n    );\n  pointer-events: none;\n}\n/* Compact developer branding */\n.nb-brand {\n  min-width: 0;\n}\n.nb-logo {\n  position: relative;\n  isolation: isolate;\n  overflow: hidden;\n  flex-shrink: 0;\n  background: linear-gradient(\n    140deg,\n    color-mix(\n      in srgb,\n      var(--c-accent) 12%,\n      var(--c-surface)\n    ),\n    var(--c-surface)\n  );\n  transition:\n    transform .35s,\n    border-color .35s,\n    box-shadow .35s;\n}\n.nb-brand:hover .nb-logo {\n  transform: translateY(-1px);\n  border-color: var(--c-accent);\n  box-shadow: 0 0 15px\n    color-mix(\n      in srgb,\n      var(--c-accent) 16%,\n      transparent\n    );\n}\n.nb-brand-text {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  justify-content: center;\n  gap: 1px;\n}\n.nb-brand-name {\n  line-height: 1.25;\n  white-space: nowrap;\n  transition: color .3s;\n}\n.nb-brand:hover .nb-brand-name {\n  color: var(--c-accent);\n}\n.nb-brand-role {\n  display: none;\n  color: var(--c-accent);\n  font-family: monospace;\n  font-size: 9px;\n  font-weight: 600;\n  line-height: 1.4;\n  letter-spacing: .13em;\n  text-transform: uppercase;\n}\n@media (min-width: 1280px) {\n  .nb-brand-role {\n    display: block;\n  }\n}\n/* Existing desktop navigation and scroll spy */\n.nb-desktop-links a {\n  white-space: nowrap;\n  border-radius: 8px;\n  transition:\n    color .25s,\n    background-color .25s;\n}\n.nb-desktop-links a:hover {\n  background: color-mix(\n    in srgb,\n    var(--c-accent) 5%,\n    transparent\n  );\n}\n.nb-desktop-links a[aria-current=\"true\"] {\n  color: var(--c-accent);\n  background: color-mix(\n    in srgb,\n    var(--c-accent) 7%,\n    transparent\n  );\n}\n.nb-underline {\n  box-shadow: 0 0 10px\n    color-mix(\n      in srgb,\n      var(--c-accent) 30%,\n      transparent\n    );\n}\n/* Resume and brand hover reflection */\n.nb-logo,\n.nb-resume {\n  isolation: isolate;\n  overflow: hidden;\n}\n.nb-resume {\n  position: relative;\n  transition:\n    border-color .3s,\n    color .3s,\n    box-shadow .3s;\n}\n.nb-logo::after,\n.nb-resume::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  background: linear-gradient(\n    110deg,\n    transparent 30%,\n    color-mix(\n      in srgb,\n      var(--c-accent) 15%,\n      transparent\n    ) 50%,\n    transparent 70%\n  );\n  transform: translateX(-150%);\n}\n.nb-brand:hover .nb-logo::after,\n.nb-resume:hover::after {\n  animation: nb-reflection .85s ease-out;\n}\n.nb-resume:hover {\n  box-shadow: 0 6px 20px -10px\n    color-mix(\n      in srgb,\n      var(--c-accent) 35%,\n      transparent\n    );\n}\n.nb-resume svg {\n  transition: transform .3s;\n}\n.nb-resume:hover svg {\n  transform: translateY(-2px);\n}\n.nb-theme-toggle {\n  transition:\n    border-color .3s,\n    box-shadow .3s;\n}\n.nb-theme-toggle:hover {\n  box-shadow: 0 0 15px\n    color-mix(\n      in srgb,\n      var(--c-accent) 12%,\n      transparent\n    );\n}\n/* Preserve mobile menu entrance */\n.nb-mobile-menu {\n  background: var(--c-bg);\n}\n.nb-mobile-menu > ul {\n  max-height: calc(100vh - 64px);\n  max-height: calc(100dvh - 64px);\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n.nb-mobile-menu a[aria-current=\"true\"] {\n  color: var(--c-accent);\n  background: color-mix(\n    in srgb,\n    var(--c-accent) 6%,\n    transparent\n  );\n}\n@keyframes nb-reflection {\n  to {\n    transform: translateX(150%);\n  }\n}\n/* Prevent crowded navigation on smaller desktops */\n@media (min-width: 1024px)\n  and (max-width: 1279px) {\n  .nb-main {\n    grid-template-columns:\n      auto minmax(0, 1fr) auto;\n    gap: 8px;\n    padding-inline: 20px;\n  }\n  .nb-desktop-links {\n    justify-content: center;\n    gap: 0;\n  }\n  .nb-desktop-links a {\n    padding-inline: 7px;\n    font-size: 12px;\n  }\n  .nb-brand {\n    gap: 8px;\n  }\n  .nb-brand-name {\n    font-size: 15px;\n  }\n}\n/* Small mobile widths */\n@media (max-width: 420px) {\n  .nb-main {\n    padding-inline: 12px;\n    gap: 8px;\n  }\n  .nb-brand {\n    gap: 8px;\n  }\n  .nb-brand-name {\n    font-size: 15px;\n  }\n  .nb-logo {\n    width: 32px;\n    height: 32px;\n  }\n}\n/* Accessibility */\n@media (prefers-reduced-motion: reduce) {\n  .nb-premium *,\n  .nb-premium *::after {\n    transition: none !important;\n    animation: none !important;\n  }\n  .nb-brand:hover .nb-logo,\n  .nb-resume:hover svg {\n    transform: none;\n  }\n}\n";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const headerRef = useRef(null);
  const buttonRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });


// ACCURATE SCROLL SPY V2
  const navigationLock = useRef(null);
  function selectSection(id) {
    navigationLock.current = {
      id,
      until: Date.now() + 2000,
    };
    setActive(id);
    setOpen(false);
  }
  useEffect(() => {
    let frame = 0;
    const ids = [
      "top",
      ...navLinks.map(link => link.id),
    ];
    function updateActive() {
      frame = 0;
      const headerHeight =
        headerRef.current?.offsetHeight || 64;
      const readingLine = headerHeight + 65;
      const lock = navigationLock.current;
      if (lock) {
        const target =
          document.getElementById(lock.id);
        const rect =
          target?.getBoundingClientRect();
        if (
          Date.now() < lock.until &&
          (!rect || rect.top > readingLine ||
            rect.bottom <= readingLine)
        ) {
          return;
        }
        navigationLock.current = null;
      }
      let current = "";
      for (const id of ids) {
        const section =
          document.getElementById(id);
        if (!section) continue;
        const rect =
          section.getBoundingClientRect();
        if (rect.top <= readingLine) {
          current = id === "top" ? "" : id;
        }
      }
      const root = document.documentElement;
      if (
        root.scrollHeight > window.innerHeight &&
        window.scrollY + window.innerHeight >=
          root.scrollHeight - 6
      ) {
        current =
          navLinks[navLinks.length - 1]?.id || "";
      }
      setActive(previous =>
        previous === current
          ? previous
          : current
      );
    }
    function schedule() {
      if (!frame) {
        frame =
          requestAnimationFrame(updateActive);
      }
    }
    function unlock() {
      navigationLock.current = null;
      schedule();
    }
    const observer =
      new ResizeObserver(schedule);
    observer.observe(document.body);
    const mutations =
      new MutationObserver(schedule);
    mutations.observe(document.body, {
      childList: true,
      subtree: true,
    });
    window.addEventListener(
      "scroll", schedule, { passive: true }
    );
    window.addEventListener(
      "resize", schedule
    );
    window.addEventListener(
      "hashchange", schedule
    );
    window.addEventListener(
      "wheel", unlock, { passive: true }
    );
    window.addEventListener(
      "touchstart", unlock, { passive: true }
    );
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener(
        "scroll", schedule
      );
      window.removeEventListener(
        "resize", schedule
      );
      window.removeEventListener(
        "hashchange", schedule
      );
      window.removeEventListener(
        "wheel", unlock
      );
      window.removeEventListener(
        "touchstart", unlock
      );
    };
  }, []);
  // While the menu is open: Escape, a click outside, or growing to desktop width closes it
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = (e) => e.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="nb-premium sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-xl">
      <style>{navbarStyles}</style>
      {/* Reading progress */}
      <m.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="nb-progress absolute inset-x-0 top-0 h-0.5 origin-left bg-linear-to-r from-accent via-blue to-coral"
      />

      <nav
        aria-label="Main"
        className="nb-main mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr]"
      >
        <a href="#top" className="nb-brand group flex items-center gap-3 justify-self-start">
          <span
            aria-hidden="true"
            className="nb-logo grid size-9 place-items-center rounded-lg border border-line bg-surface font-mono text-[13px] font-semibold text-accent transition-colors group-hover:border-accent/60"
          >
            {profile.initials}
          </span>
          <span className="nb-brand-text">
    <span className="nb-brand-name font-display text-lg font-bold tracking-tight text-ink">
      {profile.name}
    </span>
    <span className="nb-brand-role">
      {profile.role}
    </span>
  </span>
          <span className="sr-only">, back to top</span>
        </a>

        <ul className="nb-desktop-links hidden items-center gap-1 lg:flex">
          {navLinks.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => selectSection(id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative block px-3 py-2 font-mono text-[13px] transition-colors hover:text-ink ${
                    isActive ? "text-ink" : "text-muted"
                  }`}
                >
                  {label}
                  {isActive && (
                    <m.span
                      layoutId="nav-underline"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="nb-underline absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-linear-to-r from-accent to-blue"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2 justify-self-end">
          <a
            href={profile.resumeFile}
            download
            className="nb-resume hidden h-10 items-center gap-2 rounded-lg border border-line bg-surface/60 px-3.5 font-mono text-[13px] text-ink transition-colors hover:border-accent/50 hover:text-accent md:inline-flex"
          >
            <FileText className="size-4" aria-hidden="true" />
            Resume
            <span className="sr-only">(PDF)</span>
          </a>
          <ThemeToggle className="nb-theme-toggle" />
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Main menu"
            className="grid size-10 place-items-center rounded-lg border border-line bg-surface/60 text-ink transition-colors hover:border-accent/50 lg:hidden"
          >
            {/* Two lines that cross into an X */}
            <span aria-hidden="true" className="relative block h-2.5 w-4">
              <m.span
                initial={false}
                animate={open ? { y: 4, rotate: 45 } : { y: 0, rotate: 0 }}
                transition={{ duration: 0.3, ease }}
                className="absolute inset-x-0 top-0 h-0.5 rounded-full bg-current"
              />
              <m.span
                initial={false}
                animate={open ? { y: -4, rotate: -45 } : { y: 0, rotate: 0 }}
                transition={{ duration: 0.3, ease }}
                className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-current"
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className="nb-mobile-menu absolute inset-x-0 top-full overflow-hidden border-b border-line bg-bg shadow-2xl shadow-black/30 lg:hidden"
          >
            <m.ul variants={menuList} initial="hidden" animate="show" className="mx-auto max-w-7xl px-5 pt-2 sm:px-8">
              {navLinks.map(({ id, label }, i) => {
                const isActive = active === id;
                return (
                  <m.li key={id} variants={menuItem}>
                    <a
                      href={`#${id}`}
                      onClick={() => selectSection(id)}
                      aria-current={isActive ? "true" : undefined}
                      className={`flex items-center gap-4 border-b border-line/60 py-3.5 font-mono text-[15px] transition-colors hover:text-ink ${
                        isActive ? "text-ink" : "text-muted"
                      }`}
                    >
                      <span aria-hidden="true" className="text-xs text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {label}
                      {isActive && <span aria-hidden="true" className="ml-auto size-1.5 rounded-full bg-accent" />}
                    </a>
                  </m.li>
                );
              })}
              <m.li variants={menuItem} className="py-5">
                <a
                  href={profile.resumeFile}
                  download
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-ink font-mono text-sm font-medium text-bg transition-opacity hover:opacity-90"
                >
                  <FileText className="size-4" aria-hidden="true" />
                  Download Resume
                  <span className="sr-only">(PDF)</span>
                </a>
              </m.li>
            </m.ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
