// Builds the site's generated images. Run: node scripts/make-visuals.mjs
//
// 1. Founder portraits: full colour, the same crop and the same plain
//    backdrop. Output: public/images/founders/*.jpg
// 2. Sample case-study visuals: clearly labelled "SAMPLE" mockups used only by
//    the placeholder entries in src/content/case-studies.json. Replace them
//    with real screenshots and photos of your work.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const root = new URL("../", import.meta.url).pathname;
const out = (p) => `${root}public/${p}`;

/* -------------------------------------------------------------- founders */

// Full colour, the same crop (head at the same height and size) and the same
// plain backdrop, so two photos shot in different places read as a pair.
// The person masks in scripts/founder-masks come from macOS Vision:
//   swiftc -O scripts/person-mask.swift -o /tmp/person-mask
//   /tmp/person-mask public/images/editor-portrait.jpg scripts/founder-masks/editor-portrait.png
const BACKDROP = { r: 233, g: 236, b: 241 }; // plain cool light grey
const FOUNDERS = [
  { src: "editor-portrait-alt", dest: "images/founders/rishab-jain.jpg", crop: { left: 0, top: 0, width: 1600, height: 2000 } },
  { src: "editor-portrait", dest: "images/founders/kunal-gophane.jpg", crop: { left: 166, top: 141, width: 1268, height: 1585 } },
];

await mkdir(out("images/founders"), { recursive: true });
for (const f of FOUNDERS) {
  // Soften the mask edge a little so hair doesn't look cut out.
  const mask = await sharp(`${root}scripts/founder-masks/${f.src}.png`).extractChannel(0).blur(1.2).raw().toBuffer();
  // (no removeAlpha here: sharp would run it after joinChannel and drop the mask)
  const person = await sharp(out(`images/${f.src}.jpg`))
    .joinChannel(mask, { raw: { width: 1600, height: 2000, channels: 1 } })
    .png()
    .toBuffer();
  const flat = await sharp({ create: { width: 1600, height: 2000, channels: 3, background: BACKDROP } })
    .composite([{ input: person }])
    .png()
    .toBuffer();
  await sharp(flat)
    .extract(f.crop)
    .resize(1200, 1500)
    .modulate({ saturation: 0.96 })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(out(f.dest));
  console.log("wrote", f.dest);
}

/* ------------------------------------------------------- sample visuals */

const W = 1200;
const H = 900;
const font = "Helvetica, Arial, sans-serif";

const badge = `
  <g transform="translate(${W - 210} 36)">
    <rect width="174" height="44" rx="22" fill="#171717"/>
    <text x="87" y="29" text-anchor="middle" font-family="${font}" font-size="18" font-weight="700" letter-spacing="3" fill="#fff">SAMPLE</text>
  </g>`;

const frame = (bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${bg}"/>${body}${badge}</svg>`;

const text = (x, y, size, fill, str, weight = 400, anchor = "start") =>
  `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${str}</text>`;

const browser = (x, y, w, h, inner) => `
  <g transform="translate(${x} ${y})">
    <rect width="${w}" height="${h}" rx="14" fill="#fff"/>
    <rect width="${w}" height="44" rx="14" fill="#ece8e1"/><rect y="30" width="${w}" height="14" fill="#ece8e1"/>
    <circle cx="26" cy="22" r="7" fill="#d8d4cc"/><circle cx="50" cy="22" r="7" fill="#d8d4cc"/><circle cx="74" cy="22" r="7" fill="#d8d4cc"/>
    <rect x="110" y="12" width="${w - 220}" height="20" rx="10" fill="#fff"/>
    <g transform="translate(0 44)">${inner}</g>
  </g>`;

const phone = (x, y, w, h, inner) => `
  <g transform="translate(${x} ${y})">
    <rect width="${w}" height="${h}" rx="40" fill="#171717"/>
    <rect x="12" y="12" width="${w - 24}" height="${h - 24}" rx="30" fill="#fff"/>
    <g transform="translate(12 12)">${inner}</g>
  </g>`;

const SAMPLES = {
  // Bakery website
  "website-bakery": frame(
    "#f1e4d3",
    browser(110, 110, 980, 700, `
      ${text(40, 52, 22, "#7a3b22", "Sample Bakery", 700)}
      ${text(700, 52, 16, "#6e6a64", "Menu   Order   Visit")}
      <rect x="40" y="90" width="430" height="460" rx="10" fill="#c98b5b"/>
      <circle cx="255" cy="300" r="120" fill="#e9c39a"/><circle cx="255" cy="300" r="70" fill="#b5653d"/>
      ${text(520, 170, 46, "#171717", "Fresh every", 700)}
      ${text(520, 224, 46, "#171717", "morning in Baner", 700)}
      ${text(520, 280, 20, "#6e6a64", "Cakes, breads and bakes. Order online.")}
      <rect x="520" y="320" width="210" height="56" rx="8" fill="#a64d32"/>${text(625, 356, 18, "#fff", "Order on WhatsApp", 700, "middle")}
      <rect x="520" y="420" width="130" height="90" rx="8" fill="#f1e4d3"/><rect x="665" y="420" width="130" height="90" rx="8" fill="#f1e4d3"/><rect x="810" y="420" width="130" height="90" rx="8" fill="#f1e4d3"/>`)
  ),
  // Clinic lead-gen ad on a phone
  "ads-clinic": frame(
    "#dfe9ec",
    `${phone(420, 70, 360, 760, `
      <rect width="336" height="70" fill="#fff"/>
      <circle cx="36" cy="36" r="20" fill="#2f6f7e"/>${text(68, 32, 16, "#171717", "Sample Dental Care", 700)}${text(68, 52, 13, "#6e6a64", "Sponsored")}
      <rect y="80" width="336" height="336" fill="#2f6f7e"/>
      ${text(168, 210, 34, "#fff", "Painless", 700, "middle")}${text(168, 254, 34, "#fff", "root canal", 700, "middle")}
      ${text(168, 300, 18, "#d7ecef", "Kothrud · Book a free check-up", 400, "middle")}
      <rect x="20" y="440" width="296" height="56" rx="8" fill="#a64d32"/>${text(168, 476, 18, "#fff", "Book appointment", 700, "middle")}
      <rect x="20" y="520" width="200" height="14" rx="7" fill="#e5e5e5"/><rect x="20" y="546" width="260" height="14" rx="7" fill="#e5e5e5"/>`)}
     <g transform="translate(830 300)"><rect width="270" height="150" rx="14" fill="#fff"/>${text(24, 48, 16, "#6e6a64", "Leads this month")}${text(24, 112, 56, "#171717", "000", 700)}</g>
     <g transform="translate(100 420)"><rect width="270" height="150" rx="14" fill="#fff"/>${text(24, 48, 16, "#6e6a64", "Cost per lead")}${text(24, 112, 56, "#171717", "₹000", 700)}</g>`
  ),
  // Clothing brand Instagram grid
  "social-fashion": frame(
    "#efe7e3",
    phone(400, 60, 400, 780, `
      ${text(24, 44, 20, "#171717", "sample.label", 700)}
      <circle cx="64" cy="120" r="40" fill="#a64d32"/>
      ${text(130, 112, 18, "#171717", "000 posts   0.0k followers", 700)}${text(130, 140, 14, "#6e6a64", "Handmade kurtas · Pune")}
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8]
        .map((i) => {
          const c = ["#c86b4a", "#e8c9b5", "#3c3a37", "#d99a6c", "#7a3b22", "#f0d9c4", "#a64d32", "#2c2a28", "#e3b590"][i];
          return `<rect x="${(i % 3) * 126 + 2}" y="${Math.floor(i / 3) * 126 + 190}" width="122" height="122" fill="${c}"/>`;
        })
        .join("")}
      <polygon points="${2 + 50},${190 + 40} ${2 + 50},${190 + 82} ${2 + 86},${190 + 61}" fill="#fff"/>`)
  ),
  // Real-estate landing page
  "landing-realestate": frame(
    "#e4e1d8",
    browser(110, 110, 980, 700, `
      <rect width="980" height="400" fill="#3c4a3f"/>
      ${text(50, 60, 20, "#fff", "Sample Heights", 700)}
      ${text(50, 190, 48, "#fff", "2 &amp; 3 BHK homes", 700)}${text(50, 246, 48, "#fff", "in Wakad", 700)}
      ${text(50, 296, 20, "#d8dfd6", "Site visits every weekend")}
      <g transform="translate(600 70)"><rect width="330" height="300" rx="12" fill="#fff"/>
        ${text(30, 50, 22, "#171717", "Get the price list", 700)}
        <rect x="30" y="80" width="270" height="44" rx="6" fill="#f5f3ee"/><rect x="30" y="140" width="270" height="44" rx="6" fill="#f5f3ee"/>
        <rect x="30" y="210" width="270" height="56" rx="8" fill="#a64d32"/>${text(165, 246, 18, "#fff", "Send me details", 700, "middle")}</g>
      <rect x="50" y="450" width="270" height="140" rx="10" fill="#f5f3ee"/><rect x="355" y="450" width="270" height="140" rx="10" fill="#f5f3ee"/><rect x="660" y="450" width="270" height="140" rx="10" fill="#f5f3ee"/>`)
  ),
  // Café brand identity board
  "brand-cafe": frame(
    "#1f2a24",
    `<g transform="translate(110 110)">
      <rect width="460" height="460" rx="14" fill="#f2e6d3"/>
      <circle cx="230" cy="200" r="110" fill="none" stroke="#1f2a24" stroke-width="10"/>
      ${text(230, 220, 54, "#1f2a24", "sample", 700, "middle")}${text(230, 390, 22, "#1f2a24", "CAFÉ · PUNE", 700, "middle")}
    </g>
    <g transform="translate(610 110)">
      <rect width="480" height="210" rx="14" fill="#c8733f"/>${text(32, 120, 44, "#f2e6d3", "Aa  Bb  Cc", 700)}
      <rect y="250" width="110" height="210" rx="14" fill="#f2e6d3"/><rect x="123" y="250" width="110" height="210" rx="14" fill="#c8733f"/>
      <rect x="246" y="250" width="110" height="210" rx="14" fill="#7d8f69"/><rect x="369" y="250" width="110" height="210" rx="14" fill="#3b4a40"/>
    </g>
    <g transform="translate(110 610)"><rect width="980" height="180" rx="14" fill="#f2e6d3"/>
      <rect x="40" y="40" width="300" height="100" rx="8" fill="#fff"/>${text(60, 100, 22, "#1f2a24", "Business card", 700)}
      <rect x="370" y="40" width="250" height="100" rx="8" fill="#c8733f"/>${text(390, 100, 22, "#fff", "Menu cover", 700)}
      <rect x="650" y="40" width="290" height="100" rx="8" fill="#1f2a24"/>${text(670, 100, 22, "#f2e6d3", "Cup sleeve", 700)}
    </g>`
  ),
  // Excel dashboard
  "dashboard-distributor": frame(
    "#e3e8e1",
    browser(110, 110, 980, 700, `
      <rect width="980" height="56" fill="#1f6f43"/>${text(30, 36, 20, "#fff", "Sample Distributors · Sales dashboard", 700)}
      ${[0, 1, 2, 3]
        .map((i) => `<g transform="translate(${30 + i * 235} 86)"><rect width="215" height="110" rx="8" fill="#f5f3ee"/>${text(18, 38, 15, "#6e6a64", ["Sales", "Orders", "Outstanding", "Stock days"][i])}${text(18, 86, 34, "#171717", ["₹00.0L", "0,000", "₹0.0L", "00"][i], 700)}</g>`)
        .join("")}
      <g transform="translate(30 226)"><rect width="600" height="380" rx="8" fill="#f5f3ee"/>
        ${[120, 180, 150, 230, 210, 280, 260, 320]
          .map((h, i) => `<rect x="${40 + i * 68}" y="${340 - h}" width="40" height="${h}" rx="4" fill="${i === 7 ? "#a64d32" : "#1f6f43"}"/>`)
          .join("")}</g>
      <g transform="translate(660 226)"><rect width="290" height="380" rx="8" fill="#f5f3ee"/>
        <circle cx="145" cy="170" r="100" fill="none" stroke="#1f6f43" stroke-width="40" stroke-dasharray="420 628"/>
        <circle cx="145" cy="170" r="100" fill="none" stroke="#a64d32" stroke-width="40" stroke-dasharray="0 420 208 628"/>
        ${text(145, 330, 16, "#6e6a64", "Sales by area", 400, "middle")}</g>`)
  ),
};

await mkdir(out("work/samples"), { recursive: true });
for (const [name, svg] of Object.entries(SAMPLES)) {
  await sharp(Buffer.from(svg)).jpeg({ quality: 86, mozjpeg: true }).toFile(out(`work/samples/${name}.jpg`));
  console.log("wrote", `work/samples/${name}.jpg`);
}
