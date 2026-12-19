import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));

const fredokaB64 = readFileSync(
  resolve(root, "static/fonts/fredoka-latin-wght-normal.woff2"),
).toString("base64");
const dmSansB64 = readFileSync(
  resolve(root, "static/fonts/dm-sans-latin-wght-normal.woff2"),
).toString("base64");

const iconsHtml = readFileSync(
  resolve(root, "layouts/partials/icons.html"),
  "utf8",
);
const unicornSvgB64 = readFileSync(
  resolve(root, "static/unicorn.svg"),
).toString("base64");

const variants = [
  {
    file: "static/og.png",
    tagline: "A unicorn follows your cursor,<br/>leaving a trail of glitter.",
    meta: ["Zero dependencies", "Any framework", "MIT"],
  },
  {
    file: "static/og-fr.png",
    tagline: "Une licorne suit ton curseur<br/>et sème des paillettes.",
    meta: ["Zéro dépendance", "Tous les frameworks", "MIT"],
  },
];

function renderHtml(variant) {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: Fredoka;
    src: url("data:font/woff2;base64,${fredokaB64}") format("woff2");
    font-weight: 300 700;
  }
  @font-face {
    font-family: DM;
    src: url("data:font/woff2;base64,${dmSansB64}") format("woff2");
    font-weight: 100 1000;
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    width: 1200px;
    height: 630px;
    overflow: hidden;
    font-family: DM, sans-serif;
    color: #241e2c;
    background:
      radial-gradient(#d5caf4 1.5px, transparent 1.7px) center / 26px 26px,
      linear-gradient(135deg, #f3efff 0%, #eee8ff 58%, #f8e8f6 100%);
  }
  .card {
    position: relative;
    width: 1200px;
    height: 630px;
    display: grid;
    grid-template-columns: 585px 1fr;
    align-items: center;
    padding: 46px 36px 56px 74px;
    border-bottom: 10px solid #241e2c;
  }
  .left {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    position: relative;
    z-index: 2;
  }
  .domain {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 24px;
    padding: 7px 16px;
    border: 2.5px solid #241e2c;
    border-radius: 999px;
    background: #fff2b6;
    box-shadow: 3px 3px #241e2c;
    font-size: 18px;
    font-weight: 800;
    letter-spacing: -0.01em;
  }
  .domain .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #ed579d;
    border: 2px solid #241e2c;
  }
  .wordmark-wrap {
    width: 505px;
    margin-left: -8px;
  }
  .wordmark-wrap svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
    font: 700 121px Fredoka, sans-serif;
    letter-spacing: 0;
    fill: #7945ce;
    filter: drop-shadow(4px 7px 0 #38295560);
  }
  #wordmark text:nth-child(even) {
    fill: #ed579d;
  }
  #wordmark .code {
    font: 900 31px DM, sans-serif;
    fill: #7041b8;
  }
  p.tagline {
    margin: 22px 0 32px;
    font-size: 31px;
    font-weight: 600;
    line-height: 1.32;
    letter-spacing: -0.025em;
    color: #241e2c;
  }
  .install {
    display: inline-flex;
    align-items: center;
    padding: 15px 24px;
    border: 2.5px solid #241e2c;
    border-radius: 15px;
    background: #ffffff;
    box-shadow: 4px 5px #241e2c;
    font: 700 22px ui-monospace, SFMono-Regular, Menlo, monospace;
    color: #241e2c;
  }
  .install .prompt {
    color: #8658ba;
    margin-right: 10px;
  }
  .meta {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-top: 26px;
    font-size: 18px;
    font-weight: 700;
    color: #514960;
  }
  .meta b {
    color: #9561d3;
  }
  .art {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: -34px;
    z-index: 1;
  }
  .art img {
    width: 585px;
    height: auto;
    display: block;
    filter: drop-shadow(0 12px 24px rgba(56, 41, 85, 0.14));
  }
  .glitter-bar {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 10px;
    background: linear-gradient(
      90deg,
      #ff4fd8 0%,
      #ff9f43 22%,
      #ffd43b 42%,
      #63e6be 62%,
      #38d9f5 80%,
      #b197fc 100%
    );
  }
</style>
</head>
<body>
  ${iconsHtml}
  <div class="card">
    <div class="left">
      <div class="domain"><span class="dot"></span>uwucorn.dev</div>
      <div class="wordmark-wrap">
        <svg viewBox="0 0 510 148">
          <use href="#sticker" />
        </svg>
      </div>
      <p class="tagline">${variant.tagline}</p>
      <div class="install"><span class="prompt">$</span>npm install uwucorn</div>
      <div class="meta">${variant.meta.join(" <b>✦</b> ")}</div>
    </div>
    <div class="art">
      <img src="data:image/svg+xml;base64,${unicornSvgB64}" alt="" />
    </div>
    <div class="glitter-bar"></div>
  </div>
</body>
</html>`;
}

const tmp = mkdtempSync(join(tmpdir(), "uwucorn-og-"));
try {
  for (const variant of variants) {
    const htmlPath = join(tmp, "card.html");
    const outPath = resolve(root, variant.file);
    writeFileSync(htmlPath, renderHtml(variant), "utf8");
    execFileSync(
      "google-chrome",
      [
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--hide-scrollbars",
        "--window-size=1200,630",
        "--virtual-time-budget=2000",
        `--screenshot=${outPath}`,
        `file://${htmlPath}`,
      ],
      { stdio: "inherit" },
    );
    console.log(`Generated ${variant.file}`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
