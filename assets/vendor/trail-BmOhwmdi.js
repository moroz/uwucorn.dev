import { DEFAULT_PALETTE } from "./palettes.js";
const GAITS = {
  walk: { duration: 1.15, beats: [0, 0.5, 0.25, 0.75] },
  trot: { duration: 0.76, beats: [0, 0.5, 0.5, 0] },
  canter: { duration: 0.66, beats: [0, 0.3, 0.3, 0.6] },
  gallop: { duration: 0.54, beats: [0, 0.14, 0.4, 0.54] }
};
function gaitForDistance(distance, current) {
  if (distance >= 170 || current === "gallop" && distance >= 135) return "gallop";
  if (distance >= 90 || current !== "walk" && current !== "trot" && distance >= 70) return "canter";
  if (distance >= 36 || current !== "walk" && distance >= 26) return "trot";
  return "walk";
}
function resolveGait(value) {
  return typeof value === "string" && Object.hasOwn(GAITS, value) ? value : "auto";
}
const gallopingUnicornSvg = '<svg class="unicorn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 70" width="100%" height="100%" overflow="visible" fill="#fffdf8" stroke="#291d33" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"\n><g transform="translate(44, 44)"><g class="body"><g transform="translate(-44, -44)"><g transform="translate(29, 36)"><g class="tail"><g transform="translate(-29, -36)"><path fill="#f986c1" d="M31 35C15 15 11 42 2 32Q4 44 14 43L9 48Q26 52 31 35Z" /><path fill="#9d87ff" d="M28 34Q22 32 14 43L9 48Q26 52 28 34Z" /><path fill="#76dcff" d="M25 35Q20 43 15 44Q18 49 31 40Z" /></g></g></g><g class="leg-far-hind" transform="translate(34, 46.5)" fill="#ded6f7"><g class="hind-upper"><path stroke="none" d="M-3.8-5L4-5L2.2 8.5A3 3 0 0 1-3.8 8.5Z" /><path fill="none" d="M-3.8-4L-3.8 8.5A3 3 0 0 0 2.2 8.5L4-4" /><g transform="translate(-0.8, 8.5)"><g class="hind-shin"><path stroke="none" d="M-3-0.5L3-0.5L2.8 5A2.8 2.8 0 0 1-2.8 5Z" /><path fill="none" d="M-3 0L-2.8 5A2.8 2.8 0 0 0 2.8 5L3 0" /><g transform="translate(0, 5)"><g class="hind-hoof"><path d="M-2.8 0Q0 0.7 2.8 0L3.2 3.1Q3.4 4.5 0.3 4.5Q-3 4.5-2.9 3.1Z" /></g></g></g></g></g></g><g class="leg-far-front" transform="translate(52.5, 44.5)" fill="#ded6f7"><g class="front-upper"><path stroke="none" d="M-3.3 0A3.3 3.3 0 0 1 3.3 0L4.4 9A2.9 2.9 0 0 1-1.4 9Z" /><path fill="none" d="M-3.3 0L-1.4 9A2.9 2.9 0 0 0 4.4 9L3.3 0" /><g transform="translate(1.5, 9)"><g class="front-shin"><path stroke="none" d="M-2.9-0.5L2.9-0.5L3 6.2A2.7 2.7 0 0 1-2.4 6.2Z" /><path fill="none" d="M-2.9 0L-2.4 6.2A2.7 2.7 0 0 0 3 6.2L2.9 0" /><g transform="translate(0.3, 6.2)"><g class="front-hoof"><path d="M-2.7 0Q0 0.7 2.7 0L3.1 3.3Q3.3 4.7 0.3 4.7Q-2.9 4.7-2.8 3.3Z" /></g></g></g></g></g></g><path fill="#ff86b4" d="M60 17Q47 5 41 16Q37 22 31 20Q31 26 35 27Q28 31 26 27Q29 43 51 35Z" /><path fill="#a38aff" d="M49 18Q44 30 35 27Q29 31 26 27Q29 43 51 35Z" /><path fill="#74ddfa" d="M46 26Q42 35 33 33L42 42L55 30Z" /><path fill="#ffcd41" d="M56 19L77 2L66 25Z" /><path d="M65 12L70 14" /><path d="M42 33Q26 27 23 43Q22 50 32 52Q41 55 51 49Q58 46 61 34Q70 41 77 35Q85 27 68 20Q64 12 54 15L46 8Q43 14 46 21Z" /><path fill="#ffacd0" d="M76 25Q68 29 71 37Q83 36 79 28Z" /><circle cx="76" cy="30" r=".6" /><circle cx="61" cy="24" r="3.1" fill="#291d33" stroke="none" /><circle cx="62" cy="23" r=".9" fill="white" stroke="none" /><ellipse cx="57" cy="29" rx="3.6" ry="1.8" fill="#ffa8ba" stroke="none" /><g class="leg-near-hind" transform="translate(28, 46.5)" fill="#fffdf8"><g class="hind-upper"><path stroke="none" d="M-4.5 0Q-4.5-4.4 0-4.4Q4.7-4.4 4.7 1.5L2.2 9A3.2 3.2 0 0 1-4.2 9Z" /><path fill="none" d="M-4.5 0.5L-4.2 9A3.2 3.2 0 0 0 2.2 9L4.4 4.8" /><g transform="translate(-1, 9)"><g class="hind-shin"><path stroke="none" d="M-3.2-0.5L3.2-0.5L3 5.5A3 3 0 0 1-3 5.5Z" /><path fill="none" d="M-3.2 0L-3 5.5A3 3 0 0 0 3 5.5L3.2 0" /><g transform="translate(0, 5.5)"><g class="hind-hoof"><path d="M-3 0Q0 0.8 3 0L3.4 3.3Q3.6 4.8 0.3 4.8Q-3.2 4.8-3.1 3.3Z" /></g></g></g></g></g></g><g class="leg-near-front" transform="translate(49.5, 45.5)" fill="#fffdf8"><g class="front-upper"><path stroke="none" d="M-4.2 1.5Q-4.2-4 0.2-4Q4.6-4 4.6 0.5L3.6 9.5A3.1 3.1 0 0 1-2.6 9.5Z" /><path fill="none" d="M-3.8 4.4L-2.6 9.5A3.1 3.1 0 0 0 3.6 9.5L4.5 1" /><g transform="translate(0.5, 9.5)"><g class="front-shin"><path stroke="none" d="M-3.1-0.5L3.1-0.5L3.1 5.9A2.9 2.9 0 0 1-2.7 5.9Z" /><path fill="none" d="M-3.1 0L-2.7 5.9A2.9 2.9 0 0 0 3.1 5.9L3.1 0" /><g transform="translate(0.2, 5.9)"><g class="front-hoof"><path d="M-2.9 0Q0 0.8 2.9 0L3.3 3.4Q3.5 4.9 0.3 4.9Q-3.1 4.9-3 3.4Z" /></g></g></g></g></g></g><path fill="#ffca3c" stroke="none" d="M32 36L34 40L38 42L34 44L32 48L30 44L26 42L30 40Z" /></g></g></g></svg>';
const toggleButtonCss = ":host {\n  display: inline-block;\n  line-height: 0;\n}\n\n:host([hidden]) {\n  display: none;\n}\n\nbutton {\n  display: inline-grid;\n  place-items: center;\n  width: var(--uwucorn-button-size, 44px);\n  height: var(--uwucorn-button-size, 44px);\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n  border-radius: var(--uwucorn-button-radius, 8px);\n}\n\nbutton:focus-visible {\n  outline: 2px solid currentColor;\n  outline-offset: 2px;\n}\n";
const trailOverlayCss = ':host {\n  position: fixed;\n  inset: 0;\n  pointer-events: none;\n  overflow: hidden;\n  display: block;\n}\n\n.trail {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  overflow: hidden;\n}\n\n.companion {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: var(--uwucorn-width, 58px);\n  height: var(--uwucorn-height, 48px);\n  z-index: 1;\n  opacity: 0;\n  filter: drop-shadow(0 1px 1px #0003);\n  transform-origin: 50% 50%;\n  will-change: transform, opacity;\n}\n\n.unicorn {\n  --gallop-duration: 0.54s;\n  display: block;\n  width: 100%;\n  height: 100%;\n  overflow: visible;\n}\n\n.body,\n.tail,\n.hind-upper,\n.hind-shin,\n.hind-hoof,\n.front-upper,\n.front-shin,\n.front-hoof {\n  transform-origin: 0 0;\n  transition: transform 0.22s ease-out;\n}\n\n/* Gait leg phase offsets (matching GAITS in src/gaits.ts) */\n.leg-far-hind {\n  --delay: 0s;\n}\n.leg-near-hind {\n  --delay: calc(var(--gallop-duration) * -0.86);\n}\n.leg-far-front {\n  --delay: calc(var(--gallop-duration) * -0.6);\n}\n.leg-near-front {\n  --delay: calc(var(--gallop-duration) * -0.46);\n}\n\n[data-gait="walk"] .leg-far-hind {\n  --delay: 0s;\n}\n[data-gait="walk"] .leg-near-hind {\n  --delay: calc(var(--gallop-duration) * -0.5);\n}\n[data-gait="walk"] .leg-far-front {\n  --delay: calc(var(--gallop-duration) * -0.75);\n}\n[data-gait="walk"] .leg-near-front {\n  --delay: calc(var(--gallop-duration) * -0.25);\n}\n\n[data-gait="trot"] .leg-far-hind {\n  --delay: 0s;\n}\n[data-gait="trot"] .leg-near-hind {\n  --delay: calc(var(--gallop-duration) * -0.5);\n}\n[data-gait="trot"] .leg-far-front {\n  --delay: calc(var(--gallop-duration) * -0.5);\n}\n[data-gait="trot"] .leg-near-front {\n  --delay: 0s;\n}\n\n[data-gait="canter"] .leg-far-hind {\n  --delay: 0s;\n}\n[data-gait="canter"] .leg-near-hind {\n  --delay: calc(var(--gallop-duration) * -0.7);\n}\n[data-gait="canter"] .leg-far-front {\n  --delay: calc(var(--gallop-duration) * -0.7);\n}\n[data-gait="canter"] .leg-near-front {\n  --delay: calc(var(--gallop-duration) * -0.4);\n}\n\n/* Running stride animations */\n.running .body {\n  animation: uwucorn-body-bounce var(--gallop-duration) linear infinite;\n}\n\n.running .tail {\n  animation: uwucorn-tail-swish var(--gallop-duration) ease-in-out infinite;\n}\n\n.running .hind-upper {\n  animation: uwucorn-hind-hip var(--gallop-duration) linear var(--delay) infinite;\n}\n\n.running .hind-shin {\n  animation: uwucorn-hind-shin var(--gallop-duration) linear var(--delay) infinite;\n}\n\n.running .hind-hoof {\n  animation: uwucorn-hind-hoof var(--gallop-duration) linear var(--delay) infinite;\n}\n\n.running .front-upper {\n  animation: uwucorn-front-shoulder var(--gallop-duration) linear var(--delay) infinite;\n}\n\n.running .front-shin {\n  animation: uwucorn-front-knee var(--gallop-duration) linear var(--delay) infinite;\n}\n\n.running .front-hoof {\n  animation: uwucorn-front-hoof var(--gallop-duration) linear var(--delay) infinite;\n}\n\n.running[data-gait="walk"] .body {\n  animation-name: uwucorn-walk;\n}\n\n.running[data-gait="trot"] .body {\n  animation-name: uwucorn-trot;\n}\n\n.running[data-gait="canter"] .body {\n  animation-name: uwucorn-canter;\n}\n\n@keyframes uwucorn-walk {\n  0%,\n  50%,\n  100% {\n    transform: translateY(0.5px) rotate(1deg);\n  }\n  25%,\n  75% {\n    transform: translateY(-0.5px) rotate(-1deg);\n  }\n}\n\n@keyframes uwucorn-trot {\n  0%,\n  50%,\n  100% {\n    transform: translateY(0);\n  }\n  15%,\n  65% {\n    transform: translateY(1.5px);\n  }\n  40%,\n  90% {\n    transform: translateY(-3px);\n  }\n}\n\n@keyframes uwucorn-canter {\n  0%,\n  100% {\n    transform: translateY(-1px) rotate(-5deg);\n  }\n  30% {\n    transform: translateY(1px) rotate(-1deg);\n  }\n  60% {\n    transform: translateY(2px) rotate(5deg);\n  }\n  85% {\n    transform: translateY(-3px) rotate(-2deg);\n  }\n}\n\n/* Keep the walking stance longer and the swing lower than a running stride. */\n.running[data-gait="walk"] :is(.hind-upper, .front-upper) {\n  animation-name: uwucorn-step;\n}\n\n.running[data-gait="walk"] .hind-shin {\n  animation-name: uwucorn-hock;\n}\n\n.running[data-gait="walk"] .front-shin {\n  animation-name: uwucorn-knee;\n}\n\n.running[data-gait="walk"] :is(.hind-hoof, .front-hoof) {\n  animation-name: uwucorn-hoof;\n}\n\n@keyframes uwucorn-step {\n  0%,\n  100% {\n    transform: rotate(-20deg);\n  }\n  57% {\n    transform: rotate(20deg);\n  }\n  83% {\n    transform: rotate(-14deg);\n  }\n}\n\n@keyframes uwucorn-hock {\n  0%,\n  57%,\n  100% {\n    transform: rotate(0);\n  }\n  74% {\n    transform: rotate(26deg);\n  }\n}\n\n@keyframes uwucorn-knee {\n  0%,\n  57%,\n  100% {\n    transform: rotate(0);\n  }\n  74% {\n    transform: rotate(-30deg);\n  }\n}\n\n@keyframes uwucorn-hoof {\n  0%,\n  100% {\n    transform: rotate(12deg);\n  }\n  57% {\n    transform: rotate(-12deg);\n  }\n}\n\n@keyframes uwucorn-body-bounce {\n  0% {\n    transform: translateY(0.8px) rotate(-3.5deg);\n    animation-timing-function: ease-out;\n  }\n  16% {\n    transform: translateY(-1.8px) rotate(-5deg);\n    animation-timing-function: ease-in-out;\n  }\n  34% {\n    transform: translateY(-0.5px) rotate(3.5deg);\n    animation-timing-function: ease-in;\n  }\n  48% {\n    transform: translateY(2px) rotate(4deg);\n    animation-timing-function: ease-out;\n  }\n  62% {\n    transform: translateY(0.5px) rotate(-1.5deg);\n    animation-timing-function: ease-out;\n  }\n  82% {\n    transform: translateY(-5px) rotate(-5.5deg);\n    animation-timing-function: ease-in;\n  }\n  100% {\n    transform: translateY(0.8px) rotate(-3.5deg);\n  }\n}\n\n@keyframes uwucorn-tail-swish {\n  0% {\n    transform: rotate(4deg);\n  }\n  25% {\n    transform: rotate(-7deg);\n  }\n  50% {\n    transform: rotate(8deg);\n  }\n  75% {\n    transform: rotate(-5deg);\n  }\n  100% {\n    transform: rotate(4deg);\n  }\n}\n\n@keyframes uwucorn-hind-hip {\n  0% {\n    transform: rotate(-32deg);\n  }\n  12% {\n    transform: rotate(2deg);\n  }\n  26% {\n    transform: rotate(44deg);\n    animation-timing-function: ease-in-out;\n  }\n  44% {\n    transform: rotate(24deg);\n    animation-timing-function: ease-in-out;\n  }\n  68% {\n    transform: rotate(-28deg);\n    animation-timing-function: ease-out;\n  }\n  88% {\n    transform: rotate(-38deg);\n    animation-timing-function: ease-in;\n  }\n  100% {\n    transform: rotate(-32deg);\n  }\n}\n\n@keyframes uwucorn-hind-shin {\n  0% {\n    transform: rotate(-4deg);\n  }\n  12% {\n    transform: rotate(4deg);\n  }\n  26% {\n    transform: rotate(4deg);\n    animation-timing-function: ease-out;\n  }\n  46% {\n    transform: rotate(44deg);\n    animation-timing-function: ease-in-out;\n  }\n  68% {\n    transform: rotate(34deg);\n    animation-timing-function: ease-in-out;\n  }\n  88% {\n    transform: rotate(2deg);\n  }\n  100% {\n    transform: rotate(-4deg);\n  }\n}\n\n@keyframes uwucorn-hind-hoof {\n  0% {\n    transform: rotate(16deg);\n  }\n  12% {\n    transform: rotate(-6deg);\n  }\n  26% {\n    transform: rotate(22deg);\n    animation-timing-function: ease-out;\n  }\n  48% {\n    transform: rotate(34deg);\n    animation-timing-function: ease-in-out;\n  }\n  72% {\n    transform: rotate(26deg);\n    animation-timing-function: ease-in-out;\n  }\n  88% {\n    transform: rotate(12deg);\n  }\n  100% {\n    transform: rotate(16deg);\n  }\n}\n\n@keyframes uwucorn-front-shoulder {\n  0% {\n    transform: rotate(-36deg);\n  }\n  12% {\n    transform: rotate(2deg);\n  }\n  26% {\n    transform: rotate(34deg);\n    animation-timing-function: ease-in-out;\n  }\n  46% {\n    transform: rotate(10deg);\n    animation-timing-function: ease-in-out;\n  }\n  70% {\n    transform: rotate(-32deg);\n    animation-timing-function: ease-out;\n  }\n  88% {\n    transform: rotate(-46deg);\n    animation-timing-function: ease-in;\n  }\n  100% {\n    transform: rotate(-36deg);\n  }\n}\n\n@keyframes uwucorn-front-knee {\n  0% {\n    transform: rotate(4deg);\n  }\n  12% {\n    transform: rotate(4deg);\n  }\n  26% {\n    transform: rotate(18deg);\n    animation-timing-function: ease-out;\n  }\n  48% {\n    transform: rotate(74deg);\n    animation-timing-function: ease-in-out;\n  }\n  70% {\n    transform: rotate(42deg);\n    animation-timing-function: ease-in-out;\n  }\n  88% {\n    transform: rotate(6deg);\n  }\n  100% {\n    transform: rotate(4deg);\n  }\n}\n\n@keyframes uwucorn-front-hoof {\n  0% {\n    transform: rotate(14deg);\n  }\n  12% {\n    transform: rotate(-6deg);\n  }\n  26% {\n    transform: rotate(24deg);\n    animation-timing-function: ease-out;\n  }\n  48% {\n    transform: rotate(36deg);\n    animation-timing-function: ease-in-out;\n  }\n  72% {\n    transform: rotate(22deg);\n    animation-timing-function: ease-in-out;\n  }\n  88% {\n    transform: rotate(6deg);\n  }\n  100% {\n    transform: rotate(14deg);\n  }\n}\n';
const unicornIconOffSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 84 84" aria-hidden="true"\n><circle cx="42" cy="42" r="37" fill="#fffdf8" /><g transform="translate(9 14) scale(0.78)" opacity="0.85" fill="#fffdf8" stroke="#291d33" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" ><path fill="#f986c1" d="M31 35C15 15 11 42 2 32Q4 44 14 43L9 48Q26 52 31 35Z" /><path fill="#9d87ff" d="M28 34Q22 32 14 43L9 48Q26 52 28 34Z" /><path fill="#76dcff" d="M25 35Q20 43 15 44Q18 49 31 40Z" /><path fill="#ff86b4" d="M60 17Q47 5 41 16Q37 22 31 20Q31 26 35 27Q28 31 26 27Q29 43 51 35Z" /><path fill="#a38aff" d="M49 18Q44 30 35 27Q29 31 26 27Q29 43 51 35Z" /><path fill="#74ddfa" d="M46 26Q42 35 33 33L42 42L55 30Z" /><path fill="#ffcd41" d="M56 19L77 2L66 25Z" /><path fill="#ded6f7" d="M27 47L26 63Q29 69 34 64L40 50M46 45L61 51Q68 52 68 45L56 38Z" /><path d="M42 33Q26 27 23 43L12 54Q8 62 17 62L32 52Q40 57 51 49L65 62Q72 64 72 56L57 39L61 34Q70 41 77 35Q85 27 68 20Q64 12 54 15L46 8Q43 14 46 21Z" /><path fill="#ffacd0" d="M76 25Q68 29 71 37Q83 36 79 28Z" /><circle cx="61" cy="24" r="3.4" fill="#291d33" stroke="none" /><circle cx="62" cy="23" r="1.1" fill="white" stroke="none" /><ellipse cx="57" cy="29" rx="3.8" ry="2" fill="#ffa8ba" stroke="none" /></g><circle cx="42" cy="42" r="36" fill="none" stroke="#dc2626" stroke-width="7.5" /><line x1="16.5" y1="16.5" x2="67.5" y2="67.5" stroke="#dc2626" stroke-width="7.5" stroke-linecap="butt" /></svg>';
const unicornIconOnSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 84 84" aria-hidden="true"\n><g transform="translate(0 7)" opacity="1" fill="#fffdf8" stroke="#291d33" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" ><path fill="#f986c1" d="M31 35C15 15 11 42 2 32Q4 44 14 43L9 48Q26 52 31 35Z" /><path fill="#9d87ff" d="M28 34Q22 32 14 43L9 48Q26 52 28 34Z" /><path fill="#76dcff" d="M25 35Q20 43 15 44Q18 49 31 40Z" /><path fill="#ff86b4" d="M60 17Q47 5 41 16Q37 22 31 20Q31 26 35 27Q28 31 26 27Q29 43 51 35Z" /><path fill="#a38aff" d="M49 18Q44 30 35 27Q29 31 26 27Q29 43 51 35Z" /><path fill="#74ddfa" d="M46 26Q42 35 33 33L42 42L55 30Z" /><path fill="#ffcd41" d="M56 19L77 2L66 25Z" /><path fill="#ded6f7" d="M27 47L26 63Q29 69 34 64L40 50M46 45L61 51Q68 52 68 45L56 38Z" /><path d="M42 33Q26 27 23 43L12 54Q8 62 17 62L32 52Q40 57 51 49L65 62Q72 64 72 56L57 39L61 34Q70 41 77 35Q85 27 68 20Q64 12 54 15L46 8Q43 14 46 21Z" /><path fill="#ffacd0" d="M76 25Q68 29 71 37Q83 36 79 28Z" /><circle cx="61" cy="24" r="3.4" fill="#291d33" stroke="none" /><circle cx="62" cy="23" r="1.1" fill="white" stroke="none" /><ellipse cx="57" cy="29" rx="3.8" ry="2" fill="#ffa8ba" stroke="none" /></g></svg>';
const GALLOPING_UNICORN_SVG = gallopingUnicornSvg;
const TRAIL_OVERLAY_STYLES = trailOverlayCss;
const TOGGLE_BUTTON_STYLES = toggleButtonCss;
function renderUnicornIconMarkup(options = {}) {
  const enabled = options.enabled ?? true;
  const size = options.size ?? 28;
  const base = enabled ? unicornIconOnSvg : unicornIconOffSvg;
  return base.replace(/\bwidth="[^"]*"/, `width="${size}"`).replace(/\bheight="[^"]*"/, `height="${size}"`);
}
function createUnicornIcon(options = {}) {
  if (typeof document === "undefined") {
    throw new Error("createUnicornIcon() requires a browser DOM environment.");
  }
  const template = document.createElement("template");
  template.innerHTML = renderUnicornIconMarkup(options);
  return template.content.firstElementChild;
}
const HOOVES = [
  { localX: -6, localY: 20 },
  { localX: -10, localY: 21 },
  { localX: 8, localY: 21 },
  { localX: 5, localY: 22 }
];
const GRAVITY = 420;
const MAX_EMIT_PER_FRAME = 6;
const MAX_KICKED_PER_FRAME = 26;
const BIN_SIZE = 2;
const FLAKE_BIN_SIZE = 8;
const MAX_SLOPE = 0.65;
const MAX_BOUNCES = 3;
const MAX_SLIDE_TIME = 0.75;
let sharedPersistedPile = null;
function clamp$1(value, min, max) {
  return value < min ? min : value > max ? max : value;
}
function getMaxPileHeight(viewportHeight, limit) {
  const full = Math.max(0, viewportHeight - 16);
  return limit === void 0 ? full : clamp$1(limit, 0, full);
}
function configureOverlayCanvas(canvas) {
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.position = "absolute";
  canvas.style.inset = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.pointerEvents = "none";
}
function sampleHeight(heights, x) {
  const maxIdx = heights.length - 1;
  if (maxIdx < 0) return 0;
  const fx = clamp$1(x / BIN_SIZE, 0, maxIdx);
  const i0 = Math.floor(fx);
  const i1 = Math.min(i0 + 1, maxIdx);
  const t = fx - i0;
  const h0 = heights[i0] ?? 0;
  const h1 = heights[i1] ?? 0;
  return h0 + (h1 - h0) * t;
}
function adjustHeight(heights, x, amount, maxHeight) {
  const maxIdx = heights.length - 1;
  if (maxIdx < 0) return;
  const center = clamp$1(Math.round(x / BIN_SIZE), 0, maxIdx);
  const add = (idx, delta) => {
    if (idx < 0 || idx > maxIdx) return;
    heights[idx] = clamp$1((heights[idx] ?? 0) + delta, 0, maxHeight);
  };
  add(center, amount);
  add(center - 1, amount * 0.55);
  add(center + 1, amount * 0.55);
  add(center - 2, amount * 0.2);
  add(center + 2, amount * 0.2);
  const maxStep = BIN_SIZE * MAX_SLOPE;
  const lo = Math.max(0, center - 4);
  const hi = Math.min(maxIdx, center + 4);
  for (let pass = 0; pass < 2; pass++) {
    for (let i = lo; i < hi; i++) {
      const a = heights[i] ?? 0;
      const b = heights[i + 1] ?? 0;
      const diff = a - b;
      if (diff > maxStep) {
        const shift = (diff - maxStep) * 0.45;
        heights[i] = Math.max(0, a - shift);
        heights[i + 1] = clamp$1(b + shift, 0, maxHeight);
      } else if (-diff > maxStep) {
        const shift = (-diff - maxStep) * 0.45;
        heights[i] = clamp$1(a + shift, 0, maxHeight);
        heights[i + 1] = Math.max(0, b - shift);
      }
    }
  }
}
function createBins(width) {
  const count = Math.max(1, Math.ceil(width / FLAKE_BIN_SIZE));
  return Array.from({ length: count }, () => []);
}
function drawParticle(ctx, x, y, size, rotation, color, shape, alpha, glint) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  if (shape === 0) {
    const outer = size * 1.45;
    const inner = size * 0.38;
    ctx.beginPath();
    ctx.moveTo(0, -outer);
    ctx.lineTo(inner, -inner);
    ctx.lineTo(outer, 0);
    ctx.lineTo(inner, inner);
    ctx.lineTo(0, outer);
    ctx.lineTo(-inner, inner);
    ctx.lineTo(-outer, 0);
    ctx.lineTo(-inner, -inner);
    ctx.closePath();
    ctx.fill();
  } else if (shape === 1) {
    const rx = size * 1.15;
    const ry = size * 0.72;
    ctx.beginPath();
    ctx.moveTo(0, -ry);
    ctx.lineTo(rx, 0);
    ctx.lineTo(0, ry);
    ctx.lineTo(-rx, 0);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.78, 0, Math.PI * 2);
    ctx.fill();
  }
  if (glint > 0.05) {
    ctx.globalAlpha = alpha * glint;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.36, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
function drawSettledFlake(ctx, f) {
  drawParticle(
    ctx,
    f.x,
    f.y,
    f.size,
    f.rotation,
    f.color,
    f.shape,
    0.92,
    f.shape === 2 ? 0.25 : 0.45
  );
}
function redrawSettledStrip(pile, ctx, minBin, maxBin) {
  const lastBin = pile.bins.length - 1;
  const lo = clamp$1(minBin, 0, lastBin);
  const hi = clamp$1(maxBin, 0, lastBin);
  const pad = 8;
  const x0 = Math.max(0, lo * FLAKE_BIN_SIZE - pad);
  const x1 = Math.min(pile.width, (hi + 1) * FLAKE_BIN_SIZE + pad);
  ctx.save();
  ctx.setTransform(pile.dpr, 0, 0, pile.dpr, 0, 0);
  ctx.beginPath();
  ctx.rect(x0, 0, x1 - x0, pile.height);
  ctx.clip();
  ctx.clearRect(x0, 0, x1 - x0, pile.height);
  const drawLo = clamp$1(lo - 1, 0, lastBin);
  const drawHi = clamp$1(hi + 1, 0, lastBin);
  for (let b = drawLo; b <= drawHi; b++) {
    const bucket = pile.bins[b];
    if (!bucket) continue;
    for (const flake of bucket) {
      drawSettledFlake(ctx, flake);
    }
  }
  ctx.restore();
}
function redrawEntirePile(pile, ctx) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, pile.canvas.width, pile.canvas.height);
  ctx.setTransform(pile.dpr, 0, 0, pile.dpr, 0, 0);
  for (const bucket of pile.bins) {
    for (const flake of bucket) {
      drawSettledFlake(ctx, flake);
    }
  }
}
function clearPileState(pile) {
  pile.heights.fill(0);
  for (const bucket of pile.bins) {
    bucket.length = 0;
  }
  pile.flakeCount = 0;
  const ctx = pile.canvas.getContext("2d");
  if (ctx) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, pile.canvas.width, pile.canvas.height);
    ctx.setTransform(pile.dpr, 0, 0, pile.dpr, 0, 0);
  }
}
function createPile(width, height, dpr) {
  const canvas = document.createElement("canvas");
  configureOverlayCanvas(canvas);
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.max(1, Math.round(height * dpr));
  return {
    canvas,
    width,
    height,
    dpr,
    heights: new Float32Array(Math.max(1, Math.ceil(width / BIN_SIZE))),
    bins: createBins(width),
    flakeCount: 0,
    inUse: false
  };
}
function resizePile(pile, newW, newH, newDpr) {
  const deltaH = newH - pile.height;
  pile.canvas.width = Math.max(1, Math.round(newW * newDpr));
  pile.canvas.height = Math.max(1, Math.round(newH * newDpr));
  const newBinCount = Math.max(1, Math.ceil(newW / FLAKE_BIN_SIZE));
  const nextBins = createBins(newW);
  let nextCount = 0;
  for (const bucket of pile.bins) {
    for (const flake of bucket) {
      if (flake.x > newW + 4) continue;
      flake.y = clamp$1(flake.y + deltaH, flake.size, newH - flake.size * 0.5);
      const nb = clamp$1(
        Math.floor(flake.x / FLAKE_BIN_SIZE),
        0,
        newBinCount - 1
      );
      nextBins[nb]?.push(flake);
      nextCount += 1;
    }
  }
  const newHeightBins = Math.max(1, Math.ceil(newW / BIN_SIZE));
  const nextHeights = new Float32Array(newHeightBins);
  const copyLen = Math.min(pile.heights.length, newHeightBins);
  for (let i = 0; i < copyLen; i++) {
    nextHeights[i] = Math.min(pile.heights[i] ?? 0, newH);
  }
  pile.width = newW;
  pile.height = newH;
  pile.dpr = newDpr;
  pile.heights = nextHeights;
  pile.bins = nextBins;
  pile.flakeCount = nextCount;
  const ctx = pile.canvas.getContext("2d");
  if (ctx) {
    redrawEntirePile(pile, ctx);
  }
}
class GlitterField {
  settledCanvas;
  pile;
  usesSharedPile;
  settledCtx;
  active = [];
  scale;
  palette;
  persistPile;
  maxActiveParticles;
  maxSettledFlakes;
  maxPileHeight;
  vw;
  vh;
  emitCarry = 0;
  constructor(options) {
    this.vw = options.width;
    this.vh = options.height;
    this.scale = options.scale;
    this.palette = options.palette;
    this.persistPile = options.persistPile;
    this.maxActiveParticles = options.maxActiveParticles;
    this.maxSettledFlakes = options.maxSettledFlakes;
    this.maxPileHeight = options.maxPileHeight;
    if (options.persistPile && (!sharedPersistedPile || !sharedPersistedPile.inUse)) {
      if (!sharedPersistedPile) {
        sharedPersistedPile = createPile(
          options.width,
          options.height,
          options.dpr
        );
      } else if (sharedPersistedPile.width !== options.width || sharedPersistedPile.height !== options.height || sharedPersistedPile.dpr !== options.dpr) {
        resizePile(
          sharedPersistedPile,
          options.width,
          options.height,
          options.dpr
        );
      }
      this.pile = sharedPersistedPile;
      this.usesSharedPile = true;
    } else {
      this.pile = createPile(options.width, options.height, options.dpr);
      this.usesSharedPile = false;
    }
    this.pile.inUse = true;
    this.settledCanvas = this.pile.canvas;
    configureOverlayCanvas(this.settledCanvas);
    this.settledCtx = this.settledCanvas.getContext("2d");
    this.settledCtx?.setTransform(options.dpr, 0, 0, options.dpr, 0, 0);
  }
  get hasActive() {
    return this.active.length > 0;
  }
  emit(pose, beats, stridePhase, dt) {
    if (!pose.running || pose.opacity < 0.15) return;
    const rate = 24 + Math.min(pose.speed, 900) * 0.065;
    this.emitCarry = Math.min(this.emitCarry + rate * dt, MAX_EMIT_PER_FRAME);
    while (this.emitCarry >= 1 && this.active.length < this.maxActiveParticles) {
      this.emitCarry -= 1;
      const color = this.palette[Math.floor(Math.random() * this.palette.length)] ?? "#ffd43b";
      const roll = Math.random();
      const shape = roll < 0.36 ? 0 : roll < 0.72 ? 1 : 2;
      let spawnX;
      let spawnY;
      let pvx;
      let pvy;
      if (Math.random() < 0.65) {
        [spawnX, spawnY] = pose.localToWorld(-22 * this.scale, 5 * this.scale);
        const kick = 24 + Math.random() * 68;
        pvx = pose.vx * 0.24 - pose.facing * kick + (Math.random() - 0.5) * 44;
        pvy = pose.vy * 0.18 - (18 + Math.random() * 64);
      } else {
        let activeHoof = HOOVES[0];
        let bestScore = -1;
        for (let b = 0; b < HOOVES.length; b++) {
          const hoof = HOOVES[b];
          const rel = (stridePhase - beats[b] + 1) % 1;
          const score = rel < 0.35 ? 1 - Math.abs(rel - 0.18) : 0;
          if (score > bestScore || score === bestScore && Math.random() < 0.5) {
            bestScore = score;
            activeHoof = hoof;
          }
        }
        [spawnX, spawnY] = pose.localToWorld(
          (activeHoof.localX + (Math.random() - 0.5) * 6) * this.scale,
          (activeHoof.localY + (Math.random() - 0.5) * 4) * this.scale
        );
        const hoofKick = 55 + Math.min(pose.speed, 700) * 0.14 + Math.random() * 60;
        pvx = pose.vx * 0.15 - pose.facing * hoofKick + (Math.random() - 0.5) * 38;
        pvy = pose.vy * 0.12 - (32 + Math.random() * 75);
      }
      this.active.push({
        x: spawnX + (Math.random() - 0.5) * 8 * this.scale,
        y: spawnY + (Math.random() - 0.5) * 8 * this.scale,
        vx: pvx,
        vy: pvy,
        size: (1.6 + Math.random() * 1.9) * Math.max(0.7, Math.sqrt(this.scale)),
        drag: 1.1 + Math.random() * 1.3,
        restitution: 0.22 + Math.random() * 0.22,
        rotation: Math.random() * Math.PI * 2,
        angularVel: (Math.random() - 0.5) * 10,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 7 + Math.random() * 9,
        color,
        shape,
        bounces: 0,
        slideTime: 0,
        kickCooldown: 0.18
      });
    }
  }
  // Disturb and kick up settled glitter like road dust when hooves run near/through the pile
  kickSettled(pose, beats, stridePhase) {
    if (pose.opacity < 0.18 || pose.speed < 14 || this.pile.flakeCount === 0) {
      return;
    }
    let stridePower = 0.45;
    for (let b = 0; b < HOOVES.length; b++) {
      const rel = (stridePhase - beats[b] + 1) % 1;
      if (rel < 0.32) {
        const pulse = Math.sin(rel / 0.32 * Math.PI);
        if (pulse > stridePower) stridePower = pulse;
      }
    }
    const speedFactor = clamp$1(pose.speed / 280, 0.28, 1.85);
    const [hindX, hindY] = pose.localToWorld(-12 * this.scale, 20 * this.scale);
    const [frontX, frontY] = pose.localToWorld(
      10 * this.scale,
      21 * this.scale
    );
    const hoofBottomY = Math.max(hindY, frontY) + 6 * this.scale;
    const wakeReachY = (34 + speedFactor * 14) * this.scale;
    const minX = Math.min(hindX, frontX) - 14 * this.scale;
    const maxX = Math.max(hindX, frontX) + 14 * this.scale;
    const lastBin = this.pile.bins.length - 1;
    const minBin = clamp$1(Math.floor(minX / FLAKE_BIN_SIZE), 0, lastBin);
    const maxBin = clamp$1(Math.floor(maxX / FLAKE_BIN_SIZE), 0, lastBin);
    let localPeakH = 0;
    for (let sx = Math.max(0, minX); sx <= Math.min(this.vw, maxX); sx += 8) {
      const h = sampleHeight(this.pile.heights, sx);
      if (h > localPeakH) localPeakH = h;
    }
    if (hoofBottomY + wakeReachY < this.vh - localPeakH - 6) return;
    const maxHeight = getMaxPileHeight(this.vh, this.maxPileHeight);
    const budget = Math.min(
      MAX_KICKED_PER_FRAME,
      this.maxActiveParticles - this.active.length,
      Math.ceil((5 + speedFactor * 10) * stridePower)
    );
    if (budget <= 0) return;
    let kicked = 0;
    let dirtyMinBin = lastBin + 1;
    let dirtyMaxBin = -1;
    for (let b = minBin; b <= maxBin && kicked < budget; b++) {
      const bucket = this.pile.bins[b];
      if (!bucket || bucket.length === 0) continue;
      for (let i = bucket.length - 1; i >= 0 && kicked < budget; i--) {
        const flake = bucket[i];
        if (!flake) continue;
        const dHind = Math.hypot(flake.x - hindX, flake.y - hindY);
        const dFront = Math.hypot(flake.x - frontX, flake.y - frontY);
        const dist = Math.min(dHind, dFront);
        const reach = 18 * this.scale + wakeReachY * 0.72;
        if (dist > reach) continue;
        const proximity = 1 - dist / reach;
        const liftChance = dist < 18 * this.scale ? 0.92 : clamp$1(proximity * proximity * speedFactor * 0.9, 0.08, 0.85);
        if (Math.random() > liftChance) continue;
        const last = bucket.pop();
        if (last && i < bucket.length) {
          bucket[i] = last;
        }
        this.pile.flakeCount -= 1;
        adjustHeight(this.pile.heights, flake.x, -flake.size * 0.42, maxHeight);
        const slump = flake.size * 0.55;
        for (const other of bucket) {
          if (other.y < flake.y) {
            other.y = Math.min(other.y + slump, this.vh - other.size * 0.5);
          }
        }
        if (b < dirtyMinBin) dirtyMinBin = b;
        if (b > dirtyMaxBin) dirtyMaxBin = b;
        if (bucket.length === 0) {
          const hStart = clamp$1(
            Math.floor(b * FLAKE_BIN_SIZE / BIN_SIZE),
            0,
            this.pile.heights.length - 1
          );
          const hEnd = clamp$1(
            Math.ceil((b + 1) * FLAKE_BIN_SIZE / BIN_SIZE),
            0,
            this.pile.heights.length - 1
          );
          for (let hi = hStart; hi <= hEnd; hi++) {
            this.pile.heights[hi] = (this.pile.heights[hi] ?? 0) * 0.35;
          }
        }
        const kickDir = pose.vx !== 0 ? pose.vx > 0 ? -1 : 1 : -pose.facing;
        const directHit = dist < 20 * this.scale;
        const horizontalKick = (directHit ? 85 : 35) + pose.speed * (directHit ? 0.34 : 0.16) + Math.random() * 110;
        const verticalKick = (directHit ? 115 : 55) + pose.speed * (directHit ? 0.3 : 0.14) + Math.random() * 115;
        this.active.push({
          x: flake.x,
          y: flake.y - 1.5,
          vx: kickDir * horizontalKick + (Math.random() - 0.5) * 70,
          vy: -verticalKick * (0.65 + 0.5 * proximity),
          size: flake.size,
          drag: 1.05 + Math.random() * 1.4,
          restitution: 0.24 + Math.random() * 0.22,
          rotation: flake.rotation,
          angularVel: kickDir * (6 + Math.random() * 14),
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 9 + Math.random() * 10,
          color: flake.color,
          shape: flake.shape,
          bounces: 0,
          slideTime: 0,
          kickCooldown: 0.16
        });
        kicked += 1;
      }
    }
    if (dirtyMaxBin >= dirtyMinBin) {
      for (let b = dirtyMinBin; b <= dirtyMaxBin; b++) {
        const bucket = this.pile.bins[b];
        if (!bucket) continue;
        for (const flake of bucket) {
          const surfaceY = this.vh - sampleHeight(this.pile.heights, flake.x) - flake.size * 0.65;
          if (flake.y < surfaceY) {
            flake.y = Math.min(surfaceY, this.vh - flake.size * 0.5);
          }
        }
      }
      if (this.settledCtx) {
        redrawSettledStrip(
          this.pile,
          this.settledCtx,
          dirtyMinBin,
          dirtyMaxBin
        );
      }
    }
  }
  evictNearestFlake(bucket, targetY) {
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < bucket.length; i++) {
      const dist = Math.abs(bucket[i].y - targetY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    return bestIdx;
  }
  evictDensestFlakeInPile() {
    let fullest = null;
    for (const bucket of this.pile.bins) {
      if (bucket.length >= 2 && (!fullest || bucket.length > fullest.length)) {
        fullest = bucket;
      }
    }
    if (!fullest) return false;
    const sorted = fullest.map((f, idx) => ({ y: f.y, idx })).sort((a, b) => a.y - b.y);
    let removeIdx = sorted[0].idx;
    let minGap = Infinity;
    for (let i = 1; i < sorted.length; i++) {
      const gap = sorted[i].y - sorted[i - 1].y;
      if (gap < minGap) {
        minGap = gap;
        removeIdx = sorted[i - 1].idx;
      }
    }
    const last = fullest.pop();
    if (last && removeIdx < fullest.length) {
      fullest[removeIdx] = last;
    }
    this.pile.flakeCount -= 1;
    return true;
  }
  bakeParticle(p) {
    const flake = {
      x: p.x,
      y: p.y,
      size: p.size,
      rotation: p.rotation,
      color: p.color,
      shape: p.shape
    };
    const binIdx = clamp$1(
      Math.floor(p.x / FLAKE_BIN_SIZE),
      0,
      this.pile.bins.length - 1
    );
    const bucket = this.pile.bins[binIdx];
    if (bucket) {
      if (this.pile.flakeCount >= this.maxSettledFlakes) {
        if (bucket.length > 0) {
          const replaceIdx = this.evictNearestFlake(bucket, flake.y);
          bucket[replaceIdx] = flake;
        } else if (this.evictDensestFlakeInPile()) {
          bucket.push(flake);
          this.pile.flakeCount += 1;
        }
      } else {
        bucket.push(flake);
        this.pile.flakeCount += 1;
      }
    }
    if (this.settledCtx) {
      drawSettledFlake(this.settledCtx, flake);
    }
    adjustHeight(
      this.pile.heights,
      p.x,
      p.size * 0.42,
      getMaxPileHeight(this.vh, this.maxPileHeight)
    );
  }
  step(dt, pose) {
    if (this.active.length === 0) return;
    const airDragYScale = 0.65;
    const canLegInteract = pose.hasPosition && pose.opacity > 0.2 && pose.speed > 12;
    const kickDir = pose.vx !== 0 ? pose.vx > 0 ? -1 : 1 : -pose.facing;
    const legHitRadiusSq = 1600 * this.scale * this.scale;
    for (let i = this.active.length - 1; i >= 0; i--) {
      const p = this.active[i];
      if (!p) continue;
      if (p.kickCooldown > 0) {
        p.kickCooldown = Math.max(0, p.kickCooldown - dt);
      }
      p.twinklePhase += p.twinkleSpeed * dt;
      p.rotation += p.angularVel * dt;
      if (canLegInteract && p.kickCooldown <= 0) {
        const dx = p.x - pose.x;
        const dy = p.y - pose.y;
        if (dx * dx + dy * dy < legHitRadiusSq) {
          const [lx, ly] = pose.worldToLocal(p.x, p.y);
          if (lx >= -20 * this.scale && lx <= 18 * this.scale && ly >= 4 * this.scale && ly <= 27 * this.scale) {
            const strength = clamp$1(pose.speed / 260, 0.45, 2);
            p.vx = p.vx * 0.3 + kickDir * (80 + Math.random() * 120) * strength + (Math.random() - 0.5) * 45;
            p.vy = Math.min(p.vy, 0) * 0.35 - (65 + Math.random() * 105) * strength;
            p.angularVel = kickDir * (8 + Math.random() * 14);
            p.kickCooldown = 0.18;
            p.bounces = Math.min(p.bounces, 1);
            p.slideTime = 0;
          }
        }
      }
      const dragX = Math.exp(-p.drag * dt);
      const dragY = Math.exp(-p.drag * airDragYScale * dt);
      p.vx *= dragX;
      p.vy = (p.vy + GRAVITY * dt) * dragY;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const pad = p.size + 1;
      if (p.x < pad) {
        p.x = pad;
        p.vx = Math.abs(p.vx) * 0.45;
      } else if (p.x > this.vw - pad) {
        p.x = this.vw - pad;
        p.vx = -Math.abs(p.vx) * 0.45;
      }
      const groundY = this.vh - sampleHeight(this.pile.heights, p.x) - p.size * 0.65;
      if (p.y >= groundY) {
        p.y = groundY;
        const hLeft = sampleHeight(this.pile.heights, p.x - 4);
        const hRight = sampleHeight(this.pile.heights, p.x + 4);
        const dhdx = (hRight - hLeft) / 8;
        if (p.vy > 38 && p.bounces < MAX_BOUNCES) {
          p.vy = -p.vy * p.restitution;
          p.vx = p.vx * 0.65 - dhdx * 95 + (Math.random() - 0.5) * 28;
          p.angularVel = p.vx * 0.08;
          p.bounces += 1;
        } else {
          p.vy = 0;
          p.slideTime += dt;
          p.vx = (p.vx - dhdx * 320 * dt) * Math.exp(-7.5 * dt);
          p.angularVel = p.vx * 0.06;
          const steep = Math.abs(dhdx) > MAX_SLOPE;
          const moving = Math.abs(p.vx) > 14;
          if (!steep && !moving || p.slideTime >= MAX_SLIDE_TIME) {
            this.bakeParticle(p);
            const last = this.active.pop();
            if (last && i < this.active.length) {
              this.active[i] = last;
            }
          }
        }
      }
    }
  }
  drawActive(ctx) {
    for (const p of this.active) {
      const twinkle = 0.5 + 0.5 * Math.sin(p.twinklePhase);
      const alpha = 0.52 + 0.48 * twinkle;
      const pScale = 0.82 + 0.34 * twinkle;
      const glint = twinkle > 0.84 ? (twinkle - 0.84) / 0.16 : 0;
      drawParticle(
        ctx,
        p.x,
        p.y,
        p.size * pScale,
        p.rotation,
        p.color,
        p.shape,
        alpha,
        glint
      );
    }
  }
  resize(width, height, dpr) {
    const deltaH = height - this.vh;
    this.vw = width;
    this.vh = height;
    resizePile(this.pile, width, height, dpr);
    this.settledCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const p of this.active) {
      p.x = clamp$1(p.x, p.size + 1, width - p.size - 1);
      p.y = Math.min(p.y + deltaH, height - p.size);
    }
  }
  clear() {
    clearPileState(this.pile);
    this.active.length = 0;
  }
  destroy() {
    this.active.length = 0;
    this.settledCanvas.remove();
    this.pile.inUse = false;
    if (!this.usesSharedPile && !this.persistPile) {
      clearPileState(this.pile);
    }
  }
}
function clearSharedPile() {
  if (sharedPersistedPile) {
    clearPileState(sharedPersistedPile);
  }
}
function resetPersistedPile() {
  if (sharedPersistedPile) {
    clearPileState(sharedPersistedPile);
    sharedPersistedPile = null;
  }
}
const STRIPES = [
  "#ff76aa",
  "#ffae58",
  "#ffe367",
  "#6fe2be",
  "#65ccff",
  "#ac8cff"
];
const LIFETIME = 0.38;
class Rainbow {
  points = [];
  get visible() {
    return this.points.length > 0;
  }
  update(dt, x, y, running, facing) {
    for (const point of this.points) point.age += dt;
    while (this.points[0] && this.points[0].age >= LIFETIME)
      this.points.shift();
    if (!running) return;
    const prev = this.points.at(-1);
    let nx = 0;
    let ny = 1;
    if (prev) {
      const dx = x - prev.x;
      const dy = y - prev.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 1) return;
      nx = -dy * facing / distance;
      ny = dx * facing / distance;
      if (this.points.length === 1) {
        prev.nx = nx;
        prev.ny = ny;
      }
    }
    this.points.push({ x, y, nx, ny, age: 0 });
  }
  draw(ctx, scale) {
    const last = this.points.at(-1);
    if (!last || this.points.length < 2) return;
    const edge = (point, index) => {
      const offset = (index - STRIPES.length / 2) * 3 * scale * (1 - point.age / LIFETIME);
      ctx.lineTo(point.x + point.nx * offset, point.y + point.ny * offset);
    };
    ctx.save();
    ctx.globalAlpha = 0.9 * (1 - last.age / LIFETIME);
    STRIPES.forEach((color, i) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      for (const point of this.points) edge(point, i);
      for (let j = this.points.length - 1; j >= 0; j--)
        edge(this.points[j], i + 1);
      ctx.fill();
    });
    ctx.restore();
  }
}
const DEFAULT_MEDIA_QUERY = "(prefers-reduced-motion: no-preference)";
const BASE_COMPANION_W = 58;
const BASE_COMPANION_H = 48;
const VIEWPORT_MARGIN = 6;
const BOTTOM_MARGIN = 2;
const SPRING_OMEGA = 12.5;
const MAX_SPEED = 1350;
const FLIP_VX_THRESHOLD = 22;
const MAX_PITCH_RAD = 0.56;
const RUN_START_SPEED = 16;
const RUN_STOP_SPEED = 7;
const FADE_IN_RATE = 7.5;
const FADE_OUT_RATE = 2.2;
function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}
function mountOverlaySession(config, setRunning) {
  const parent = config.container ?? document.body ?? document.documentElement;
  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.setAttribute("data-uwucorn-trail", "");
  host.style.position = "fixed";
  host.style.inset = "0";
  host.style.pointerEvents = "none";
  host.style.overflow = "hidden";
  host.style.zIndex = String(config.zIndex);
  const companionW = BASE_COMPANION_W * config.scale;
  const companionH = BASE_COMPANION_H * config.scale;
  const halfW = companionW / 2;
  const halfH = companionH / 2;
  const root = typeof host.attachShadow === "function" ? host.attachShadow({ mode: "open" }) : host;
  const style = document.createElement("style");
  style.textContent = TRAIL_OVERLAY_STYLES;
  root.appendChild(style);
  const layer = document.createElement("div");
  layer.className = "trail";
  layer.setAttribute("aria-hidden", "true");
  const companion = document.createElement("div");
  companion.className = "companion";
  companion.style.setProperty("--uwucorn-width", `${companionW}px`);
  companion.style.setProperty("--uwucorn-height", `${companionH}px`);
  companion.innerHTML = GALLOPING_UNICORN_SVG;
  const unicornSvg = companion.querySelector("svg");
  let gait = config.gait === "auto" ? "walk" : config.gait;
  let strideDuration = config.strideDuration ?? GAITS[gait].duration;
  let stridePhase = 0;
  const applyGait = (next) => {
    gait = next;
    strideDuration = config.strideDuration ?? GAITS[gait].duration;
    unicornSvg?.setAttribute("data-gait", gait);
    unicornSvg?.style.setProperty("--gallop-duration", `${strideDuration}s`);
  };
  applyGait(gait);
  layer.appendChild(companion);
  root.appendChild(layer);
  parent.appendChild(host);
  const measureViewport = () => ({
    w: Math.max(1, Math.round(host.clientWidth || window.innerWidth)),
    h: Math.max(1, Math.round(host.clientHeight || window.innerHeight)),
    dpr: Math.min(window.devicePixelRatio || 1, 2)
  });
  let { w: vw, h: vh, dpr } = measureViewport();
  const palette = config.palette.length > 0 ? config.palette : DEFAULT_PALETTE;
  const scale = config.scale;
  const glitter = config.glitter ? new GlitterField({
    width: vw,
    height: vh,
    dpr,
    scale,
    palette,
    persistPile: config.persistPile,
    maxActiveParticles: config.maxActiveParticles,
    maxSettledFlakes: config.maxSettledFlakes,
    maxPileHeight: config.maxPileHeight
  }) : null;
  if (glitter) {
    layer.insertBefore(glitter.settledCanvas, companion);
  }
  let activeCanvas = null;
  let activeCtx = null;
  if (config.glitter || config.rainbow) {
    activeCanvas = document.createElement("canvas");
    configureOverlayCanvas(activeCanvas);
    activeCanvas.width = Math.max(1, Math.round(vw * dpr));
    activeCanvas.height = Math.max(1, Math.round(vh * dpr));
    layer.insertBefore(activeCanvas, companion);
    activeCtx = activeCanvas.getContext("2d");
  }
  const rainbow = config.rainbow ? new Rainbow() : null;
  let hasPosition = false;
  let x = 0;
  let y = 0;
  let vx = 0;
  let vy = 0;
  let speed = 0;
  let targetX = 0;
  let targetY = 0;
  let facing = 1;
  let pitch = 0;
  let opacity = 0;
  let running = false;
  let idleElapsed = config.idleFadeDelay;
  let rafId = 0;
  let lastTime = 0;
  let destroyed = false;
  const localToWorld = (localX, localY) => {
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);
    const rx = localX * cosP - localY * sinP;
    const ry = localX * sinP + localY * cosP;
    return [x + facing * rx, y + ry];
  };
  const worldToLocal = (wx, wy) => {
    const dx = (wx - x) * facing;
    const dy = wy - y;
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);
    return [dx * cosP + dy * sinP, -dx * sinP + dy * cosP];
  };
  const pose = {
    get x() {
      return x;
    },
    get y() {
      return y;
    },
    get vx() {
      return vx;
    },
    get vy() {
      return vy;
    },
    get speed() {
      return speed;
    },
    get facing() {
      return facing;
    },
    get pitch() {
      return pitch;
    },
    get opacity() {
      return opacity;
    },
    get hasPosition() {
      return hasPosition;
    },
    get running() {
      return running;
    },
    localToWorld,
    worldToLocal
  };
  const updateRunning = (next) => {
    if (running !== next) {
      running = next;
      if (next) stridePhase = 0;
      unicornSvg?.classList.toggle("running", next);
      setRunning(next);
    }
  };
  const renderCompanion = () => {
    const tx = (x - halfW).toFixed(2);
    const ty = (y - halfH).toFixed(2);
    const deg = (pitch * 180 / Math.PI).toFixed(2);
    companion.style.transform = `translate3d(${tx}px, ${ty}px, 0) scaleX(${facing}) rotate(${deg}deg)`;
    companion.style.opacity = opacity.toFixed(3);
  };
  const renderActiveLayer = () => {
    if (!activeCtx || !activeCanvas) return;
    activeCtx.setTransform(1, 0, 0, 1, 0, 0);
    activeCtx.clearRect(0, 0, activeCanvas.width, activeCanvas.height);
    if (!rainbow?.visible && !glitter?.hasActive) return;
    activeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rainbow?.draw(activeCtx, scale);
    glitter?.drawActive(activeCtx);
  };
  const step = (now) => {
    rafId = 0;
    if (destroyed) return;
    const dt = lastTime === 0 ? 1 / 60 : clamp((now - lastTime) / 1e3, 1e-3, 0.05);
    lastTime = now;
    speed = 0;
    if (hasPosition) {
      const dx = targetX - x;
      const dy = targetY - y;
      const ax = SPRING_OMEGA * SPRING_OMEGA * dx - 2 * SPRING_OMEGA * vx;
      const ay = SPRING_OMEGA * SPRING_OMEGA * dy - 2 * SPRING_OMEGA * vy;
      vx += ax * dt;
      vy += ay * dt;
      speed = Math.hypot(vx, vy);
      if (speed > MAX_SPEED) {
        const ratio = MAX_SPEED / speed;
        vx *= ratio;
        vy *= ratio;
        speed = MAX_SPEED;
      }
      x = clamp(
        x + vx * dt,
        halfW + VIEWPORT_MARGIN,
        vw - halfW - VIEWPORT_MARGIN
      );
      y = clamp(
        y + vy * dt,
        halfH + VIEWPORT_MARGIN,
        vh - halfH - BOTTOM_MARGIN
      );
      const dist = Math.hypot(targetX - x, targetY - y);
      if (vx > FLIP_VX_THRESHOLD) facing = 1;
      else if (vx < -FLIP_VX_THRESHOLD) facing = -1;
      const pitchWeight = clamp((speed - 16) / 70, 0, 1);
      const rawPitch = Math.atan2(vy, Math.max(Math.abs(vx), 90));
      const targetPitch = clamp(rawPitch, -MAX_PITCH_RAD, MAX_PITCH_RAD) * pitchWeight;
      pitch += (targetPitch - pitch) * (1 - Math.exp(-13 * dt));
      if (config.gait === "auto") {
        const next = gaitForDistance(dist, gait);
        if (next !== gait) {
          applyGait(next);
          if (running) {
            for (const animation of unicornSvg?.getAnimations?.({
              subtree: true
            }) ?? []) {
              animation.currentTime = stridePhase * strideDuration * 1e3;
            }
          }
        }
      }
      if (!running && (speed > RUN_START_SPEED || dist > 8)) {
        updateRunning(true);
      } else if (running && speed < RUN_STOP_SPEED && dist < 3) {
        updateRunning(false);
        vx = 0;
        vy = 0;
      }
      if (running) {
        stridePhase = (stridePhase + dt / strideDuration) % 1;
        idleElapsed = 0;
        opacity = Math.min(1, opacity + FADE_IN_RATE * dt);
      } else {
        idleElapsed += dt;
        if (idleElapsed >= config.idleFadeDelay) {
          opacity = Math.max(0, opacity - FADE_OUT_RATE * dt);
        } else {
          opacity = Math.min(1, opacity + FADE_IN_RATE * dt);
        }
      }
      if (rainbow) {
        const [tailX, tailY] = localToWorld(-19 * scale, 4 * scale);
        rainbow.update(dt, tailX, tailY, running, facing);
      }
      const beats = GAITS[gait].beats;
      glitter?.emit(pose, beats, stridePhase, dt);
      glitter?.kickSettled(pose, beats, stridePhase);
      renderCompanion();
    }
    glitter?.step(dt, pose);
    renderActiveLayer();
    const shouldContinue = rainbow?.visible || glitter?.hasActive || running || opacity > 0 && Number.isFinite(config.idleFadeDelay) || hasPosition && Number.isFinite(config.idleFadeDelay) && idleElapsed < config.idleFadeDelay;
    if (shouldContinue) {
      rafId = window.requestAnimationFrame(step);
    } else {
      lastTime = 0;
    }
  };
  const ensureLoop = () => {
    if (destroyed || rafId !== 0) return;
    lastTime = 0;
    rafId = window.requestAnimationFrame(step);
  };
  const handlePointer = (event, isTapStart) => {
    const isTouch = event.pointerType === "touch";
    if (isTouch && !config.touch) return;
    if (event.isPrimary === false) return;
    const offsetY = isTouch ? -config.followOffsetY : config.followOffsetY;
    targetX = clamp(
      event.clientX,
      halfW + VIEWPORT_MARGIN,
      vw - halfW - VIEWPORT_MARGIN
    );
    targetY = clamp(
      event.clientY + offsetY,
      halfH + VIEWPORT_MARGIN,
      vh - halfH - BOTTOM_MARGIN
    );
    if (!hasPosition) {
      if (isTouch && isTapStart) {
        const entryOffset = targetX > vw / 2 ? -96 * scale : 96 * scale;
        x = clamp(
          targetX + entryOffset,
          halfW + VIEWPORT_MARGIN,
          vw - halfW - VIEWPORT_MARGIN
        );
        facing = targetX >= x ? 1 : -1;
      } else {
        x = targetX;
      }
      y = targetY;
      vx = 0;
      vy = 0;
      hasPosition = true;
    } else if (opacity <= 1e-3) {
      const dx = targetX - x;
      const dy = targetY - y;
      const dist = Math.hypot(dx, dy);
      if (dist > 180) {
        const snapScale = 64 / dist;
        x = targetX - dx * snapScale;
        y = targetY - dy * snapScale;
        vx = 0;
        vy = 0;
      }
    }
    idleElapsed = 0;
    ensureLoop();
  };
  const onPointerMove = (event) => {
    handlePointer(event, false);
  };
  const onPointerDown = (event) => {
    if (event.pointerType === "mouse") return;
    handlePointer(event, true);
  };
  const onResize = () => {
    const next = measureViewport();
    if (next.w === vw && next.h === vh && next.dpr === dpr) return;
    vw = next.w;
    vh = next.h;
    dpr = next.dpr;
    glitter?.resize(vw, vh, dpr);
    if (activeCanvas) {
      activeCanvas.width = Math.max(1, Math.round(vw * dpr));
      activeCanvas.height = Math.max(1, Math.round(vh * dpr));
    }
    if (hasPosition) {
      targetX = clamp(
        targetX,
        halfW + VIEWPORT_MARGIN,
        vw - halfW - VIEWPORT_MARGIN
      );
      targetY = clamp(
        targetY,
        halfH + VIEWPORT_MARGIN,
        vh - halfH - BOTTOM_MARGIN
      );
      x = clamp(x, halfW + VIEWPORT_MARGIN, vw - halfW - VIEWPORT_MARGIN);
      y = clamp(y, halfH + VIEWPORT_MARGIN, vh - halfH - BOTTOM_MARGIN);
      renderCompanion();
    }
    renderActiveLayer();
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });
  return {
    clearPile() {
      glitter?.clear();
      renderActiveLayer();
    },
    unmount() {
      if (destroyed) return;
      destroyed = true;
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
      activeCanvas?.remove();
      glitter?.destroy();
      updateRunning(false);
      host.remove();
    }
  };
}
function resolveStorage(storageOption) {
  if (storageOption !== void 0) return storageOption;
  try {
    return typeof window !== "undefined" ? window.sessionStorage : null;
  } catch {
    return null;
  }
}
function mountUnicornTrail(options = {}) {
  const isBrowser = typeof window !== "undefined" && typeof document !== "undefined";
  const storageKey = options.storageKey ?? false;
  const storage = isBrowser && storageKey ? resolveStorage(options.storage) : null;
  let enabled = options.enabled ?? true;
  if (storageKey && storage) {
    try {
      const saved = storage.getItem(storageKey);
      if (saved === "off") enabled = false;
      else if (saved === "on") enabled = true;
    } catch {
    }
  }
  const config = {
    gait: resolveGait(options.gait),
    rainbow: options.rainbow ?? false,
    container: options.container,
    zIndex: options.zIndex ?? 30,
    scale: Math.max(0.25, options.scale ?? 1),
    palette: options.palette ?? DEFAULT_PALETTE,
    glitter: options.glitter ?? true,
    persistPile: options.persistPile ?? true,
    maxActiveParticles: Math.max(1, options.maxActiveParticles ?? 420),
    maxSettledFlakes: Math.max(1, options.maxSettledFlakes ?? 16e3),
    maxPileHeight: options.maxPileHeight === void 0 ? void 0 : Math.max(0, options.maxPileHeight),
    strideDuration: options.gallopDuration === void 0 ? void 0 : Math.max(0.15, options.gallopDuration),
    followOffsetY: options.followOffsetY ?? 34,
    idleFadeDelay: Math.max(0, options.idleFadeDelay ?? 1),
    touch: options.touch ?? true
  };
  const respectReducedMotion = options.respectReducedMotion ?? true;
  const mediaQuery = options.mediaQuery === void 0 ? DEFAULT_MEDIA_QUERY : options.mediaQuery;
  const mediaLists = [];
  if (isBrowser && typeof window.matchMedia === "function") {
    if (mediaQuery !== false) {
      mediaLists.push(window.matchMedia(mediaQuery));
    }
    if (respectReducedMotion && (mediaQuery === false || !mediaQuery.includes("prefers-reduced-motion"))) {
      mediaLists.push(
        window.matchMedia("(prefers-reduced-motion: no-preference)")
      );
    }
  }
  let available = isBrowser && mediaLists.every((mql) => mql.matches);
  let running = false;
  let destroyed = false;
  let session = null;
  const listeners = /* @__PURE__ */ new Set();
  const getState = () => ({
    enabled,
    available,
    running
  });
  const notify = () => {
    const state = getState();
    for (const listener of listeners) {
      listener(state);
    }
  };
  const setRunning = (next) => {
    if (running !== next) {
      running = next;
      options.onRunningChange?.(next);
      notify();
    }
  };
  const syncMount = () => {
    if (destroyed || !isBrowser) return;
    if (available && enabled) {
      if (!session) {
        session = mountOverlaySession(config, setRunning);
      }
    } else if (session) {
      session.unmount();
      session = null;
      setRunning(false);
    }
  };
  const setEnabled = (next) => {
    if (destroyed || enabled === next) return;
    enabled = next;
    if (storageKey && storage) {
      try {
        storage.setItem(storageKey, enabled ? "on" : "off");
      } catch {
      }
    }
    syncMount();
    options.onEnabledChange?.(enabled);
    notify();
  };
  const onMediaChange = () => {
    if (destroyed) return;
    const nextAvailable = mediaLists.every((mql) => mql.matches);
    if (nextAvailable !== available) {
      available = nextAvailable;
      syncMount();
      options.onAvailableChange?.(available);
      notify();
    }
  };
  for (const mql of mediaLists) {
    mql.addEventListener("change", onMediaChange);
  }
  syncMount();
  return {
    enable() {
      setEnabled(true);
    },
    disable() {
      setEnabled(false);
    },
    toggle() {
      setEnabled(!enabled);
      return enabled;
    },
    clearPile() {
      if (session) {
        session.clearPile();
      } else if (config.persistPile) {
        clearSharedPile();
      }
    },
    isEnabled: () => enabled,
    isAvailable: () => available,
    isRunning: () => running,
    getState,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      for (const mql of mediaLists) {
        mql.removeEventListener("change", onMediaChange);
      }
      if (session) {
        session.unmount();
        session = null;
      }
      if (running) {
        running = false;
        options.onRunningChange?.(false);
      }
      listeners.clear();
    }
  };
}
export {
  DEFAULT_MEDIA_QUERY as D,
  GALLOPING_UNICORN_SVG as G,
  TRAIL_OVERLAY_STYLES as T,
  resetPersistedPile as a,
  resolveGait as b,
  createUnicornIcon as c,
  TOGGLE_BUTTON_STYLES as d,
  mountUnicornTrail as m,
  renderUnicornIconMarkup as r
};
