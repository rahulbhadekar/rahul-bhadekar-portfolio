import { useEffect, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Sparkles,
  Terminal,
} from "lucide-react";
import photo360 from "../../assets/profile-360.webp";
import photo540 from "../../assets/profile-540.webp";
import photo720 from "../../assets/profile-720.webp";
const phrases = [
  "Building intelligent systems",
  "Engineering AI-powered solutions",
  "Turning ideas into applications",
  "Learning. Building. Innovating.",
];
const styles = `
.chv {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: 540px;
  margin-inline: auto;
  padding: 8px 0 20px;
}
.chv-stage {
  position: relative;
  display: grid;
  place-items: center;
  height: 310px;
  isolation: isolate;
}
.chv-stage::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse at center,
    color-mix(in srgb, var(--c-blue) 17%, transparent),
    transparent 70%
  );
  z-index: -1;
}
.chv-watermark {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  font-size: clamp(140px, 20vw, 240px);
  line-height: 1;
  font-weight: 900;
  letter-spacing: -15px;
  color: transparent;
  -webkit-text-stroke: 1px
    color-mix(in srgb, var(--c-blue) 22%, transparent);
  user-select: none;
  pointer-events: none;
}
.chv-frame {
  position: relative;
  width: 255px;
  height: 255px;
  padding: 3px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--c-surface);
  box-shadow:
    0 0 40px color-mix(in srgb, var(--c-accent) 15%, transparent),
    0 25px 65px #0003;
  z-index: 3;
}
.chv-frame::before {
  content: "";
  position: absolute;
  width: 200%;
  height: 200%;
  top: -50%;
  left: -50%;
  background: conic-gradient(
    transparent 0deg,
    var(--c-accent) 70deg,
    #ffffff 100deg,
    var(--c-violet) 145deg,
    transparent 190deg,
    var(--c-blue) 270deg,
    var(--c-accent) 330deg,
    transparent 360deg
  );
  animation: chv-spin 7s linear infinite;
}
.chv-photo {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 5px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--c-bg);
}
.chv-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  border-radius: 50%;
}
.chv-outer-ring {
  position: absolute;
  width: 283px;
  height: 283px;
  border-radius: 50%;
  border: 1px solid
    color-mix(in srgb, var(--c-accent) 30%, transparent);
  z-index: 2;
}
.chv-orbit {
  position: absolute;
  width: 86%;
  max-width: 440px;
  height: 150px;
  border: 1px solid
    color-mix(in srgb, var(--c-blue) 28%, transparent);
  border-radius: 50%;
  transform: rotate(-28deg);
}
.chv-orbit.second {
  transform: rotate(28deg);
  border-color:
    color-mix(in srgb, var(--c-violet) 30%, transparent);
}
.chv-particle {
  position: absolute;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--c-accent);
  box-shadow: 0 0 14px var(--c-accent);
  animation: chv-pulse 3s ease-in-out infinite;
}
.chv-meta {
  position: absolute;
  z-index: 4;
  font-family: monospace;
  font-size: 8px;
  line-height: 1.8;
  letter-spacing: 1px;
  color: var(--c-muted);
}
.chv-meta strong {
  display: block;
  font-size: 10px;
  color: var(--c-accent);
}
.chv-meta.left {
  top: 70px;
  left: 0;
  border-left: 2px solid var(--c-accent);
  padding-left: 9px;
}
.chv-meta.right {
  bottom: 45px;
  right: 0;
  text-align: right;
  border-right: 2px solid var(--c-violet);
  padding-right: 9px;
}
.chv-meta.right strong {
  color: var(--c-violet);
}
.chv-identity {
  text-align: center;
  margin-top: 2px;
}
.chv-identity h3 {
  color: var(--c-ink);
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 5px;
}
.chv-identity p {
  color: var(--c-muted);
  font-family: monospace;
  font-size: 9px;
  letter-spacing: 2px;
  margin-top: 6px;
}
.chv-typing {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  min-height: 45px;
  margin-top: 13px;
  color: var(--c-accent);
  font-family: monospace;
  font-size: 11px;
}
.chv-cursor {
  width: 6px;
  height: 13px;
  background: var(--c-accent);
  animation: chv-blink 1s infinite;
}
.chv-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 12px;
}
.chv-card {
  position: relative;
  min-width: 0;
  min-height: 215px;
  overflow: hidden;
  padding: 14px;
  border: 1px solid var(--c-line);
  border-radius: 18px;
  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--c-surface) 92%, var(--chv-accent)),
    var(--c-surface)
  );
  box-shadow: 0 14px 35px #0000000d;
  transition: border-color .3s, box-shadow .3s;
}
.chv-card:hover {
  border-color: var(--chv-accent);
  box-shadow: 0 12px 35px
    color-mix(in srgb, var(--chv-accent) 18%, transparent);
}
.chv-card::before {
  content: "";
  position: absolute;
  left: -60%;
  top: 0;
  width: 60%;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--chv-accent),
    transparent
  );
  animation: chv-travel 5s linear infinite;
}
.chv-card-header {
  display: flex;
  align-items: center;
  gap: 9px;
}
.chv-icon {
  display: grid;
  place-items: center;
  width: 35px;
  height: 35px;
  flex-shrink: 0;
  border-radius: 10px;
  color: var(--chv-accent);
  background: color-mix(
    in srgb, var(--chv-accent) 10%, transparent
  );
}
.chv-index {
  margin-left: auto;
  color: var(--chv-accent);
  font-family: monospace;
  font-size: 10px;
}
.chv-card h4 {
  font-size: 13px;
  font-weight: 750;
  color: var(--c-ink);
  margin-top: 11px;
}
.chv-description {
  font-size: 10px;
  color: var(--c-muted);
  margin-top: 4px;
  min-height: 28px;
}
.chv-art {
  height: 72px;
  display: grid;
  place-items: center;
  margin-block: 8px;
  overflow: hidden;
}
.chv-code {
  width: 100%;
  font-family: monospace;
  font-size: 9px;
  line-height: 1.8;
  color: var(--c-muted);
  white-space: nowrap;
}
.chv-code div {
  animation: chv-code 5s ease-in-out infinite;
}
.chv-tags {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}
.chv-tags span {
  font-family: monospace;
  font-size: 8px;
  padding: 4px 6px;
  border: 1px solid var(--c-line);
  border-radius: 5px;
  color: var(--c-ink);
}
.chv-footer {
  margin-top: 17px;
  text-align: center;
  font-family: monospace;
  font-size: 8px;
  color: var(--c-muted);
  letter-spacing: 2px;
}
@keyframes chv-spin {
  to { transform: rotate(360deg); }
}
@keyframes chv-travel {
  to { left: 110%; }
}
@keyframes chv-pulse {
  50% {
    opacity: .4;
    transform: translateY(-9px);
  }
}
@keyframes chv-blink {
  50% { opacity: 0; }
}
@keyframes chv-code {
  0%, 100% { opacity: .45; }
  35%, 70% { opacity: 1; }
}
@media (max-width: 480px) {
  .chv-stage {
    height: 265px;
  }
  .chv-frame {
    width: 200px;
    height: 200px;
  }
  .chv-outer-ring {
    width: 224px;
    height: 224px;
  }
  .chv-meta {
    font-size: 6px;
    letter-spacing: .5px;
  }
  .chv-meta strong {
    font-size: 8px;
  }
  .chv-card {
    padding: 10px;
  }
  .chv-card h4 {
    font-size: 11px;
  }
  .chv-cards {
    gap: 8px;
  }
  .chv-code {
    font-size: 7px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .chv *, .chv *::before, .chv *::after {
    animation: none !important;
  }
}
/* PREMIUM MATCHING TECH CARDS */
.chv-cards {
  align-items: stretch;
  gap: 12px;
}
.chv-text-card {
  display: flex;
  flex-direction: column;
  min-height: 0;
  height: 100%;
  padding: 13px;
  background: linear-gradient(
    145deg,
    var(--c-surface),
    var(--c-surface-2)
  );
}
.chv-tech-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.chv-tech-header h4 {
  margin: 0;
  font-size: 13px;
  font-weight: 750;
}
.chv-tech-header p {
  color: var(--c-muted);
  font-size: 7px;
  font-family: monospace;
  letter-spacing: .6px;
  margin-top: 4px;
}
.chv-tech-list {
  display: grid;
  gap: 6px;
  flex: 1;
}
.chv-tech-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding: 7px 8px;
  border: 1px solid var(--c-line);
  border-radius: 8px;
  background: var(--c-surface);
  animation: chv-tech-active 6s infinite;
}
.chv-tech-number {
  font-family: monospace;
  font-size: 9px;
  color: var(--chv-accent);
}
.chv-tech-name {
  font-size: 10px;
  font-weight: 600;
  color: var(--c-ink);
}
.chv-tech-indicator {
  margin-left: auto;
  color: var(--chv-accent);
}
.chv-tech-footer {
  display: flex;
  align-items: center;
  gap: 5px;
  padding-top: 10px;
  margin-top: 11px;
  border-top: 1px solid var(--c-line);
  font-family: monospace;
  font-size: 8px;
  color: var(--chv-accent);
}
.chv-tech-cursor {
  animation: chv-blink 1s infinite;
}
@keyframes chv-tech-active {
  0%, 30%, 100% {
    border-color: var(--c-line);
    background: var(--c-surface);
  }
  12% {
    border-color: var(--chv-accent);
    background: color-mix(
      in srgb,
      var(--chv-accent) 10%,
      var(--c-surface)
    );
  }
}
@media (max-width: 480px) {
  .chv-text-card {
    padding: 9px;
  }
  .chv-tech-header h4 {
    font-size: 11px;
  }
  .chv-tech-header p {
    font-size: 6px;
  }
  .chv-tech-row {
    gap: 5px;
    padding: 6px;
  }
  .chv-tech-name {
    font-size: 9px;
  }
  .chv-tech-footer {
    font-size: 7px;
  }
  .chv-tech-header .chv-index {
    display: none;
  }
}/* DIFFERENTIATED PREMIUM HERO CARDS */
.chv-text-card {
  display: flex;
  flex-direction: column;
  min-height: 270px;
  height: 100%;
  padding: 14px;
  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--c-surface) 92%, transparent),
    var(--c-surface-2)
  );
}
.chv-tech-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.chv-tech-header h4 {
  margin: 0;
  font-size: 13px;
  font-weight: 750;
}
.chv-tech-header p {
  color: var(--c-muted);
  font-size: 7px;
  font-family: monospace;
  letter-spacing: .7px;
  margin-top: 4px;
}
.chv-ai-lanes {
  display: grid;
  gap: 8px;
  flex: 1;
}
.chv-ai-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 34px;
  padding: 7px 9px;
  border: 1px solid var(--c-line);
  border-radius: 9px;
  background: color-mix(in srgb, var(--c-surface) 94%, transparent);
  animation: chv-ai-active 5s infinite;
}
.chv-ai-signal {
  margin-left: auto;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: radial-gradient(circle, var(--chv-accent), transparent 70%);
  box-shadow: 0 0 12px color-mix(in srgb, var(--chv-accent) 40%, transparent);
}
.chv-stack-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}
.chv-stack-chip {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 32px;
  padding: 7px 8px;
  border: 1px solid var(--c-line);
  border-radius: 9px;
  background: color-mix(in srgb, var(--c-surface) 94%, transparent);
  font-size: 9px;
  font-weight: 600;
  color: var(--c-ink);
}
.chv-architecture-box {
  margin-top: auto;
  border: 1px solid var(--c-line);
  border-radius: 11px;
  padding: 12px 10px;
  background: color-mix(in srgb, var(--c-surface) 96%, transparent);
}
.chv-arch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-family: monospace;
  font-size: 9px;
  color: var(--chv-accent);
}
.chv-arch-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(
    90deg,
    color-mix(in srgb, var(--chv-accent) 25%, transparent),
    var(--chv-accent),
    color-mix(in srgb, var(--chv-accent) 25%, transparent)
  );
}
.chv-arch-caption {
  margin-top: 10px;
  text-align: center;
  font-family: monospace;
  font-size: 8px;
  color: var(--c-muted);
  letter-spacing: 1px;
}
.chv-tech-number {
  font-family: monospace;
  font-size: 9px;
  color: var(--chv-accent);
}
.chv-tech-name {
  font-size: 10px;
  font-weight: 600;
  color: var(--c-ink);
}
.chv-tech-footer {
  display: flex;
  align-items: center;
  gap: 5px;
  padding-top: 10px;
  margin-top: 12px;
  border-top: 1px solid var(--c-line);
  font-family: monospace;
  font-size: 8px;
  color: var(--chv-accent);
}
.chv-tech-cursor {
  animation: chv-blink 1s infinite;
}
@keyframes chv-ai-active {
  0%, 30%, 100% {
    border-color: var(--c-line);
    background: color-mix(in srgb, var(--c-surface) 94%, transparent);
  }
  12% {
    border-color: var(--chv-accent);
    background: color-mix(in srgb, var(--chv-accent) 10%, var(--c-surface));
    box-shadow: 0 0 14px color-mix(in srgb, var(--chv-accent) 16%, transparent);
  }
}
@media (max-width: 480px) {
  .chv-text-card {
    min-height: 240px;
    padding: 10px;
  }
  .chv-tech-header h4 {
    font-size: 11px;
  }
  .chv-tech-header p {
    font-size: 6px;
  }
  .chv-stack-grid {
    gap: 6px;
  }
  .chv-stack-chip,
  .chv-ai-row {
    min-height: 28px;
    padding: 6px;
  }
  .chv-tech-name {
    font-size: 9px;
  }
  .chv-architecture-box {
    padding: 9px 8px;
  }
}/* ADVANCED HERO CARDS V4 */
.chv-cards {
  gap: 13px;
  align-items: stretch;
  perspective: 1000px;
}
.chv-v4-card {
  --mx: 50%;
  --my: 50%;
  --rx: 0deg;
  --ry: 0deg;
  position: relative;
  isolation: isolate;
  min-width: 0;
  min-height: 265px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--c-line);
  border-radius: 17px;
  background: var(--c-surface);
  box-shadow: 0 15px 40px #00000012;
  transform: perspective(850px)
    rotateX(var(--rx))
    rotateY(var(--ry));
  transition:
    transform .22s ease-out,
    border-color .3s,
    box-shadow .3s;
}
.chv-v4-card::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  opacity: .65;
  background: radial-gradient(
    180px circle at var(--mx) var(--my),
    color-mix(
      in srgb,
      var(--card-accent) 17%,
      transparent
    ),
    transparent 75%
  );
}
.chv-v4-card::after {
  content: "";
  position: absolute;
  width: 65%;
  height: 1px;
  left: -65%;
  top: 0;
  background: linear-gradient(
    90deg,
    transparent,
    var(--card-accent),
    transparent
  );
  animation: chv-v4-sweep 4s linear infinite;
  pointer-events: none;
}
.chv-v4-card:hover {
  border-color: var(--card-accent);
  box-shadow: 0 18px 40px
    color-mix(
      in srgb,
      var(--card-accent) 14%,
      transparent
    );
}
.chv-v4-ai {
  --card-accent: var(--c-accent);
  padding: 15px;
  background: radial-gradient(
    ellipse at 85% 0%,
    color-mix(
      in srgb,
      var(--c-accent) 10%,
      var(--c-surface)
    ),
    var(--c-surface) 70%
  );
}
.chv-v4-eyebrow {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: monospace;
  font-size: 8px;
  letter-spacing: .7px;
  color: var(--c-accent);
}
.chv-v4-live-dot {
  margin-left: auto;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--c-accent);
  box-shadow: 0 0 9px var(--c-accent);
  animation: chv-v4-glow 2s infinite;
}
.chv-v4-card h4 {
  font-size: clamp(17px, 1.4vw, 23px);
  line-height: 1.2;
  letter-spacing: -.7px;
  font-weight: 800;
  color: var(--c-ink);
  margin-top: 10px;
}
.chv-v4-card h4 span {
  color: var(--card-accent);
}
.chv-v4-description {
  font-size: 9px;
  line-height: 1.5;
  color: var(--c-muted);
  margin-top: 4px;
}
.chv-v4-network {
  width: 100%;
  height: 110px;
  margin-block: 5px;
  overflow: visible;
}
.chv-v4-packet {
  filter: drop-shadow(
    0 0 3px var(--c-accent)
  );
}
.chv-v4-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 11px;
}
.chv-v4-tags span {
  padding: 4px 7px;
  border-radius: 20px;
  border: 1px solid var(--c-line);
  font-family: monospace;
  font-size: 8px;
  color: var(--c-ink);
  animation: chv-v4-tag 4s infinite;
}
.chv-v4-footer {
  display: flex;
  align-items: center;
  gap: 5px;
  border-top: 1px solid var(--c-line);
  padding-top: 10px;
  margin-top: auto;
  font-size: 7px;
  font-family: monospace;
  letter-spacing: .7px;
  color: var(--c-accent);
}
.chv-v4-editor {
  --card-accent: var(--c-violet);
  background: linear-gradient(
    150deg,
    var(--c-surface-2),
    var(--c-surface)
  );
}
.chv-v4-editor-bar {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 12px;
  border-bottom: 1px solid var(--c-line);
  background: color-mix(
    in srgb,
    var(--c-surface) 75%,
    transparent
  );
  color: var(--c-muted);
  font-family: monospace;
  font-size: 8px;
}
.chv-v4-editor-bar > span {
  margin-left: auto;
}
.chv-v4-window-dots {
  display: flex;
  gap: 4px;
}
.chv-v4-window-dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--c-coral);
}
.chv-v4-window-dots i:nth-child(2) {
  background: var(--c-amber);
}
.chv-v4-window-dots i:nth-child(3) {
  background: var(--c-emerald);
}
.chv-v4-editor-body {
  padding: 12px;
  flex: 1;
}
.chv-v4-editor-body h4 {
  margin-top: 0;
}
.chv-v4-code {
  margin-top: 14px;
  font-family: monospace;
  font-size: 9px;
  line-height: 2.1;
}
.chv-v4-code-line {
  display: grid;
  grid-template-columns: 19px minmax(0, 1fr);
  min-height: 19px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.chv-v4-line-number {
  color: var(--c-muted);
  opacity: .55;
  user-select: none;
}
.chv-v4-cursor {
  display: inline-block;
  width: 5px;
  height: 11px;
  margin-left: 2px;
  vertical-align: middle;
  background: var(--c-violet);
  animation: chv-blink 1s infinite;
}
.chv-v4-editor-footer {
  display: flex;
  justify-content: space-between;
  gap: 5px;
  border-top: 1px solid var(--c-line);
  padding: 10px 12px;
  color: var(--c-violet);
  font-family: monospace;
  font-size: 7px;
}
@keyframes chv-v4-sweep {
  to { left: 110%; }
}
@keyframes chv-v4-glow {
  50% {
    opacity: .4;
    box-shadow: 0 0 18px var(--c-accent);
  }
}
@keyframes chv-v4-tag {
  0%, 35%, 100% {
    border-color: var(--c-line);
  }
  15% {
    border-color: var(--c-accent);
    background: var(--c-accent-soft);
  }
}
@media (max-width: 480px) {
  .chv-v4-card {
    min-height: 245px;
  }
  .chv-v4-ai {
    padding: 10px;
  }
  .chv-v4-card h4 {
    font-size: 16px;
  }
  .chv-v4-code {
    font-size: 8px;
  }
  .chv-v4-editor-body {
    padding: 9px;
  }
  .chv-v4-network {
    height: 90px;
  }
}
@media (max-width: 360px) {
  .chv-cards {
    grid-template-columns: 1fr;
  }
}
@media (prefers-reduced-motion: reduce) {
  .chv-v4-card {
    transform: none !important;
  }
  .chv-v4-card *,
  .chv-v4-card::after {
    animation: none !important;
  }
}`;
function TypingText() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    if (reduced) return;
    const phrase = phrases[index];
    let timer;
    if (!deleting && length === phrase.length) {
      timer = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && length === 0) {
      timer = setTimeout(() => {
        setIndex((index + 1) % phrases.length);
        setDeleting(false);
      }, 250);
    } else {
      timer = setTimeout(() => {
        setLength(length + (deleting ? -1 : 1));
      }, deleting ? 25 : 50);
    }
    return () => clearTimeout(timer);
  }, [index, length, deleting, reduced]);
  return (
    <div className="chv-typing" aria-hidden="true">
      <Terminal size={13} />
      {reduced ? phrases[0] : phrases[index].slice(0, length)}
      <span className="chv-cursor" />
    </div>
  );
}
function NeuralArt() {
  const reduced = useReducedMotion();
  return (
    <svg viewBox="0 0 180 80" width="100%" height="72">
      <m.g
        style={{ transformOrigin: "90px 40px" }}
        animate={reduced ? {} : { rotate: 360 }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[0, 60, 120].map((angle) => (
          <ellipse
            key={angle}
            cx="90"
            cy="40"
            rx="49"
            ry="15"
            transform={`rotate(${angle} 90 40)`}
            fill="none"
            stroke="var(--c-accent)"
            opacity=".55"
          />
        ))}
        <circle cx="139" cy="40" r="3" fill="var(--c-accent)" />
        <circle cx="65" cy="12" r="2" fill="var(--c-violet)" />
      </m.g>
      <circle
        cx="90"
        cy="40"
        r="18"
        fill="var(--c-accent-soft)"
        stroke="var(--c-accent)"
        strokeOpacity=".4"
      />
      <text
        x="90"
        y="45"
        fontSize="13"
        fontWeight="bold"
        textAnchor="middle"
        fill="var(--c-accent)"
      >
        AI
      </text>
    </svg>
  );
}
const neuralPoints = [
  [12, 24], [12, 60], [12, 96],
  [62, 18], [62, 45], [62, 75], [62, 102],
  [120, 60],
  [178, 18], [178, 45], [178, 75], [178, 102],
  [228, 30], [228, 90],
];
const neuralLinks = [
  [0,3], [0,4], [1,4], [1,5],
  [2,5], [2,6], [3,7], [4,7],
  [5,7], [6,7], [7,8], [7,9],
  [7,10], [7,11], [8,12],
  [9,12], [10,13], [11,13],
];
function AdvancedNeuralNetwork() {
  const reduced = useReducedMotion();
  return (
    <svg
      viewBox="0 0 240 120"
      className="chv-v4-network"
      aria-hidden="true"
    >
      {neuralLinks.map(([a, b], index) => {
        const from = neuralPoints[a];
        const to = neuralPoints[b];
        return (
          <g key={index}>
            <line
              x1={from[0]}
              y1={from[1]}
              x2={to[0]}
              y2={to[1]}
              stroke="var(--c-accent)"
              strokeWidth=".7"
              opacity=".2"
            />
            {!reduced && (
              <m.circle
                r="1.8"
                fill="var(--c-accent)"
                className="chv-v4-packet"
                initial={{
                  cx: from[0],
                  cy: from[1],
                  opacity: 0,
                }}
                animate={{
                  cx: [from[0], to[0]],
                  cy: [from[1], to[1]],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 1.5 + (index % 3) * .4,
                  delay: index * .17,
                  repeat: Infinity,
                  repeatDelay: .5,
                  ease: "linear",
                }}
              />
            )}
          </g>
        );
      })}
      {neuralPoints.map(([x, y], index) => (
        index !== 7 && (
          <m.circle
            key={index}
            cx={x}
            cy={y}
            r="3"
            fill="var(--c-accent)"
            animate={reduced ? {} : {
              opacity: [.3, 1, .3],
              r: [2.5, 3.5, 2.5],
            }}
            transition={{
              duration: 2.5,
              delay: index * .22,
              repeat: Infinity,
            }}
          />
        )
      ))}
      {[0, 1, 2].map((i) => (
        <m.circle
          key={i}
          cx="120"
          cy="60"
          r="22"
          fill="none"
          stroke="var(--c-accent)"
          strokeWidth=".8"
          animate={reduced ? {} : {
            r: [22, 38],
            opacity: [.6, 0],
          }}
          transition={{
            duration: 3,
            delay: i,
            repeat: Infinity,
          }}
        />
      ))}
      <circle
        cx="120"
        cy="60"
        r="21"
        fill="var(--c-surface)"
        stroke="var(--c-accent)"
        strokeWidth="1.4"
      />
      <text
        x="120"
        y="65"
        textAnchor="middle"
        fontSize="14"
        fontWeight="800"
        fill="var(--c-accent)"
      >
        AI
      </text>
    </svg>
  );
}
const developerLines = [
  "class Developer:",
  '  frontend = "React"',
  '  backend = "Django"',
  '  java = "Spring Boot"',
  '  database = "SQL"',
  "  # Build. Connect. Deploy.",
];
function DeveloperCodeStudio() {
  const reduced = useReducedMotion();
  const source = developerLines.join("\n");
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const complete = count >= source.length;
    const timer = setTimeout(() => {
      setCount((current) =>
        complete ? 0 : current + 1
      );
    }, complete ? 4500 : 34);
    return () => clearTimeout(timer);
  }, [count, source, reduced]);
  const visible = reduced
    ? source
    : source.slice(0, count);
  const lines = visible.split("\n");
  function highlight(line) {
    const tokens = line.split(
      /("[^"]*"?|\bclass\b|#.*$)/g
    );
    return tokens.map((token, index) => {
      let color = "var(--c-ink)";
      if (token.startsWith('"')) {
        color = "var(--c-emerald)";
      } else if (token === "class") {
        color = "var(--c-violet)";
      } else if (token.startsWith("#")) {
        color = "var(--c-muted)";
      }
      return (
        <span key={index} style={{ color }}>
          {token}
        </span>
      );
    });
  }
  return (
    <div className="chv-v4-code">
      {developerLines.map((_, index) => (
        <div
          key={index}
          className="chv-v4-code-line"
        >
          <span className="chv-v4-line-number">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span>
            {highlight(lines[index] || "")}
            {index === lines.length - 1 &&
              !reduced && (
                <span className="chv-v4-cursor" />
              )}
          </span>
        </div>
      ))}
    </div>
  );
}
function ExpertiseCard({ ai = false }) {
  const reduced = useReducedMotion();
  function handleMove(event) {
    if (reduced || event.pointerType !== "mouse") {
      return;
    }
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    card.style.setProperty(
      "--rx",
      `${(y / rect.height - .5) * -7}deg`
    );
    card.style.setProperty(
      "--ry",
      `${(x / rect.width - .5) * 7}deg`
    );
  }
  function resetTilt(event) {
    const card = event.currentTarget;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  }
  return (
    <article
      className={
        ai
          ? "chv-v4-card chv-v4-ai"
          : "chv-v4-card chv-v4-editor"
      }
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
    >
      {ai ? (
        <>
          <div className="chv-v4-eyebrow">
            <BrainCircuit size={13} />
            <span>01 / INTELLIGENCE</span>
            <span className="chv-v4-live-dot" />
          </div>
          <h4>
            AI Engineering<span>.</span>
          </h4>
          <p className="chv-v4-description">
            Building intelligence beyond code.
          </p>
          <AdvancedNeuralNetwork />
          <div className="chv-v4-tags">
            {[
              "Python",
              "GenAI",
              "LLMs",
              "Prompts",
            ].map((tag, i) => (
              <span
                key={tag}
                style={{
                  animationDelay: `${i * .65}s`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="chv-v4-footer">
            <Sparkles size={11} />
            INTELLIGENT APPLICATIONS
          </div>
        </>
      ) : (
        <>
          <div className="chv-v4-editor-bar">
            <div className="chv-v4-window-dots">
              <i />
              <i />
              <i />
            </div>
            <span>engineering.py</span>
            <Code2 size={12} />
          </div>
          <div className="chv-v4-editor-body">
            <h4>
              Full Stack<span>.</span>
            </h4>
            <p className="chv-v4-description">
              From architecture to application.
            </p>
            <DeveloperCodeStudio />
          </div>
          <div className="chv-v4-editor-footer">
            <span>SOFTWARE ENGINEERING</span>
            <span>UTF-8</span>
          </div>
        </>
      )}
    </article>
  );
}export default function CinematicHeroVisual() {
  return (
    <div className="chv">
      <style>{styles + `/* PREMIUM PROFILE ALIGNMENT FIX V2 */
.chv-photo img {
  object-position: center top !important;
}
.chv-identity {
  position: relative;
  z-index: 10;
  margin-top: -58px !important;
}
.chv-identity h3 {
  display: inline-block;
  padding: 9px 20px;
  border-radius: 10px;
  background: var(--c-surface);
  border: 1px solid var(--c-line);
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 4px;
  box-shadow: 0 8px 25px #0002;
}
.chv-identity p {
  margin-top: 8px;
}
.chv-typing {
  margin-top: 5px;
  min-height: 35px;
}
@media (max-width: 480px) {
  .chv-identity {
    margin-top: -42px !important;
  }
  .chv-identity h3 {
    font-size: 16px;
    padding: 7px 14px;
  }
}`}</style>
      <div className="chv-stage">
        <div className="chv-watermark" aria-hidden="true">
          AI
        </div>
        <div className="chv-orbit" />
        <div className="chv-orbit second" />
        <div className="chv-outer-ring" />
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className="chv-particle"
            aria-hidden="true"
            style={{
              left: `${50 + 43 * Math.cos(i * Math.PI / 6)}%`,
              top: `${50 + 36 * Math.sin(i * Math.PI / 6)}%`,
              animationDelay: `${i * .35}s`,
              background: i % 2
                ? "var(--c-violet)"
                : "var(--c-accent)",
            }}
          />
        ))}
        <div className="chv-frame">
          <div className="chv-photo">
            <img
              src={photo540}
              srcSet={`${photo360} 360w, ${photo540} 540w, ${photo720} 720w`}
              sizes="(max-width: 480px) 200px, 255px"
              alt="Rahul Bhadekar"
              width={720}
              height={1080}
              fetchPriority="high"
            />
          </div>
        </div>
        <div className="chv-meta left">
          PRIMARY FOCUS
          <strong>ARTIFICIAL</strong>
          <strong>INTELLIGENCE</strong>
          PYTHON / GEN AI
        </div>
        <div className="chv-meta right">
          ENGINEERING
          <strong>INTELLIGENT</strong>
          <strong>SYSTEMS</strong>
          DESIGN / BUILD
        </div>
      </div>
      <div className="chv-identity">
        <h3>AI ENGINEER</h3>
        <p>ENGINEERING THE INTELLIGENT FUTURE</p>
      </div>
      <TypingText />
      <div className="chv-cards">
        <ExpertiseCard ai />
        <ExpertiseCard />
      </div>
      <div className="chv-footer">
        DESIGN / DEVELOP / INNOVATE
      </div>
    </div>
  );
}
