// Sample media for the "Reels & creatives" section and the hero reel.
// Run: node scripts/make-showcase-samples.mjs
//
// Everything here is a clearly labelled SAMPLE, used only by unpublished
// entries in src/content/showcase.json (so it never shows on the live site).
// Replace with real Reels (MP4 + poster) and creatives, then set
// "published": true on each entry.
//
// Videos are VP8 WebM, encoded with the ffmpeg that Playwright downloads
// (no system ffmpeg needed). For real work, export MP4 (H.264) from your
// editor and keep each file under 3 MB.
import sharp from "sharp";
import { spawn } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { homedir } from "node:os";

const root = new URL("../", import.meta.url).pathname;
const out = (p) => `${root}public/showcase/samples/${p}`;
const font = "Helvetica, Arial, sans-serif";

function findFfmpeg() {
  if (process.env.FFMPEG) return process.env.FFMPEG;
  const base = `${homedir()}/Library/Caches/ms-playwright`;
  if (!existsSync(base)) return null;
  const dir = readdirSync(base).find((d) => d.startsWith("ffmpeg"));
  if (!dir) return null;
  const bin = readdirSync(`${base}/${dir}`).find((f) => f.startsWith("ffmpeg"));
  return bin ? `${base}/${dir}/${bin}` : null;
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const text = (x, y, size, fill, str, weight = 700, anchor = "start") =>
  `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(str)}</text>`;
const badge = (w, label = "SAMPLE") => `
  <g transform="translate(${w - 176} 28)">
    <rect width="148" height="40" rx="20" fill="#0e0e10"/>
    ${text(74, 27, 16, "#fff", label, 700, "middle").replace("<text", '<text letter-spacing="3"')}
  </g>`;

/* ----------------------------------------------------------------- reels */

const RW = 540;
const RH = 960;
const REELS = [
  { name: "reel-cafe", bg: "#c8733f", ink: "#fff", lines: ["3 drinks under", "₹199 in Baner"], tag: "Café · Reel" },
  { name: "reel-clinic", bg: "#1f6f7e", ink: "#fff", lines: ["5 signs you", "need a check-up"], tag: "Clinic · Reel" },
  { name: "reel-fashion", bg: "#2c2a28", ink: "#f4d6c2", lines: ["New festive", "drop is live"], tag: "Fashion · Reel" },
  { name: "reel-property", bg: "#3c4a3f", ink: "#fff", lines: ["2 BHK walk-", "through, Wakad"], tag: "Real estate · Reel" },
  { name: "reel-gym", bg: "#1f35d6", ink: "#fff", lines: ["90-day", "transformation"], tag: "Fitness · Reel" },
  { name: "reel-product", bg: "#a64d32", ink: "#fff", lines: ["Unboxing our", "best seller"], tag: "D2C brand · Reel" },
];

// t runs 0 → 1 over the clip.
const reelSvg = (r, t) => {
  const pulse = 1 + 0.06 * Math.sin(t * Math.PI * 2);
  const cx = RW / 2 + Math.sin(t * Math.PI * 2) * 60;
  const word = Math.floor(t * 4) % 2; // caption highlight swaps line
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${RW}" height="${RH}" viewBox="0 0 ${RW} ${RH}">
    <rect width="${RW}" height="${RH}" fill="${r.bg}"/>
    <circle cx="${cx}" cy="400" r="${170 * pulse}" fill="#fff" fill-opacity="0.14"/>
    <circle cx="${RW - cx + RW / 2 - RW / 2}" cy="430" r="${90 / pulse}" fill="#fff" fill-opacity="0.12"/>
    ${text(40, 120, 22, r.ink, r.tag, 600)}
    <g transform="translate(0 ${640 - 10 * Math.sin(t * Math.PI * 2)})">
      <rect x="32" y="-60" width="${RW - 64}" height="74" rx="10" fill="${word === 0 ? "#fff" : "transparent"}"/>
      ${text(RW / 2, 0, 48, word === 0 ? "#0e0e10" : r.ink, r.lines[0], 800, "middle")}
      <rect x="32" y="26" width="${RW - 64}" height="74" rx="10" fill="${word === 1 ? "#fff" : "transparent"}"/>
      ${text(RW / 2, 86, 48, word === 1 ? "#0e0e10" : r.ink, r.lines[1], 800, "middle")}
    </g>
    <rect x="40" y="${RH - 60}" width="${RW - 80}" height="6" rx="3" fill="#fff" fill-opacity="0.3"/>
    <rect x="40" y="${RH - 60}" width="${(RW - 80) * t}" height="6" rx="3" fill="#fff"/>
    ${badge(RW)}
  </svg>`;
};

/* ------------------------------------------------------------- creatives */

const CW = 1080;
const CH = 1350;
const CREATIVES = [
  { name: "creative-diwali", bg: "#a64d32", ink: "#fff", head: ["Diwali offer", "Flat 20% off"], sub: "Sample sweet shop · Post", cta: "Order on WhatsApp" },
  { name: "creative-clinic", bg: "#e8ebff", ink: "#0e0e10", head: ["Free dental", "check-up"], sub: "Sample clinic · Lead ad", cta: "Book now" },
  { name: "creative-realestate", bg: "#3c4a3f", ink: "#fff", head: ["2 & 3 BHK", "from ₹00 L"], sub: "Sample builder · Meta ad", cta: "Get price list" },
  { name: "creative-coaching", bg: "#1f35d6", ink: "#fff", head: ["Admissions", "open for 2027"], sub: "Sample institute · Post", cta: "Call today" },
  { name: "creative-cafe", bg: "#f2e6d3", ink: "#1f2a24", head: ["Weekend", "brunch menu"], sub: "Sample café · Carousel", cta: "See the menu" },
  { name: "creative-gym", bg: "#0e0e10", ink: "#fff", head: ["First month", "₹999 only"], sub: "Sample gym · Story ad", cta: "Claim offer" },
];

const creativeSvg = (c) => `<svg xmlns="http://www.w3.org/2000/svg" width="${CW}" height="${CH}" viewBox="0 0 ${CW} ${CH}">
  <rect width="${CW}" height="${CH}" fill="${c.bg}"/>
  <circle cx="${CW - 140}" cy="${CH - 420}" r="300" fill="${c.ink}" fill-opacity="0.08"/>
  <rect x="80" y="80" width="90" height="90" rx="45" fill="${c.ink}" fill-opacity="0.9"/>
  ${text(80, 520, 120, c.ink, c.head[0], 800)}
  ${text(80, 660, 120, c.ink, c.head[1], 800)}
  ${text(80, 760, 40, c.ink, c.sub, 500)}
  <rect x="80" y="${CH - 260}" width="${c.cta.length * 26 + 120}" height="110" rx="14" fill="${c.ink}"/>
  ${text(140, CH - 190, 42, c.bg, c.cta, 700)}
  ${badge(CW).replace(/translate\(\d+ 28\)/, `translate(${CW - 220} 60) scale(1.3)`)}
</svg>`;

/* ------------------------------------------------------------- hero reel */

const HW = 800;
const HH = 1000;
const heroSvg = (t) => {
  const tiles = [
    ["#c8733f", "Reels"],
    ["#1f35d6", "Ads"],
    ["#3c4a3f", "Websites"],
    ["#a64d32", "Branding"],
  ];
  const shift = (i) => Math.sin((t + i / 4) * Math.PI * 2) * 24;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${HW}" height="${HH}" viewBox="0 0 ${HW} ${HH}">
    <rect width="${HW}" height="${HH}" fill="#0e0e10"/>
    ${tiles
      .map(([bg, label], i) => {
        const x = (i % 2) * 400 + 20;
        const y = Math.floor(i / 2) * 480 + 40 + shift(i);
        return `<g transform="translate(${x} ${y})"><rect width="360" height="440" rx="18" fill="${bg}"/>
          <circle cx="${180 + shift(i + 1) * 2}" cy="180" r="90" fill="#fff" fill-opacity="0.16"/>
          ${text(32, 400, 48, "#fff", label, 800)}</g>`;
      })
      .join("")}
    ${badge(HW, "SAMPLE REEL").replace('width="148"', 'width="190"').replace(/translate\(\d+ 28\)/, `translate(${HW - 218} 60)`).replace('x="74"', 'x="95"')}
  </svg>`;
};

/* --------------------------------------------------------------- encode */

async function encode(name, w, h, fps, seconds, svgAt, ffmpeg) {
  const frames = fps * seconds;
  const proc = spawn(ffmpeg, [
    "-y", "-loglevel", "error",
    "-f", "image2pipe", "-framerate", String(fps), "-c:v", "mjpeg", "-i", "pipe:0",
    "-c:v", "libvpx", "-b:v", "450k", "-auto-alt-ref", "0", "-pix_fmt", "yuv420p", "-an",
    out(`${name}.webm`),
  ]);
  let err = "";
  proc.stderr.on("data", (d) => (err += d));
  const done = new Promise((res, rej) => proc.on("close", (code) => (code === 0 ? res() : rej(new Error(err || `ffmpeg exited ${code}`)))));
  for (let f = 0; f < frames; f++) {
    const jpg = await sharp(Buffer.from(svgAt(f / frames))).resize(w, h).jpeg({ quality: 88 }).toBuffer();
    if (!proc.stdin.write(jpg)) await new Promise((r) => proc.stdin.once("drain", r));
  }
  proc.stdin.end();
  await done;
}

await mkdir(out(""), { recursive: true });
const ffmpeg = findFfmpeg();
if (!ffmpeg) console.warn("No ffmpeg found (set FFMPEG=/path/to/ffmpeg): writing posters only.");

for (const r of REELS) {
  await sharp(Buffer.from(reelSvg(r, 0.12))).jpeg({ quality: 82, mozjpeg: true }).toFile(out(`${r.name}.jpg`));
  if (ffmpeg) await encode(r.name, RW, RH, 20, 4, (t) => reelSvg(r, t), ffmpeg);
  console.log("wrote", r.name);
}
for (const c of CREATIVES) {
  await sharp(Buffer.from(creativeSvg(c))).resize(864, 1080).jpeg({ quality: 82, mozjpeg: true }).toFile(out(`${c.name}.jpg`));
  console.log("wrote", c.name);
}
await sharp(Buffer.from(heroSvg(0))).jpeg({ quality: 80, mozjpeg: true }).toFile(out("hero-reel.jpg"));
if (ffmpeg) await encode("hero-reel", HW, HH, 24, 5, heroSvg, ffmpeg);
console.log("wrote hero-reel");
