import { GithubIcon } from "./icons.jsx";
import { useState, useRef } from "react";
import { m, AnimatePresence, useReducedMotion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Check,
  Layers,
  Code2,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { projects } from "../data/portfolio.js";
import Section from "./Section.jsx";
import FlagshipProjectArt from "./projects/FlagshipProjectArt.jsx";
import EngineeringProjectArt from "./projects/EngineeringProjectArt.jsx";
const ease = [0.22, 1, 0.36, 1];
const filters = [
  { label: "All Projects", value: "All" },
  { label: "Artificial Intelligence", value: "Artificial Intelligence" },
  { label: "Full Stack", value: "Full Stack" },
];
const styles = `
.cp-root {
  min-width: 0;
}
/* ---------------- FILTERS ---------------- */
.cp-topbar {
  display: flex;
  justify-content: flex-end;
}
.cp-filters {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 5px;
  padding: 5px;
  border: 1px solid var(--c-line);
  background: color-mix(in srgb, var(--c-surface) 78%, transparent);
  backdrop-filter: blur(14px);
  border-radius: 14px;
  box-shadow: 0 12px 40px -30px color-mix(in srgb, var(--c-accent) 30%, transparent);
}
.cp-filter {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 13px;
  border-radius: 10px;
  color: var(--c-muted);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: color .25s ease;
}
.cp-filter:hover {
  color: var(--c-ink);
}
.cp-filter[aria-pressed="true"] {
  color: var(--c-bg);
}
.cp-filter-active {
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: 10px;
  background:
    linear-gradient(135deg, var(--c-accent), color-mix(in srgb, var(--c-blue) 55%, var(--c-accent)));
  box-shadow: 0 12px 28px -16px color-mix(in srgb, var(--c-accent) 60%, transparent);
}
.cp-filter-count {
  opacity: .8;
  font-size: 10px;
  font-family: monospace;
}
/* ---------------- SECTION LABELS ---------------- */
.cp-section-label {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 18px;
}
.cp-section-label span {
  color: var(--c-muted);
  font-size: 10px;
  font-family: monospace;
  letter-spacing: .16em;
  white-space: nowrap;
}
.cp-section-label::after {
  content: "";
  flex: 1;
  height: 1px;
  background: linear-gradient(to right, var(--c-line), transparent);
}
/* ---------------- LAYOUT ---------------- */
.cp-featured-list {
  display: grid;
  gap: 26px;
}
.cp-engineering-heading {
  margin-top: 42px;
}
.cp-engineering-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}
/* ---------------- CARDS ---------------- */
.cp-card {
  --mx: 50%;
  --my: 50%;
  --rx: 0deg;
  --ry: 0deg;
  position: relative;
  isolation: isolate;
  min-width: 0;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--project-color) 16%, var(--c-line));
  border-radius: 26px;
  background:
    linear-gradient(180deg,
      color-mix(in srgb, var(--c-surface) 82%, transparent),
      color-mix(in srgb, var(--c-surface-2) 88%, transparent)
    );
  backdrop-filter: blur(18px);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.05),
    0 24px 60px -42px color-mix(in srgb, var(--project-color) 28%, transparent);
  transition:
    border-color .35s ease,
    box-shadow .35s ease,
    transform .35s ease;
}
.cp-card:hover {
  border-color: color-mix(in srgb, var(--project-color) 50%, var(--c-line));
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.06),
    0 28px 70px -40px color-mix(in srgb, var(--project-color) 30%, transparent);
}
.cp-card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -2;
  opacity: .95;
  background:
    radial-gradient(480px circle at var(--mx) var(--my),
      color-mix(in srgb, var(--project-color) 13%, transparent),
      transparent 58%);
  transition: opacity .35s ease;
}
.cp-card::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -3;
  background:
    linear-gradient(135deg,
      transparent 0%,
      color-mix(in srgb, var(--project-color) 4%, transparent) 38%,
      transparent 70%);
  opacity: .85;
}
.cp-ambient,
.cp-grid,
.cp-noise {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.cp-grid {
  opacity: .18;
  background-image:
    linear-gradient(to right, color-mix(in srgb, var(--project-color) 18%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in srgb, var(--project-color) 18%, transparent) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: radial-gradient(circle at 50% 45%, #000 40%, transparent 85%);
}
.cp-noise {
  opacity: .08;
  background-image:
    radial-gradient(circle at 20% 20%, rgba(255,255,255,.22) 0 1px, transparent 1px),
    radial-gradient(circle at 70% 30%, rgba(255,255,255,.14) 0 1px, transparent 1px),
    radial-gradient(circle at 40% 80%, rgba(255,255,255,.18) 0 1px, transparent 1px);
  background-size: 120px 120px, 160px 160px, 140px 140px;
}
.cp-orb {
  position: absolute;
  border-radius: 999px;
  filter: blur(36px);
  opacity: .18;
}
.cp-orb.one {
  width: 180px;
  height: 180px;
  top: -20px;
  left: -20px;
  background: color-mix(in srgb, var(--project-color) 60%, transparent);
}
.cp-orb.two {
  width: 220px;
  height: 220px;
  bottom: -70px;
  right: -30px;
  background: color-mix(in srgb, var(--c-blue) 50%, var(--project-color));
  opacity: .14;
}
.cp-inner {
  position: relative;
  z-index: 2;
}
/* ---------------- FEATURED ---------------- */
.cp-featured {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);
  gap: 30px;
  align-items: stretch;
  padding: 20px;
}
.cp-featured.cp-reverse {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
}
.cp-featured.cp-reverse .cp-visual {
  order: 2;
}
.cp-featured.cp-reverse .cp-copy {
  order: 1;
}
.cp-visual {
  min-width: 0;
  height: 100%;
  position: relative;
  display: flex;
  align-items: stretch;
  perspective: 1000px;
}
.cp-art-wrap {
  position: relative;
  width: 100%;
  min-height: 360px;
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--project-color) 18%, var(--c-line));
  background:
    linear-gradient(180deg, rgba(5,11,24,.95), rgba(8,16,30,.82));
  transform:
    rotateX(var(--rx))
    rotateY(var(--ry));
  transition:
    transform .28s cubic-bezier(.22,1,.36,1),
    box-shadow .28s ease,
    border-color .28s ease;
}
.cp-card:hover .cp-art-wrap {
  border-color: color-mix(in srgb, var(--project-color) 42%, var(--c-line));
  box-shadow: 0 24px 50px -34px color-mix(in srgb, var(--project-color) 30%, transparent);
}
.cp-visual-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 4;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 11px;
  border: 1px solid rgba(255,255,255,.1);
  border-radius: 999px;
  background: rgba(8,14,26,.72);
  backdrop-filter: blur(12px);
  color: var(--project-color);
  font-size: 9px;
  font-family: monospace;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.cp-badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: currentColor;
  box-shadow: 0 0 12px currentColor;
}
.cp-copy {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: 8px 8px 10px 0;
}
.cp-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  color: var(--project-color);
  font-family: monospace;
  font-size: 10px;
  letter-spacing: .13em;
  text-transform: uppercase;
}
.cp-title {
  color: var(--c-ink);
  font-family: var(--font-display, inherit);
  font-size: clamp(24px, 3vw, 38px);
  font-weight: 700;
  letter-spacing: -.045em;
  line-height: 1.08;
  overflow-wrap: anywhere;
}
.cp-title::after {
  content: ".";
  color: var(--project-color);
}
.cp-subtitle {
  margin-top: 10px;
  color: var(--project-color);
  font-size: 14px;
  font-weight: 700;
}
.cp-description {
  margin-top: 18px;
  color: var(--c-muted);
  font-size: 14px;
  line-height: 1.85;
}
.cp-feature-list {
  display: grid;
  gap: 10px;
  margin-top: 18px;
}
.cp-feature-item {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  color: var(--c-ink);
  font-size: 13px;
  line-height: 1.55;
}
.cp-feature-icon {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--project-color);
}
/* ---------------- TECH STACK ---------------- */
.cp-tech-block {
  margin-top: 20px;
}
.cp-tech-heading {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 10px;
  color: var(--c-muted);
  font-family: monospace;
  font-size: 10px;
  letter-spacing: .13em;
  text-transform: uppercase;
}
.cp-technologies {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.cp-tech-item {
  display: inline-flex;
  align-items: center;
  padding: 7px 11px;
  border: 1px solid color-mix(in srgb, var(--project-color) 14%, var(--c-line));
  border-radius: 10px;
  background: color-mix(in srgb, var(--c-bg) 78%, transparent);
  backdrop-filter: blur(10px);
  color: var(--c-ink);
  font-size: 11px;
  font-family: monospace;
  transition: transform .25s ease, border-color .25s ease, background .25s ease;
}
.cp-tech-item:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--project-color) 50%, var(--c-line));
  background: color-mix(in srgb, var(--project-color) 8%, var(--c-bg));
}
/* ---------------- ACTIONS ---------------- */
.cp-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid color-mix(in srgb, var(--project-color) 12%, var(--c-line));
}
.cp-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 42px;
  padding: 10px 14px;
  border: 1px solid color-mix(in srgb, var(--project-color) 18%, var(--c-line));
  border-radius: 12px;
  background: color-mix(in srgb, var(--c-bg) 82%, transparent);
  color: var(--c-ink);
  text-decoration: none;
  font-size: 12px;
  font-weight: 600;
  transition:
    transform .25s ease,
    border-color .25s ease,
    box-shadow .25s ease,
    background .25s ease;
}
.cp-button:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--project-color) 55%, var(--c-line));
  box-shadow: 0 16px 30px -20px color-mix(in srgb, var(--project-color) 34%, transparent);
}
.cp-button-primary {
  background: linear-gradient(135deg, var(--project-color), color-mix(in srgb, var(--project-color) 60%, white));
  border-color: transparent;
  color: #07111f;
}
.cp-link-pending {
  color: var(--c-muted);
  font-family: monospace;
  font-size: 11px;
}
/* ---------------- ENGINEERING GRID ---------------- */
.cp-engineering {
  padding: 14px;
  min-height: 100%;
}
.cp-engineering-frame {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  min-height: 100%;
}
.cp-engineering-visual {
  position: relative;
  border: 1px solid color-mix(in srgb, var(--project-color) 18%, var(--c-line));
  border-radius: 18px;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(4,11,24,.95), rgba(8,16,30,.86));
  min-height: 220px;
  margin-bottom: 18px;
}
.cp-engineering-copy {
  display: flex;
  flex-direction: column;
  min-height: 100%;
}
.cp-engineering-copy .cp-title {
  font-size: clamp(24px, 2.3vw, 34px);
}
.cp-engineering-copy .cp-subtitle {
  margin-top: 8px;
}
.cp-engineering-copy .cp-description {
  margin-top: 16px;
  font-size: 13px;
}
.cp-engineering-copy .cp-feature-list {
  margin-top: 16px;
}
.cp-engineering-copy .cp-actions {
  margin-top: auto;
}
/* ---------------- FOOTER BUTTON ---------------- */
.cp-footer {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}
.cp-github-profile {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  border: 1px solid var(--c-line);
  border-radius: 14px;
  background: color-mix(in srgb, var(--c-surface) 82%, transparent);
  backdrop-filter: blur(12px);
  color: var(--c-ink);
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  transition: transform .28s ease, border-color .28s ease, box-shadow .28s ease;
}
.cp-github-profile:hover {
  transform: translateY(-3px);
  border-color: var(--c-accent);
  box-shadow: 0 18px 30px -22px color-mix(in srgb, var(--c-accent) 36%, transparent);
}
/* ---------------- RESPONSIVE ---------------- */
@media (max-width: 1100px) {
  .cp-featured,
  .cp-featured.cp-reverse {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .cp-featured.cp-reverse .cp-visual,
  .cp-featured.cp-reverse .cp-copy {
    order: initial;
  }
  .cp-copy {
    padding-right: 0;
  }
}
@media (max-width: 900px) {
  .cp-engineering-list {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 767px) {
  .cp-card {
    border-radius: 20px;
  }
  .cp-featured {
    padding: 14px;
    gap: 14px;
  }
  .cp-engineering {
    padding: 12px;
  }
  .cp-art-wrap {
    min-height: 280px;
  }
  .cp-tech-item {
    font-size: 10px;
    padding: 6px 9px;
  }
  .cp-button {
    width: 100%;
    justify-content: center;
  }
  .cp-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .cp-topbar {
    justify-content: flex-start;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cp-card,
  .cp-button,
  .cp-github-profile,
  .cp-tech-item,
  .cp-art-wrap {
    transition: none !important;
  }
  .cp-button:hover,
  .cp-github-profile:hover,
  .cp-tech-item:hover,
  .cp-art-wrap {
    transform: none !important;
  }
}
/* PREMIUM MOTION REFINEMENT V2 */
.cp-featured {
  align-items: center;
  gap: clamp(20px, 3vw, 32px);
}
.cp-featured .cp-copy {
  align-self: start;
}
.cp-visual {
  height: auto;
  align-self: center;
  align-items: center;
  min-height: 0;
}
.cp-art-wrap {
  height: auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: #0b1320;
}
.cp-art-wrap .fp-art {
  width: 100%;
  border-radius: 0;
}
.cp-featured .cp-description {
  margin-top: 14px;
  line-height: 1.75;
}
.cp-featured .cp-feature-list {
  gap: 7px;
  margin-top: 16px;
}
.cp-featured .cp-tech-block {
  margin-top: 17px;
}
.cp-featured .cp-actions {
  margin-top: 18px;
  padding-top: 15px;
}
/* Clean artwork labels */
.cp-visual-badge {
  position: relative;
  top: auto;
  left: auto;
  align-self: flex-start;
  width: fit-content;
  margin: 10px 12px 0;
  font-size: 8px;
}
/* Engineering cards */
.cp-engineering-frame {
  min-height: 0;
  height: 100%;
  perspective: 1000px;
}
.cp-engineering-copy {
  min-height: 0;
  flex: 1;
  padding: 4px 8px 8px;
}
.cp-engineering-visual {
  position: relative;
  min-height: 0;
  display: flex;
  flex-direction: column;
  transform:
    rotateX(var(--rx))
    rotateY(var(--ry));
  transition:
    transform .35s cubic-bezier(.22,1,.36,1),
    border-color .35s,
    box-shadow .35s;
}
.cp-engineering-visual .ep-art {
  width: 100%;
  border-radius: 0;
}
.cp-engineering-copy .cp-tech-block {
  margin-bottom: 18px;
}
.cp-card:hover .cp-engineering-visual {
  border-color: color-mix(
    in srgb,
    var(--project-color) 55%,
    var(--c-line)
  );
  box-shadow:
    0 20px 45px -20px
    color-mix(
      in srgb,
      var(--project-color) 25%,
      transparent
    );
}
/* Glass reflection animation */
.cp-art-wrap::after,
.cp-engineering-visual::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  background: linear-gradient(
    115deg,
    transparent 25%,
    rgba(255,255,255,.025) 40%,
    rgba(255,255,255,.09) 50%,
    rgba(255,255,255,.025) 60%,
    transparent 75%
  );
  transform: translateX(-130%);
}
.cp-card:hover .cp-art-wrap::after,
.cp-card:hover .cp-engineering-visual::after {
  animation: cp-glass-sweep 1.6s ease-out;
}
@keyframes cp-glass-sweep {
  from {
    transform: translateX(-130%);
  }
  to {
    transform: translateX(130%);
  }
}
/* Animated atmospheric background */
.cp-orb.one {
  opacity: .23;
}
.cp-orb.two {
  opacity: .19;
}
.cp-card:hover .cp-grid {
  opacity: .28;
}
.cp-grid {
  transition: opacity .4s ease;
}
.cp-card:hover {
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.06),
    0 20px 65px -30px
    color-mix(
      in srgb,
      var(--project-color) 35%,
      transparent
    );
}
/* Mobile optimization */
@media (max-width: 1100px) {
  .cp-featured {
    align-items: start;
  }
  .cp-visual {
    align-self: start;
  }
  .cp-art-wrap {
    min-height: 0;
  }
}
@media (max-width: 767px) {
  .cp-art-wrap,
  .cp-engineering-visual {
    min-height: 0;
    transform: none;
  }
  .cp-engineering-copy {
    padding: 3px 5px 5px;
  }
  .cp-visual-badge {
    margin: 8px 9px 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cp-art-wrap,
  .cp-engineering-visual {
    transform: none !important;
    transition: none !important;
  }
  .cp-art-wrap::after,
  .cp-engineering-visual::after {
    animation: none !important;
  }
}/* PREMIUM TECHNOLOGY LOGOS V1 */
.cp-technologies {
  gap: 7px;
}
.cp-tech-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 11px;
  min-height: 34px;
  font-size: 11px;
  border-radius: 9px;
  overflow: hidden;
  background: color-mix(
    in srgb,
    var(--c-bg) 72%,
    transparent
  );
  transition:
    transform .3s,
    border-color .3s,
    box-shadow .3s;
}
.cp-tech-logo {
  display: block;
  width: 17px;
  height: 17px;
  object-fit: contain;
  flex-shrink: 0;
  transition: transform .3s ease;
}
.cp-tech-logo[src*="django-"],
.cp-tech-logo[src*="express-"] {
  background: #f8fafc;
  border-radius: 3px;
  padding: 2px;
}
.cp-tech-symbol {
  color: var(--c-accent);
  flex-shrink: 0;
}
.cp-tech-item:hover {
  transform: translateY(-3px);
  border-color: var(--project-color);
  box-shadow: 0 5px 18px
    color-mix(
      in srgb,
      var(--project-color) 15%,
      transparent
    );
}
.cp-tech-item:hover .cp-tech-logo {
  transform: scale(1.18);
}
@media (max-width: 767px) {
  .cp-tech-item {
    padding: 6px 9px;
    font-size: 10px;
    gap: 6px;
  }
  .cp-tech-logo {
    width: 15px;
    height: 15px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cp-tech-item,
  .cp-tech-logo {
    transition: none !important;
    transform: none !important;
  }
}/* FINAL CINEMATIC POLISH V3 */
.cp-atmosphere {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}
.cp-orb.one {
  animation: cp-drift-one 11s ease-in-out infinite;
}
.cp-orb.two {
  animation: cp-drift-two 14s ease-in-out infinite;
}
.cp-orb.three {
  width: 190px;
  height: 190px;
  left: 45%;
  top: 35%;
  opacity: .09;
  background: var(--project-color);
  animation: cp-drift-three 17s ease-in-out infinite;
}
.cp-atmosphere[data-active="false"] .cp-orb {
  animation-play-state: paused;
}
@keyframes cp-drift-one {
  0%,100% {
    transform: translate3d(0,0,0) scale(1);
  }
  50% {
    transform: translate3d(45px,25px,0) scale(1.18);
  }
}
@keyframes cp-drift-two {
  0%,100% {
    transform: translate3d(0,0,0) scale(1);
  }
  50% {
    transform: translate3d(-40px,-30px,0) scale(1.15);
  }
}
@keyframes cp-drift-three {
  0%,100% {
    transform: translate3d(-20px,10px,0);
  }
  50% {
    transform: translate3d(30px,-25px,0);
  }
}
/* Readable project-specific accent colors */
.cp-meta,
.cp-subtitle,
.cp-feature-icon {
  color: color-mix(
    in srgb,
    var(--project-color) 65%,
    var(--c-ink)
  );
}
.cp-meta {
  font-weight: 600;
}
.cp-description {
  text-wrap: pretty;
}
.cp-title {
  text-wrap: balance;
}
/* Premium action buttons */
.cp-button {
  position: relative;
  isolation: isolate;
  overflow: hidden;
}
.cp-button::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    110deg,
    transparent 25%,
    rgba(255,255,255,.25) 50%,
    transparent 75%
  );
  transform: translateX(-150%);
}
.cp-button:hover::before {
  animation: cp-button-shine .9s ease-out;
}
@keyframes cp-button-shine {
  to {
    transform: translateX(150%);
  }
}
.cp-button svg {
  flex-shrink: 0;
  transition: transform .25s ease;
}
.cp-button:hover svg {
  transform: translateY(-2px);
}
.cp-button:focus-visible,
.cp-filter:focus-visible,
.cp-github-profile:focus-visible {
  outline: 2px solid var(--c-accent);
  outline-offset: 4px;
}
/* Equal-height engineering cards */
.cp-engineering-list {
  align-items: stretch;
}
.cp-engineering {
  height: 100%;
}
.cp-engineering-copy {
  flex: 1;
}
.cp-engineering-copy .cp-actions {
  margin-top: auto;
}
.cp-engineering-visual {
  flex-shrink: 0;
}
/* Tablet and mobile refinements */
@media (min-width: 768px) and (max-width: 900px) {
  .cp-engineering-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
  .cp-engineering {
    padding: 10px;
  }
}
@media (max-width: 767px) {
  .cp-featured {
    gap: 16px;
  }
  .cp-description {
    font-size: 13px;
    line-height: 1.7;
  }
  .cp-feature-item {
    font-size: 12px;
  }
  .cp-meta {
    font-size: 9px;
  }
  .cp-orb {
    filter: blur(24px);
  }
  .cp-grid {
    opacity: .1;
  }
  .cp-card {
    backdrop-filter: none;
  }
}
@media (hover: none) {
  .cp-art-wrap,
  .cp-engineering-visual {
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cp-atmosphere *,
  .cp-button::before {
    animation: none !important;
  }
  .cp-button svg {
    transition: none !important;
    transform: none !important;
  }
}`;
function FilterTabs({ active, onChange }) {
  return (
    <div className="cp-topbar">
      <div className="cp-filters" role="group" aria-label="Filter projects">
        {filters.map(({ label, value }) => {
          const selected = active === value;
          const count =
            value === "All"
              ? projects.length
              : projects.filter((p) => p.category === value).length;
          return (
            <button
              key={value}
              type="button"
              className="cp-filter"
              aria-pressed={selected}
              onClick={() => onChange(value)}
            >
              {selected && (
                <m.span
                  layoutId="projects-filter-pill"
                  className="cp-filter-active"
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                />
              )}
              {label}
              <span className="cp-filter-count">{String(count).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
function SectionLabel({ icon: Icon, children }) {
  return (
    <div className="cp-section-label">
      <Icon size={15} className="text-accent" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
function AmbientBackground({ reduce }) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: false,
    amount: 0.01,
  });
  return (
    <div
      ref={ref}
      className="cp-atmosphere"
      data-active={inView && !reduce}
      aria-hidden="true"
    >
      <div className="cp-grid" />
      <div className="cp-noise" />
      <div className="cp-ambient">
        <div className="cp-orb one" />
        <div className="cp-orb two" />
        <div className="cp-orb three" />
      </div>
    </div>
  );
}const projectTechLogos = {"CSS3":"/tech-icons/css3-original.svg","Tailwind CSS":"/tech-icons/tailwindcss-original.svg","PostgreSQL":"/tech-icons/postgresql-original.svg","Spring Boot":"/tech-icons/spring-original.svg","Java":"/tech-icons/java-original.svg","MongoDB":"/tech-icons/mongodb-original.svg","Python":"/tech-icons/python-original.svg","Express.js":"/tech-icons/express-original.svg","HTML5":"/tech-icons/html5-original.svg","Django":"/tech-icons/django-plain.svg","MySQL":"/tech-icons/mysql-original.svg","React.js":"/tech-icons/react-original.svg","JavaScript":"/tech-icons/javascript-original.svg","Node.js":"/tech-icons/nodejs-original.svg"};

function TechnologyStack({ tech }) {
  return (
    <div className="cp-tech-block">
      <div className="cp-tech-heading">
        <Code2 size={14} aria-hidden="true" />
        TECHNOLOGY STACK
      </div>
      <div className="cp-technologies">
        {tech.map((item) => (
          <m.span
            key={item}
            className="cp-tech-item"
          >
            {projectTechLogos[item] ? (
              <img
                className="cp-tech-logo"
                src={projectTechLogos[item]}
                alt=""
                width="16"
                height="16"
                loading="lazy"
                decoding="async"
                onError={e => {
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : item.includes("AI") || item.includes("Gemini") ? (
              <Sparkles
                size={15}
                className="cp-tech-symbol"
                aria-hidden="true"
              />
            ) : (
              <Code2
                size={15}
                className="cp-tech-symbol"
                aria-hidden="true"
              />
            )}
            <span>{item}</span>
          </m.span>
        ))}
      </div>
    </div>
  );
}
function ProjectActions({ project }) {
  const repositories = (project.repositories || []).filter((repo) => repo?.url || repo?.href);
  const hasLinks = project.github || project.live || repositories.length > 0;
  return (
    <div className="cp-actions">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="cp-button cp-button-primary"
        >
          Live Demo
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="cp-button"
        >
          <GithubIcon className="size-4" aria-hidden="true" />
          Source Code
        </a>
      )}
      {repositories.map((repo) => (
        <a
          key={repo.url || repo.href}
          href={repo.url || repo.href}
          target="_blank"
          rel="noopener noreferrer"
          className="cp-button"
        >
          <GithubIcon className="size-4" aria-hidden="true" />
          {repo.label || "Repository"}
        </a>
      ))}
      {!hasLinks && <span className="cp-link-pending">Repository links pending verification</span>}
    </div>
  );
}
function FeaturedProjectCard({ project, reverse, index }) {
  const reduce = useReducedMotion();
  const handlePointerMove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${x}%`);
    el.style.setProperty("--my", `${y}%`);
    el.style.setProperty("--rx", `${(50 - y) * 0.06}deg`);
    el.style.setProperty("--ry", `${(x - 50) * 0.06}deg`);
  };
  const handlePointerLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return (
    <m.article
      className={`cp-card cp-featured ${reverse ? "cp-reverse" : ""}`}
      style={{ "--project-color": project.color }}
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.65, ease }}
      whileHover={reduce ? {} : { y: -4 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <AmbientBackground color={project.color} reduce={reduce} />
      <div className="cp-inner cp-visual">
        <div className="cp-art-wrap">
          <div className="cp-visual-badge">
            <span className="cp-badge-dot" />
            Animated Project Concept
          </div>
          <FlagshipProjectArt art={project.art} />
        </div>
      </div>
      <div className="cp-inner cp-copy">
        <div className="cp-meta">
          <Sparkles size={14} aria-hidden="true" />
          {String(index).padStart(2, "0")}
          <span>/</span>
          FEATURED AI PRODUCT
        </div>
        <h3 className="cp-title">{project.title}</h3>
        <p className="cp-subtitle">{project.subtitle}</p>
        <p className="cp-description">{project.description}</p>
        <ul className="cp-feature-list">
          {(project.features || []).map((feature) => (
            <li key={feature} className="cp-feature-item">
              <Check size={13} className="cp-feature-icon" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <TechnologyStack tech={project.tech} />
        <ProjectActions project={project} />
      </div>
    </m.article>
  );
}
function EngineeringProjectCard({ project, index }) {
  const reduce = useReducedMotion();
  const handlePointerMove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${x}%`);
    el.style.setProperty("--my", `${y}%`);
    el.style.setProperty("--rx", `${(50 - y) * 0.07}deg`);
    el.style.setProperty("--ry", `${(x - 50) * 0.07}deg`);
  };
  const handlePointerLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return (
    <m.article
      className="cp-card cp-engineering"
      style={{ "--project-color": project.color }}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.55, ease }}
      whileHover={reduce ? {} : { y: -5 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <AmbientBackground color={project.color} reduce={reduce} />
      <div className="cp-engineering-frame">
        <div className="cp-engineering-visual">
          <div className="cp-visual-badge">
            <span className="cp-badge-dot" />
            Animated Project Concept
          </div>
          <EngineeringProjectArt art={project.art} />
        </div>
        <div className="cp-engineering-copy">
          <div className="cp-meta">
            <Layers size={14} aria-hidden="true" />
            {String(index).padStart(2, "0")}
            <span>/</span>
            {project.category}
          </div>
          <h3 className="cp-title">{project.title}</h3>
          <p className="cp-subtitle">{project.subtitle}</p>
          <p className="cp-description">{project.description}</p>
          <ul className="cp-feature-list">
            {(project.features || []).slice(0, 5).map((feature) => (
              <li key={feature} className="cp-feature-item">
                <Check size={13} className="cp-feature-icon" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <TechnologyStack tech={project.tech} />
          <ProjectActions project={project} />
        </div>
      </div>
    </m.article>
  );
}
export default function Projects() {
  const [active, setActive] = useState("All");
  const reduce = useReducedMotion();
  const visible =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);
  const featured = visible.filter((project) => project.featured);
  const engineering = visible.filter((project) => !project.featured);
  return (
    <Section
      id="projects"
      eyebrow="Selected Work / AI & Engineering"
      title="Built to solve."
      accent="Engineered to inspire."
      accentClass="text-accent"
      intro="A collection of intelligent applications and full stack systems designed to solve real-world problems through artificial intelligence, backend engineering, and polished user experiences."
      aside={<FilterTabs active={active} onChange={setActive} />}
    >
      <style>{styles}</style>
      <div className="cp-root">
        <AnimatePresence mode="wait">
          <m.div
            key={active}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease }}
          >
            {featured.length > 0 && (
              <div>
                <SectionLabel icon={Sparkles}>FLAGSHIP AI PRODUCTS</SectionLabel>
                <div className="cp-featured-list">
                  {featured.map((project, i) => (
                    <FeaturedProjectCard
                      key={project.id}
                      project={project}
                      reverse={i % 2 === 1}
                      index={projects.findIndex((p) => p.id === project.id) + 1}
                    />
                  ))}
                </div>
              </div>
            )}
            {engineering.length > 0 && (
              <div className={featured.length ? "cp-engineering-heading" : ""}>
                <SectionLabel icon={Cpu}>MORE ENGINEERING PROJECTS</SectionLabel>
                <div className="cp-engineering-list">
                  {engineering.map((project) => (
                    <EngineeringProjectCard
                      key={project.id}
                      project={project}
                      index={projects.findIndex((p) => p.id === project.id) + 1}
                    />
                  ))}
                </div>
              </div>
            )}
          </m.div>
        </AnimatePresence>
        <div className="cp-footer">
          <a
            href="https://github.com/rahulbhadekar"
            target="_blank"
            rel="noopener noreferrer"
            className="cp-github-profile"
          >
            <GithubIcon className="size-[18px]" aria-hidden="true" />
            Explore More on GitHub
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </Section>
  );
}