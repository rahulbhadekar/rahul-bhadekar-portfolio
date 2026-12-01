import { Fragment, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  AtSign,
  Check,
  CircleAlert,
  CircleCheck,
  Copy,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { contact, profile } from "../data/portfolio.js";
import Section, { Reveal } from "./Section.jsx";
import { GithubIcon, LinkedinIcon } from "./icons.jsx";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const stripProtocol = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Lets long emails/URLs wrap after "@" and "/" on narrow screens instead of mid-word
const softBreak = (text) =>
  text.split(/([@/])/).map((part, i) => (
    <Fragment key={i}>
      {part}
      {i % 2 === 1 && <wbr />}
    </Fragment>
  ));

// Direct channels; null fields in data/portfolio.js are skipped
const channels = [
  contact.email && {
    key: "email",
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    copyLabel: "Copy email address",
    openLabel: `Send an email to ${contact.email}`,
    Icon: Mail,
    tile: "bg-accent/10 text-accent",
  },
  contact.linkedin && {
    key: "linkedin",
    label: "LinkedIn",
    value: stripProtocol(contact.linkedin),
    copy: contact.linkedin,
    href: contact.linkedin,
    copyLabel: "Copy LinkedIn profile URL",
    openLabel: "Open LinkedIn profile",
    Icon: LinkedinIcon,
    tile: "bg-blue/10 text-blue",
    external: true,
  },
  contact.phone && {
    key: "phone",
    label: "Phone",
    value: contact.phone,
    href: `tel:${contact.phone.replace(/[^\d+]/g, "")}`,
    copyLabel: "Copy phone number",
    openLabel: `Call ${contact.phone}`,
    Icon: Phone,
    tile: "bg-amber/10 text-amber",
  },
  contact.github && {
    key: "github",
    label: "GitHub",
    value: stripProtocol(contact.github),
    copy: contact.github,
    href: contact.github,
    copyLabel: "Copy GitHub profile URL",
    openLabel: "Open GitHub profile",
    Icon: GithubIcon,
    tile: "bg-coral/10 text-coral",
    external: true,
  },
].filter(Boolean);

const statusTone = {
  error: { className: "text-coral", Icon: CircleAlert },
  success: { className: "text-accent", Icon: CircleCheck },
};

// Placeholder at muted/80 keeps >= 3:1 on both themes' field backgrounds
const fieldClass =
  "block w-full rounded-xl border bg-bg px-4 py-3 text-[15px] text-ink placeholder:text-muted/80 transition-[border-color,box-shadow] duration-200 focus:border-accent focus:outline-hidden focus:ring-4 focus:ring-accent/15 dark:bg-surface-2";

// Secondary buttons: cream in light mode, raised surface in dark mode
const softButton =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-bg text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-accent/50 dark:bg-surface-2";

const iconButton =
  "grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-accent/50 hover:text-accent";

function CardHeader({ Icon, tile, title, subtitle }) {
  return (
    <div className="flex items-center gap-4">
      <span className={`grid size-12 shrink-0 place-items-center rounded-2xl border border-line ${tile}`}>
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{title}</h3>
        <p className="mt-1 font-mono text-xs text-muted">{subtitle}</p>
      </div>
    </div>
  );
}

// fill = grow into spare height (the message box stretches when the two cards share a row)
function Field({ id, label, error, describedBy, multiline = false, fill = false, ...props }) {
  const Tag = multiline ? "textarea" : "input";
  return (
    <div className={fill ? "flex grow flex-col" : undefined}>
      <label htmlFor={id} className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-muted">
        {label}
      </label>
      <Tag
        id={id}
        required
        aria-invalid={error || undefined}
        aria-describedby={error ? describedBy : undefined}
        className={`ct-field ${fieldClass} ${error ? "border-coral" : "border-line"} ${multiline ? "min-h-36 resize-y" : ""} ${fill ? "grow" : ""}`}
        {...props}
      />
    </div>
  );
}

// Copy icon that morphs into a check mark after a successful copy
function CopyButton({ copied, label, onCopy }) {
  return (
    <button type="button" onClick={onCopy} aria-label={label} className={iconButton}>
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={copied ? "done" : "copy"}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="grid place-items-center"
        >
          {copied ? <Check className="size-4 text-accent" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        </m.span>
      </AnimatePresence>
    </button>
  );
}


function ContactArtwork({ type }) {
  return (
    <div className="ct-art" aria-hidden="true">
      <svg
        viewBox="0 0 260 180"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {type === "message" ? (
          <>
            <rect
              x="65" y="28"
              width="155" height="100"
              rx="12"
            />
            <path d="M65 40L142 94L220 40" />
            <path d="M65 128L118 76M220 128L169 76" />
            <path
              d="M10 150H70L100 165H250"
              className="ct-signal"
            />
            <path
              d="M15 80H40V25H85"
              className="ct-signal"
            />
            <circle cx="40" cy="25" r="4"
              className="ct-node" />
            <circle cx="100" cy="165" r="4"
              className="ct-node" />
          </>
        ) : (
          <>
            <path
              d="M25 30H100V85H180V150H240"
              className="ct-signal"
            />
            <path
              d="M25 150H80V85H150V30H240"
              className="ct-signal"
            />
            {[
              [25,30],
              [100,85],
              [180,150],
              [25,150],
              [150,30],
              [240,150]
            ].map(([x,y],i) => (
              <g key={i}>
                <circle
                  cx={x} cy={y} r="8"
                  opacity=".5"
                />
                <circle
                  cx={x} cy={y} r="3"
                  className="ct-node"
                  style={{
                    animationDelay: i * .4 + "s"
                  }}
                />
              </g>
            ))}
          </>
        )}
      </svg>
    </div>
  );
}
function moveContactLight(event) {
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
    "--ct-x",
    (event.clientX - rect.left) /
    rect.width * 100 + "%"
  );
  element.style.setProperty(
    "--ct-y",
    (event.clientY - rect.top) /
    rect.height * 100 + "%"
  );
}
function resetContactLight(event) {
  event.currentTarget.style.setProperty(
    "--ct-x", "50%"
  );
  event.currentTarget.style.setProperty(
    "--ct-y", "30%"
  );
}

const contactStyles = "\n/* PREMIUM CONTACT MOTION V1 */\n.ct-panel {\n  --ct-x: 50%;\n  --ct-y: 30%;\n  --ct-color: #22d3ee;\n  position: relative;\n  isolation: isolate;\n  overflow: hidden;\n  background:\n    radial-gradient(\n      350px circle at var(--ct-x) var(--ct-y),\n      color-mix(\n        in srgb,\n        var(--ct-color) 12%,\n        transparent\n      ),\n      transparent 75%\n    ),\n    linear-gradient(\n      125deg,\n      color-mix(\n        in srgb,\n        var(--ct-color) 7%,\n        var(--c-surface)\n      ),\n      var(--c-surface)\n    );\n  transition:\n    border-color .35s,\n    box-shadow .35s;\n}\n.ct-social-panel {\n  --ct-color: #60a5fa;\n}\n.ct-panel:hover,\n.ct-panel:focus-within {\n  border-color: color-mix(\n    in srgb,\n    var(--ct-color) 50%,\n    var(--c-line)\n  );\n  box-shadow: 0 20px 45px -28px\n    color-mix(\n      in srgb,\n      var(--ct-color) 30%,\n      transparent\n    );\n}\n.ct-art {\n  position: absolute;\n  right: -16px;\n  bottom: -12px;\n  width: min(55%, 290px);\n  color: var(--ct-color);\n  opacity: .15;\n  z-index: -1;\n  pointer-events: none;\n  transition: opacity .35s;\n}\n.ct-art svg {\n  display: block;\n  width: 100%;\n  height: auto;\n}\n.ct-panel:hover .ct-art {\n  opacity: .25;\n}\n.ct-signal {\n  stroke-dasharray: 5 13;\n  animation: ct-data-flow 3s linear infinite;\n}\n.ct-node {\n  fill: currentColor;\n  animation: ct-node-pulse 2.8s ease-in-out infinite;\n}\n.ct-root[data-active=\"false\"] .ct-art * {\n  animation-play-state: paused;\n}\n/* Form fields: preserve existing dimensions */\n.ct-field {\n  transition:\n    border-color .25s,\n    box-shadow .25s,\n    background-color .25s;\n}\n.ct-field:hover:not([aria-invalid=\"true\"]) {\n  border-color: color-mix(\n    in srgb,\n    var(--ct-color) 45%,\n    var(--c-line)\n  );\n}\n.ct-field:focus:not([aria-invalid=\"true\"]) {\n  border-color: var(--c-accent);\n  box-shadow: 0 0 0 3px\n    color-mix(\n      in srgb,\n      var(--ct-color) 10%,\n      transparent\n    );\n}\n/* Individual social-channel colors */\n.ct-channel {\n  --channel-color: #22d3ee;\n  transition:\n    transform .3s,\n    border-color .3s,\n    box-shadow .3s;\n}\n.ct-channel[data-channel=\"linkedin\"] {\n  --channel-color: #60a5fa;\n}\n.ct-channel[data-channel=\"phone\"] {\n  --channel-color: #fbbf24;\n}\n.ct-channel[data-channel=\"github\"] {\n  --channel-color: #f472b6;\n}\n.ct-channel:hover,\n.ct-channel:focus-within {\n  border-color: color-mix(\n    in srgb,\n    var(--channel-color) 55%,\n    var(--c-line)\n  );\n  box-shadow: 0 8px 25px -15px\n    color-mix(\n      in srgb,\n      var(--channel-color) 35%,\n      transparent\n    );\n}\n.ct-channel > span:first-child {\n  transition:\n    transform .3s,\n    box-shadow .3s;\n}\n.ct-channel:hover > span:first-child {\n  transform: scale(1.08);\n  box-shadow: 0 0 18px\n    color-mix(\n      in srgb,\n      var(--channel-color) 18%,\n      transparent\n    );\n}\n.ct-channel button,\n.ct-channel a {\n  transition:\n    transform .25s,\n    color .25s,\n    border-color .25s;\n}\n.ct-channel button:hover,\n.ct-channel a:hover {\n  transform: translateY(-2px);\n  border-color: var(--channel-color);\n}\n/* Preserve existing button placement */\n.ct-whatsapp:hover {\n  border-color: #34d399;\n  box-shadow: 0 7px 24px #10b98115;\n}\n.ct-whatsapp svg {\n  color: var(--c-emerald, #10b981);\n}\n.ct-resume:hover {\n  box-shadow: 0 7px 24px\n    color-mix(\n      in srgb,\n      var(--ct-color) 15%,\n      transparent\n    );\n}\n.ct-panel button:focus-visible,\n.ct-panel a:focus-visible {\n  outline: 2px solid var(--c-accent);\n  outline-offset: 3px;\n}\n@keyframes ct-data-flow {\n  to { stroke-dashoffset: -72; }\n}\n@keyframes ct-node-pulse {\n  0%,100% { opacity: .3; }\n  50% { opacity: 1; }\n}\n@media (hover: hover) and (pointer: fine) {\n  .ct-channel:hover {\n    transform: translateX(3px);\n  }\n}\n@media (max-width: 767px) {\n  .ct-art {\n    width: 45%;\n    opacity: .09;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .ct-root *,\n  .ct-root *::before,\n  .ct-root *::after {\n    animation: none !important;\n    transition: none !important;\n  }\n  .ct-channel:hover,\n  .ct-channel:hover > span:first-child,\n  .ct-channel button:hover,\n  .ct-channel a:hover {\n    transform: none;\n  }\n}\n\n/* FINAL CONTACT POLISH V3 */\n.ct-panel::before {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: -1;\n  background-image:\n    linear-gradient(\n      var(--ct-color) 1px,\n      transparent 1px\n    ),\n    linear-gradient(\n      90deg,\n      var(--ct-color) 1px,\n      transparent 1px\n    );\n  background-size: 34px 34px;\n  opacity: .045;\n  mask-image: radial-gradient(\n    ellipse at bottom right,\n    black,\n    transparent 75%\n  );\n}\n.ct-panel:hover::before {\n  opacity: .08;\n}\n.ct-panel::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: 2;\n  background: linear-gradient(\n    115deg,\n    transparent 35%,\n    rgba(255,255,255,.035) 50%,\n    transparent 65%\n  );\n  transform: translateX(-140%);\n}\n.ct-panel:hover::after {\n  animation: ct-reflection 1.6s ease-out;\n}\n.ct-art {\n  opacity: .20;\n}\n.ct-panel:hover .ct-art {\n  opacity: .30;\n}\n.ct-signal {\n  animation-duration: 2.4s;\n  stroke-width: 1.8;\n}\n.ct-availability {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  margin-top: 5px;\n  color: var(--c-emerald);\n  font-family: monospace;\n  font-size: 10px;\n  font-weight: 600;\n}\n.ct-availability-dot {\n  position: relative;\n  width: 7px;\n  height: 7px;\n  flex-shrink: 0;\n  border-radius: 50%;\n  background: var(--c-emerald);\n}\n.ct-availability-dot::after {\n  content: \"\";\n  position: absolute;\n  inset: -3px;\n  border: 1px solid var(--c-emerald);\n  border-radius: 50%;\n  animation: ct-available-pulse\n    2.5s ease-out infinite;\n}\n.ct-root[data-active=\"false\"]\n.ct-availability-dot::after {\n  animation-play-state: paused;\n}\n.ct-whatsapp {\n  transition:\n    transform .25s,\n    border-color .25s,\n    box-shadow .25s,\n    background-color .25s;\n}\n.ct-whatsapp:hover {\n  background-color: color-mix(\n    in srgb,\n    #10b981 10%,\n    var(--c-surface)\n  );\n}\n.ct-whatsapp svg,\n.ct-resume svg {\n  transition: transform .3s;\n}\n.ct-whatsapp:hover svg {\n  transform: rotate(-8deg) scale(1.12);\n}\n.ct-channel:hover > span:first-child {\n  color: color-mix(\n    in srgb,\n    var(--channel-color) 65%,\n    var(--c-ink)\n  );\n}\n.ct-field:focus:not([aria-invalid=\"true\"]) {\n  box-shadow:\n    0 0 0 3px\n    color-mix(\n      in srgb,\n      var(--ct-color) 10%,\n      transparent\n    ),\n    0 0 22px\n    color-mix(\n      in srgb,\n      var(--ct-color) 5%,\n      transparent\n    );\n}\n@keyframes ct-reflection {\n  to {\n    transform: translateX(140%);\n  }\n}\n@keyframes ct-available-pulse {\n  0% {\n    transform: scale(.8);\n    opacity: .8;\n  }\n  100% {\n    transform: scale(2);\n    opacity: 0;\n  }\n}\n@media (max-width: 767px) {\n  .ct-art {\n    opacity: .10;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .ct-panel::after,\n  .ct-availability-dot::after {\n    animation: none !important;\n  }\n  .ct-whatsapp:hover svg,\n  .ct-resume:hover svg {\n    transform: none;\n  }\n}\n";

export default function Contact() {
  const contactRootRef = useRef(null);
  const reduceContactMotion = useReducedMotion();
  const contactVisible = useInView(
    contactRootRef,
    { once: false, amount: "some" }
  );

  const uid = useId();
  const ids = { name: `${uid}-name`, email: `${uid}-email`, message: `${uid}-message`, status: `${uid}-status` };
  const formRef = useRef(null);
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [invalid, setInvalid] = useState({});
  const [status, setStatus] = useState(null); // { tone: "error" | "success", text }
  const [copied, setCopied] = useState(null); // key of the channel just copied
  const [copyNote, setCopyNote] = useState(null); // { tone, text }
  const copyTimer = useRef();

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (invalid[name]) setInvalid((f) => ({ ...f, [name]: false }));
    if (status?.tone === "error") setStatus(null);
  };

  // Checks the given fields; flags the failing ones, explains the first problem and focuses it
  const check = (fields) => {
    const problems = {
      name: !values.name.trim() && "Please add your name.",
      email: !EMAIL_PATTERN.test(values.email.trim()) && "Please enter a valid email address.",
      message: values.message.trim().length < 10 && "Please write a message of at least 10 characters.",
    };
    const failed = fields.filter((field) => problems[field]);
    setInvalid(Object.fromEntries(failed.map((field) => [field, true])));
    if (!failed.length) return true;
    setStatus({ tone: "error", text: problems[failed[0]] });
    formRef.current?.elements.namedItem(failed[0])?.focus();
    return false;
  };

  // No backend: hand the message to the visitor's email app
  const onSubmit = (e) => {
    e.preventDefault();
    if (!check(["name", "email", "message"])) return;
    const name = values.name.trim();
    const subject = `Portfolio enquiry from ${name}`;
    const body = `${values.message.trim()}\n\nFrom: ${name} (${values.email.trim()})`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus({ tone: "success", text: `Opening your email app… If nothing happens, write to ${contact.email}.` });
  };


  // WHATSAPP DIRECT CONNECT V2
  const rawWhatsApp = String(
    contact.whatsapp || contact.phone || ""
  ).replace(/\D/g, "");
  const whatsappNumber =
    rawWhatsApp.length === 10
      ? "91" + rawWhatsApp
      : rawWhatsApp;
  const sendWhatsApp = () => {
    if (!/^\d{7,15}$/.test(whatsappNumber)) {
      setStatus({
        tone: "error",
        text: "WhatsApp contact is unavailable."
      });
      return;
    }
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();
    const text = [
      "Hi Rahul,",
      message ||
        "I came across your portfolio and would like to connect with you regarding an opportunity.",
      name ? "Name: " + name : "",
      email ? "Email: " + email : ""
    ].filter(Boolean).join("\n\n");
    const url =
      "https://wa.me/" +
      whatsappNumber +
      "?text=" +
      encodeURIComponent(text);
    window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );
    setStatus({
      tone: "success",
      text: "Opening WhatsApp. Please send your message from the chat."
    });
  };
  const copyChannel = async (item) => {
    clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(item.copy ?? item.value);
      setCopied(item.key);
      setCopyNote({ tone: "success", text: `${item.label} copied to clipboard.` });
    } catch {
      setCopied(null);
      setCopyNote({ tone: "error", text: `Couldn't copy automatically. Please copy the ${item.label} details by hand.` });
    }
    copyTimer.current = setTimeout(() => {
      setCopied(null);
      setCopyNote(null);
    }, 2500);
  };

  const StatusIcon = status && statusTone[status.tone].Icon;

  return (
    <Section
  id="contact"
  eyebrow="Get In Touch"
  title="Let's connect and"
  accent="build together"
  accentClass="text-accent"
  intro="Open to Python development, artificial intelligence, backend engineering and full stack opportunities. Have a role, project idea or collaboration in mind? Let's connect and build something meaningful."
>
      <div
    ref={contactRootRef}
    className="relative isolate ct-root"
    data-active={contactVisible && !reduceContactMotion}
  >
    <style>{contactStyles}</style>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Send Message */}
          <Reveal className="min-w-0">
            <div
    className="card flex h-full flex-col p-5 sm:p-8 ct-panel ct-message-panel"
    onPointerMove={moveContactLight}
    onPointerLeave={resetContactLight}
  >
    <ContactArtwork type="message" />
              <CardHeader
                Icon={MessageSquare}
                tile="bg-accent/10 text-accent"
                title="Send Message"
                subtitle="Opens in your email app, ready to send"
              />

              <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-8 flex flex-1 flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    id={ids.name}
                    name="name"
                    label="Your Name"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={values.name}
                    onChange={onChange}
                    error={invalid.name}
                    describedBy={ids.status}
                  />
                  <Field
                    id={ids.email}
                    name="email"
                    type="email"
                    label="Your Email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={onChange}
                    error={invalid.email}
                    describedBy={ids.status}
                  />
                </div>
                <Field
                  id={ids.message}
                  name="message"
                  label="Message"
                  multiline
                  fill
                  rows={5}
                  placeholder="Tell me about the role, project or question…"
                  value={values.message}
                  onChange={onChange}
                  error={invalid.message}
                  describedBy={ids.status}
                />

                <div className="flex flex-col gap-3 sm:flex-row">
                  {/* ::before is the shine: parked off the left edge, swept across on hover, snaps back on leave */}
                  <button
                    type="submit"
                    className="group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-bg shadow-[0_10px_30px_-14px_var(--c-accent)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-14px_var(--c-accent)] before:absolute before:inset-y-0 before:left-0 before:-z-10 before:w-1/3 before:-translate-x-full before:-skew-x-12 before:bg-linear-to-r before:from-transparent before:via-bg/45 before:to-transparent hover:before:translate-x-[400%] hover:before:transition-transform hover:before:duration-700 hover:before:ease-out motion-reduce:before:hidden dark:before:via-ink/40"
                  >
                    Send Message
                    <Send
                      className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                  {whatsappNumber && (
                    <button
                      type="button"
                      onClick={sendWhatsApp}
                      className={`ct-whatsapp ${softButton} px-6 py-3.5`}
                    >
                      <MessageCircle className="size-4 text-accent" aria-hidden="true" />
                      Send via WhatsApp
                      <span className="sr-only">(opens in a new tab)</span>
                    </button>
                  )}
                </div>

                <p id={ids.status} role="status" className={`min-h-5 text-sm ${status ? statusTone[status.tone].className : ""}`}>
                  {status && (
                    <m.span
                      key={status.text}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="inline-flex items-start gap-2"
                    >
                      <StatusIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      <span className="wrap-break-word">{status.text}</span>
                    </m.span>
                  )}
                </p>
              </form>
            </div>
          </Reveal>

          {/* Let's Connect */}
          <Reveal delay={0.1} className="min-w-0">
            <div
    className="card flex h-full flex-col p-5 sm:p-8 ct-panel ct-social-panel"
    onPointerMove={moveContactLight}
    onPointerLeave={resetContactLight}
  >
    <ContactArtwork type="network" />
              <CardHeader
                Icon={AtSign}
                tile="bg-blue/10 text-blue"
                title="Let's Connect"

subtitle={
  <span>
    <span className="block">
      Or reach me directly
    </span>
    <span className="ct-availability">
      <span
        className="ct-availability-dot"
        aria-hidden="true"
      />
      Open to opportunities
    </span>
  </span>
}
              />

              <ul className="mt-8 space-y-3">
                {channels.map((item) => {
                  const { Icon } = item;
                  return (
                    // Mobile: value drops under the label so it gets the full width. sm+: one row.
                    <li
                      key={item.key}
                      data-channel={item.key}
                      className="ct-channel grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 rounded-2xl border border-line bg-bg/60 p-3 transition-colors hover:border-accent/40 sm:gap-x-4 sm:p-4 dark:bg-surface-2/50"
                    >
                      <span className={`row-start-1 row-end-3 grid size-10 place-items-center rounded-xl ${item.tile}`}>
                        <Icon className="size-4.5" aria-hidden="true" />
                      </span>
                      <p className="col-start-2 row-start-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:self-end">
                        {item.label}
                      </p>
                      <p className="col-start-2 col-end-4 row-start-2 min-w-0 text-sm font-medium text-ink wrap-break-word sm:col-end-3 sm:self-start sm:text-[15px]">
                        {softBreak(item.value)}
                      </p>
                      <div className="col-start-3 row-start-1 flex items-center gap-1.5 sm:row-end-3">
                        <CopyButton copied={copied === item.key} label={item.copyLabel} onCopy={() => copyChannel(item)} />
                        <a
                          href={item.href}
                          {...(item.external && { target: "_blank", rel: "noopener noreferrer" })}
                          className={iconButton}
                        >
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                          <span className="sr-only">
                            {item.openLabel}
                            {item.external && " (opens in a new tab)"}
                          </span>
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <p
                role="status"
                className={`mt-3 min-h-5 font-mono text-xs ${copyNote ? statusTone[copyNote.tone].className : ""}`}
              >
                {copyNote?.text}
              </p>

              <div className="mt-auto pt-6">
                <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-start gap-2 text-sm text-muted">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {profile.location}
                  </p>
                  <a
                    href={profile.resumeFile}
                    download
                    className={`ct-resume group ${softButton} px-5 py-3`}
                  >
                    <Download className="size-4 text-accent transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                    Download Resume
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
