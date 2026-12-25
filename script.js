/* =========================================================================
   SAMARTH SINGH — PHOTOREALISTIC 3D MECHANICAL KEYBOARD (PURE CANVAS 3D)
   NO pancake CSS slices — TRUE smooth rounded-frustum 3D sculpted keycaps
   shaded per-face with Blinn-Phong studio lighting, glossy curved bevels,
   ambient occlusion shadows, perspective-mapped crisp SVG logos,
   blank-board -> row-by-row spring wave reveal on scroll,
   and 100% accurate hit-testing + real physical keyboard typing!
========================================================================= */

const CONTACT_EMAIL = "singhsamarth50419@gmail.com";

// EDIT: Customize any of the 24 keycaps below. Order = Row 1 -> Row 4.
// First 8 keys match your exact order: C++, C, Python, Java, JS, VS Code, Git, GitHub
const TECH_KEYS = [
  // Row 1 (pop up FIRST!)
  {
    hotkey: "X", category: "Language", name: "C++",
    desc: "high-speed DSA, OOP & competitive coding powerhouse.",
    hex: "#0f78ff",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><text x="32" y="42" text-anchor="middle" font-family="Arial Black,Segoe UI,sans-serif" font-size="24" font-weight="900" fill="#ffffff" letter-spacing="-1">C++</text></svg>`
  },
  {
    hotkey: "C", category: "Language", name: "C",
    desc: "close to the metal — pointers, memory & rock-solid fundamentals.",
    hex: "#6e44ff",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><text x="32" y="46" text-anchor="middle" font-family="Arial Black,Segoe UI,sans-serif" font-size="38" font-weight="900" fill="#ffffff">C</text></svg>`
  },
  {
    hotkey: "P", category: "Language", name: "Python",
    desc: "clean syntax, automation, scripting & rapid problem solving.",
    hex: "#ffc800",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 10c-8 0-8 3.6-8 7.5V24h16v-6.5c0-4 0-7.5-8-7.5Z"/><path d="M24 24h-7.5A6.5 6.5 0 0 0 10 30.5v5a6.5 6.5 0 0 0 6.5 6.5H22v-6.5A6.5 6.5 0 0 1 28.5 29H40a6.5 6.5 0 0 0 6.5-6.5"/><path d="M32 54c8 0 8-3.6 8-7.5V40H24v6.5c0 4 0 7.5 8 7.5Z"/><path d="M40 40h7.5a6.5 6.5 0 0 0 6.5-6.5v-5a6.5 6.5 0 0 0-6.5-6.5H42"/></svg>`
  },
  {
    hotkey: "V", category: "Language", name: "Java",
    desc: "object-oriented architecture built to run everywhere reliably.",
    hex: "#ff6600",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#ffffff" stroke-width="4.9" stroke-linecap="round" stroke-linejoin="round"><path d="M24 10c3 3.5-3 6.5 0 10M35 8c3 3.5-3 6.5 0 10"/><path d="M16 28h27v8.5A13.5 13.5 0 0 1 16 36.5V28Z"/><path d="M43 30h4.5a5.5 5.5 0 0 1 0 11H42"/><path d="M14 53h31"/></svg>`
  },
  {
    hotkey: "J", category: "Language", name: "JavaScript",
    desc: "bringing websites to life from ES6+ to interactive UIs.",
    hex: "#ff8c00",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><text x="32" y="46" text-anchor="middle" font-family="Arial Black,Segoe UI,sans-serif" font-size="33" font-weight="900" fill="#ffffff" letter-spacing="-1.5">JS</text></svg>`
  },
  {
    hotkey: "S", category: "Editor", name: "VS Code",
    desc: "daily driver for fast coding, extensions & crisp debugging.",
    hex: "#0095ff",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"><path d="M44 10 53 14.5v35L44 54 11 26l6-5L44 43V10Z"/><path d="m11 38 6 5 27-22"/></svg>`
  },

  // Row 2: Git, GitHub + Web core
  {
    hotkey: "G", category: "Tooling", name: "Git",
    desc: "branching, clean commits & time-traveling out of bugs.",
    hex: "#ff3324",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round"><circle cx="18" cy="17" r="6"/><circle cx="46" cy="17" r="6"/><circle cx="32" cy="48" r="6"/><path d="M18 23v5a8 8 0 0 0 8 8h12a8 8 0 0 0 8-8v-5M32 36v6"/></svg>`
  },
  {
    hotkey: "H", category: "Tooling", name: "GitHub",
    desc: "repositories, pull requests & automated CI workflows.",
    hex: "#2d333d",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ffffff"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.74c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.81c0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>`
  },
  {
    hotkey: "5", category: "Markup", name: "HTML5",
    desc: "the bones of the web — semantic, accessible & clean.",
    hex: "#ff4f1a",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ffffff"><path d="M4 3h16l-1.5 15.2L12 21l-6.5-2.8L4 3Zm3.4 4 .3 3.2h8.1l-.3 3.2-3.5 1-3.5-1-.2-2H6.1l.4 4.1L12 17.3l5.5-1.6.7-7.2H8.4l-.1-1.5h9.9l.2-2H7.4Z"/></svg>`
  },
  {
    hotkey: "3", category: "Styling", name: "CSS3",
    desc: "flexbox, grid, 3D transforms & centering divs effortlessly.",
    hex: "#843dff",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ffffff"><path d="M4 3h16l-1.5 15.2L12 21l-6.5-2.8L4 3Zm3.2 4 .2 2h7.6l-.2 2H9l.2 2h5.3l-.3 2.5L12 16.2l-2.2-.7-.1-1.4h-2l.3 2.9L12 18.4l4-1.3.8-8.1H7.2Z"/></svg>`
  },
  {
    hotkey: "T", category: "Language", name: "TypeScript",
    desc: "JavaScript with strong types and confident refactors.",
    hex: "#1280ff",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><text x="32" y="46" text-anchor="middle" font-family="Arial Black,Segoe UI,sans-serif" font-size="33" font-weight="900" fill="#ffffff" letter-spacing="-1.5">TS</text></svg>`
  },
  {
    hotkey: "R", category: "Frontend", name: "React",
    desc: "component-driven UIs with smooth, reactive state updates.",
    hex: "#00d4ff",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#ffffff" stroke-width="4.4"><circle cx="32" cy="32" r="5" fill="#ffffff"/><ellipse cx="32" cy="32" rx="23" ry="9.5"/><ellipse cx="32" cy="32" rx="23" ry="9.5" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="23" ry="9.5" transform="rotate(120 32 32)"/></svg>`
  },

  // Row 3: Frameworks & Databases
  {
    hotkey: "N", category: "Framework", name: "Next.js",
    desc: "the drama queen of front-end frameworks, and we stan!",
    hex: "#282f3c",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#ffffff" stroke-width="5.2"><circle cx="32" cy="32" r="22"/><path d="M24 43V21l18 25M41 21v13" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  {
    hotkey: "W", category: "Styling", name: "Tailwind CSS",
    desc: "utility classes that ship crisp UIs at ridiculous speed.",
    hex: "#00c8ff",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ffffff"><path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z"/></svg>`
  },
  {
    hotkey: "O", category: "Backend", name: "Node.js",
    desc: "fast event-driven JavaScript powering scalable backends.",
    hex: "#00c853",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#ffffff" stroke-width="5" stroke-linejoin="round"><polygon points="32 8 54 20 54 44 32 56 10 44 10 20"/><path d="M24 41V23l16 18V23" stroke-linecap="round"/></svg>`
  },
  {
    hotkey: "E", category: "Backend", name: "Express",
    desc: "middlewares go dummy hard, no cap!",
    hex: "#303744",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><text x="32" y="42" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="30" font-weight="700" fill="#ffffff" letter-spacing="-1">ex</text></svg>`
  },
  {
    hotkey: "Q", category: "Database", name: "PostgreSQL",
    desc: "rock-solid relational modeling & snappy SQL queries.",
    hex: "#1971e6",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#ffffff" stroke-width="4.9"><ellipse cx="32" cy="18" rx="18" ry="7.5"/><path d="M14 18v14c0 4.1 8 7.5 18 7.5s18-3.4 18-7.5V18"/><path d="M14 32v14c0 4.1 8 7.5 18 7.5s18-3.4 18-7.5V32"/></svg>`
  },
  {
    hotkey: "M", category: "Database", name: "MongoDB",
    desc: "flexible JSON documents for fast-moving web apps.",
    hex: "#00d957",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ffffff"><path d="M12 2.5C9.2 6.8 7 10.1 7 13.7a5 5 0 0 0 4.3 4.9V21h1.4v-2.4A5 5 0 0 0 17 13.7c0-3.6-2.2-6.9-5-11.2Zm0 14.3a.6.6 0 0 1-.5-.6V7.7c.2-.3.5-.3.5 0v8.5c0 .3-.2.6 0 .6Z"/></svg>`
  },

  // Row 4: Tooling, DevOps, Cloud & Deploy
  {
    hotkey: "K", category: "Package", name: "npm",
    desc: "package manager said 'i gotchu fam', period!",
    hex: "#ff1f47",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ffffff"><path d="M3 5v14h18V5H3Zm14.8 11.4H15V9.8h-2.8v6.6H6.2V7.6h11.6v8.8Z"/></svg>`
  },
  {
    hotkey: "L", category: "System", name: "Linux & CLI",
    desc: "terminal wizardry, shell scripts & server deploys.",
    hex: "#29303b",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="14 21 27 32 14 43"/><line x1="31" y1="43" x2="50" y2="43"/></svg>`
  },
  {
    hotkey: "D", category: "DevOps", name: "Docker",
    desc: "ships cleanly — works on my machine AND everywhere else.",
    hex: "#009dff",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ffffff"><path d="M4 11h3v2.5H4V11Zm3.5 0h3v2.5h-3V11Zm3.5 0h3v2.5h-3V11Zm0-3h3v2.5h-3V8Zm3.5 3h3v2.5h-3V11ZM7.5 8h3v2.5h-3V8Zm13.4 4.2c-.6-.4-1.6-.5-2.4-.3-.1-.9-.7-1.7-1.4-2.2l-.5-.3-.3.5c-.4.7-.5 1.9-.1 2.7-.3.2-.9.4-1.7.4H2.7c-.2 2 .3 3.9 1.6 5.2C5.7 19.6 7.8 20 10.4 20c5.1 0 9-2.4 10.8-6.6.7 0 1.9 0 2.5-1.2l.2-.3-.5-.3c-.7-.4-1.8-.3-2.5.6Z"/></svg>`
  },
  {
    hotkey: "A", category: "Cloud", name: "AWS",
    desc: "cloud hosting, storage buckets & scalable compute.",
    hex: "#ff8c00",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><text x="32" y="34" text-anchor="middle" font-family="Arial Black,Segoe UI,sans-serif" font-size="18" font-weight="900" fill="#ffffff">AWS</text><path d="M16 44c9.5 6.5 22.5 6.5 32 0" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/><path d="M43 42.5l6.5 1-1.5 6" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  {
    hotkey: "F", category: "Design", name: "Figma",
    desc: "wireframes, typography rhythm & pixel-sharp layouts.",
    hex: "#19a7ff",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#ffffff" stroke-width="4.8" stroke-linejoin="round"><path d="M24 10h8v14h-8a7 7 0 0 1 0-14Z"/><path d="M32 10h8a7 7 0 0 1 0 14h-8V10Z"/><path d="M24 24h8v14h-8a7 7 0 0 1 0-14Z"/><circle cx="39" cy="31" r="7"/><path d="M24 38h8v8a7 7 0 1 1-8-8Z"/></svg>`
  },
  {
    hotkey: "Z", category: "Deploy", name: "Vercel",
    desc: "git push → instant global deploy in seconds.",
    hex: "#282e38",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="#ffffff"><polygon points="32 12 54 50 10 50"/></svg>`
  },
];

/* ---- Color & Vector Math Helpers ---- */
function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
function lerp(a, b, t) { return a + (b - a) * t; }
function norm3(v) {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}
function dot3(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function shadeColor(rgb, diffuse, spec, ao = 1) {
  const r = clamp(Math.round((rgb[0] * diffuse + 255 * spec) * ao), 0, 255);
  const g = clamp(Math.round((rgb[1] * diffuse + 255 * spec) * ao), 0, 255);
  const b = clamp(Math.round((rgb[2] * diffuse + 255 * spec) * ao), 0, 255);
  return `rgb(${r},${g},${b})`;
}

/* Pre-compute a smooth rounded rectangle perimeter (clockwise, 28 points) */
function makeRoundedRing(halfW, halfH, radius, cornerSegs = 6) {
  const pts = [];
  const r = Math.min(radius, halfW * 0.9, halfH * 0.9);
  const corners = [
    [halfW - r, halfH - r, 0],
    [-halfW + r, halfH - r, Math.PI * 0.5],
    [-halfW + r, -halfH + r, Math.PI],
    [halfW - r, -halfH + r, Math.PI * 1.5],
  ];
  for (const [cx, cy, start] of corners) {
    for (let i = 0; i <= cornerSegs; i++) {
      const a = start + (i / cornerSegs) * (Math.PI * 0.5);
      const ca = Math.cos(a), sa = Math.sin(a);
      pts.push({ x: cx + ca * r, y: cy + sa * r, nx: ca, ny: sa });
    }
  }
  return pts;
}

/* Global Runtime State */
let soundEnabled = true;
let audioCtx = null;
let keysRevealed = false;
let revealStartTime = 0;
let hoveredIdx = -1;
let lockedIdx = -1;

const keyStates = TECH_KEYS.map((tech, idx) => ({
  idx,
  tech,
  rgb: hexToRgb(tech.hex),
  row: Math.floor(idx / 6),
  col: idx % 6,
  pop: 0,        // 0 = blank black keycap on hero, 1 = full colored bulging keycap
  popTarget: 0,
  reveal: 0,     // 0 = blank black key, 1 = vibrant colored key with logo
  press: 0,      // 0 = resting, 1 = fully depressed
  pressTarget: 0,
  glow: 0,
  hitPoly: [],   // projected 2D polygon for exact pointer hit-testing
  logoImg: null,
}));

const hotkeyToIdx = new Map();
keyStates.forEach((k) => hotkeyToIdx.set(k.tech.hotkey.toUpperCase(), k.idx));

let heroPortraitReady = false;
let kbDirty = true;

/* Pre-bake 24 rounded portrait keycap tiles ONCE (eliminates per-frame clipping & gradients!) */
function bakePortraitSlices(img) {
  const COLS = 6, ROWS = 4, PITCH = 68;
  const GRID_W = COLS * PITCH;
  const GRID_H = ROWS * PITCH;
  const HALF = 29.0;
  const SIZE = 136;
  const scaleX = img.naturalWidth / GRID_W;
  const scaleY = img.naturalHeight / GRID_H;
  const clipRing = makeRoundedRing(HALF, HALF, 8.8, 6);
  const toPx = (v) => ((v + HALF) / (HALF * 2)) * SIZE;

  for (const ks of keyStates) {
    const kx = (ks.col - (COLS - 1) / 2) * PITCH;
    const ky = (ks.row - (ROWS - 1) / 2) * PITCH;
    const c = document.createElement("canvas");
    c.width = SIZE;
    c.height = SIZE;
    const sctx = c.getContext("2d");

    sctx.beginPath();
    sctx.moveTo(toPx(clipRing[0].x), toPx(clipRing[0].y));
    for (let i = 1; i < clipRing.length; i++) sctx.lineTo(toPx(clipRing[i].x), toPx(clipRing[i].y));
    sctx.closePath();
    sctx.clip();

    const sx = (kx - HALF + GRID_W / 2) * scaleX;
    const sy = (ky - HALF + GRID_H / 2) * scaleY;
    const sw = HALF * 2 * scaleX;
    const sh = HALF * 2 * scaleY;
    sctx.drawImage(img, sx, sy, sw, sh, 0, 0, SIZE, SIZE);

    // Pre-bake 3D sculpted bevel shading and soft top-left studio sheen
    const r = SIZE / 2;
    const bevelShade = sctx.createRadialGradient(r, r, r * 0.56, r, r, r * 1.15);
    bevelShade.addColorStop(0, "rgba(0,0,0,0)");
    bevelShade.addColorStop(0.76, "rgba(6,8,14,0.24)");
    bevelShade.addColorStop(1, "rgba(4,6,10,0.62)");
    sctx.fillStyle = bevelShade;
    sctx.fillRect(0, 0, SIZE, SIZE);

    const sheen = sctx.createLinearGradient(0, 0, SIZE, SIZE);
    sheen.addColorStop(0, "rgba(255,255,255,0.14)");
    sheen.addColorStop(0.45, "rgba(255,255,255,0)");
    sheen.addColorStop(1, "rgba(0,0,0,0.18)");
    sctx.fillStyle = sheen;
    sctx.fillRect(0, 0, SIZE, SIZE);

    ks.portraitSlice = c;
  }
  heroPortraitReady = true;
  kbDirty = true;
}

/* Pre-rasterize crisp white SVG logos + Hero portrait for ultra-fast drawing */
function loadKeyLogos() {
  for (const ks of keyStates) {
    const img = new Image();
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(ks.tech.svg);
    img.onload = () => { ks.logoImg = img; kbDirty = true; };
  }

  const portrait = new Image();
  portrait.src = "assets/hero-portrait.png";
  portrait.onload = () => bakePortraitSlices(portrait);
}

document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initStarfield();
  loadKeyLogos();
  initA11yButtons();
  initKeyboardEngine();
  initPhysicalKeyboardSupport();
  initSoundToggle();
  preloadKeySounds();
  initNavbar();
  initActiveSectionTracking();
  initRevealAnimations();
  initScrollTextReveal();
  initCopyEmail();
  initContactForm();
  initBreakoutGame();
});

function initYear() {
  const el = document.getElementById("current-year");
  if (el) el.textContent = String(new Date().getFullYear());
}

/* Screen-reader & Tab-accessible hidden buttons synced with 3D Canvas */
function initA11yButtons() {
  const host = document.getElementById("kb-a11y-list");
  if (!host) return;
  keyStates.forEach((ks) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = `${ks.tech.name} (${ks.tech.hotkey}): ${ks.tech.desc}`;
    b.addEventListener("focus", () => { hoveredIdx = ks.idx; });
    b.addEventListener("click", () => triggerKeyPress(ks.idx, true));
    host.appendChild(b);
  });
}

/* 1. Milky Way Twinkling Stars + Liquid Gloss Cursor Trail (GPU-friendly, zero per-frame gradients!) */
function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const skyEl = document.getElementById("night-sky");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, stars = [];

  // Pre-bake 3 soft glossy liquid sheen sprites ONCE (eliminates per-frame createRadialGradient!)
  const makeFluidSprite = (stops) => {
    const size = 128;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const g = c.getContext("2d").createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    for (const [pos, col] of stops) g.addColorStop(pos, col);
    c.getContext("2d").fillStyle = g;
    c.getContext("2d").fillRect(0, 0, size, size);
    return c;
  };

  const sprSapphire = makeFluidSprite([
    [0, "rgba(95, 95, 102, 0.14)"],
    [0.36, "rgba(62, 62, 68, 0.08)"],
    [0.72, "rgba(34, 34, 38, 0.03)"],
    [1, "rgba(0, 0, 0, 0)"],
  ]);
  const sprNebula = makeFluidSprite([
    [0, "rgba(82, 82, 88, 0.12)"],
    [0.38, "rgba(52, 52, 58, 0.06)"],
    [0.74, "rgba(28, 28, 32, 0.02)"],
    [1, "rgba(0, 0, 0, 0)"],
  ]);
  const sprPearl = makeFluidSprite([
    [0, "rgba(130, 130, 138, 0.14)"],
    [0.24, "rgba(88, 88, 95, 0.08)"],
    [0.58, "rgba(48, 48, 54, 0.03)"],
    [1, "rgba(0, 0, 0, 0)"],
  ]);

  // Fluid spring-chain cursor state
  const NODE_COUNT = 12;
  let ptrX = -999, ptrY = -999, hasPtr = false;
  let smoothSkyX = 0, smoothSkyY = 0;
  let fluidEnergy = 0;
  let lastMoveTime = 0;
  const nodes = Array.from({ length: NODE_COUNT }, () => ({ x: -999, y: -999, vx: 0, vy: 0 }));

  if (!prefersReduced) {
    window.addEventListener("pointermove", (e) => {
      const first = !hasPtr;
      ptrX = e.clientX;
      ptrY = e.clientY;
      hasPtr = true;
      lastMoveTime = performance.now();
      fluidEnergy = 1;
      if (first) {
        for (const n of nodes) { n.x = ptrX; n.y = ptrY; n.vx = 0; n.vy = 0; }
      }
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      hasPtr = false;
    });
  }

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(72, Math.floor((w * h) / 16500));
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.45 + 0.35, a: Math.random() * 0.62 + 0.18,
      vx: (Math.random() - 0.5) * 0.04, vy: -(Math.random() * 0.07 + 0.015),
      phase: Math.random() * Math.PI * 2,
      blue: Math.random() > 0.55,
    }));
  };

  let lastT = performance.now();
  const draw = (t) => {
    const dt = Math.min(0.05, (t - lastT) / 1000);
    lastT = t;
    ctx.clearRect(0, 0, w, h);

    // 1. Subtle deep-sky liquid parallax shift on the Milky Way photo
    if (!prefersReduced && skyEl) {
      const targetSkyX = hasPtr ? (0.5 - ptrX / Math.max(1, w)) * 28 : 0;
      const targetSkyY = hasPtr ? (0.5 - ptrY / Math.max(1, h)) * 20 : 0;
      const pf = 1 - Math.exp(-dt * 2.8);
      if (Math.abs(targetSkyX - smoothSkyX) > 0.04 || Math.abs(targetSkyY - smoothSkyY) > 0.04) {
        smoothSkyX = lerp(smoothSkyX, targetSkyX, pf);
        smoothSkyY = lerp(smoothSkyY, targetSkyY, pf);
        skyEl.style.transform = `translate3d(${smoothSkyX.toFixed(2)}px, ${smoothSkyY.toFixed(2)}px, 0)`;
      }
    }

    // 2. Crisp twinkling foreground stars floating over the Milky Way
    for (const s of stars) {
      if (!prefersReduced) {
        s.x += s.vx; s.y += s.vy;
        if (s.y < -4) s.y = h + 4;
        if (s.x < -4) s.x = w + 4;
        if (s.x > w + 4) s.x = -4;
      }
      const tw = prefersReduced ? 1 : 0.6 + 0.4 * Math.sin(t * 0.002 + s.phase);
      ctx.globalAlpha = s.a * tw;
      ctx.fillStyle = s.blue ? "#d4d4d8" : "#ffffff";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Glossy liquid silk trail & expanding glass ripples when cursor moves
    if (!prefersReduced) {
      const idleMs = t - lastMoveTime;
      const fadeGoal = hasPtr ? (idleMs < 600 ? 1 : Math.max(0.28, 1 - (idleMs - 600) / 1400)) : 0;
      fluidEnergy = lerp(fluidEnergy, fadeGoal, 1 - Math.exp(-dt * (hasPtr ? 4.2 : 2.2)));

      if (hasPtr || fluidEnergy > 0.015) {
        const headFollow = 1 - Math.exp(-dt * 12);
        const tailFollow = 1 - Math.exp(-dt * 16);
        nodes[0].vx = (ptrX - nodes[0].x) * headFollow;
        nodes[0].vy = (ptrY - nodes[0].y) * headFollow;
        nodes[0].x += nodes[0].vx;
        nodes[0].y += nodes[0].vy;

        for (let i = 1; i < NODE_COUNT; i++) {
          const prev = nodes[i - 1];
          const cur = nodes[i];
          const nx = (prev.x - cur.x) * tailFollow;
          const ny = (prev.y - cur.y) * tailFollow;
          cur.vx = lerp(cur.vx, nx, 0.45);
          cur.vy = lerp(cur.vy, ny, 0.45);
          cur.x += cur.vx;
          cur.y += cur.vy;
        }

        ctx.save();
        ctx.globalCompositeOperation = "screen";

        // Draw trailing liquid sheen blobs from tail -> head
        for (let i = NODE_COUNT - 1; i >= 0; i--) {
          const nd = nodes[i];
          const frac = 1 - i / NODE_COUNT;
          const speed = Math.hypot(nd.vx, nd.vy);
          const stretch = Math.min(1.85, 1 + speed * 0.045);
          const squash = 1 / Math.sqrt(stretch);
          const angle = speed > 0.35 ? Math.atan2(nd.vy, nd.vx) : 0;
          const baseRadius = (135 - i * 6.5) * (0.85 + Math.min(speed * 0.012, 0.25));
          const sprite = i === 0 ? sprPearl : (i % 2 === 0 ? sprSapphire : sprNebula);

          ctx.save();
          ctx.translate(nd.x, nd.y);
          ctx.rotate(angle);
          ctx.scale(stretch, squash);
          ctx.globalAlpha = clamp(fluidEnergy * (0.28 + frac * 0.56) * (i === 0 ? 1 : 0.72), 0, 1);
          ctx.drawImage(sprite, -baseRadius, -baseRadius, baseRadius * 2, baseRadius * 2);
          ctx.restore();
        }

        // Subtle curved glossy caustic crescent right over the leading fluid drop
        const lead = nodes[0];
        const lSpeed = Math.hypot(lead.vx, lead.vy);
        if (fluidEnergy > 0.08) {
          const lAngle = lSpeed > 0.5 ? Math.atan2(lead.vy, lead.vx) : -0.75;
          const arcR = 46 + Math.min(lSpeed * 1.1, 28);
          ctx.save();
          ctx.translate(lead.x, lead.y);
          ctx.rotate(lAngle);
          ctx.globalAlpha = clamp(fluidEnergy * (0.08 + Math.min(lSpeed * 0.008, 0.12)), 0, 0.2);
          ctx.strokeStyle = "#71717a";
          ctx.lineWidth = 1.6;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.arc(0, 0, arcR, -0.75, 0.75);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
      }
    }

    ctx.globalAlpha = 1;
    if (!prefersReduced) requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(draw);
}

function setKeysRevealed(reveal) {
  if (keysRevealed === reveal) return;
  keysRevealed = reveal;
  revealStartTime = performance.now();
  kbDirty = true;
  if (!reveal) {
    lockedIdx = -1;
    hoveredIdx = -1;
  }
}

function triggerKeyPress(idx, fromGesture = true) {
  const ks = keyStates[idx];
  if (!ks) return;
  if (keysRevealed) lockedIdx = idx;
  ks.pressTarget = 1;
  ks.glow = 1;
  kbDirty = true;
  playKeyClick(idx, fromGesture);
  window.setTimeout(() => {
    ks.pressTarget = 0;
    kbDirty = true;
  }, 145);
}

/* Physical keyboard typing presses the exact matching 3D keycap! */
let breakoutPlaying = false;

function initPhysicalKeyboardSupport() {
  const aliases = { B: "H", U: "F", I: "O", Y: "P", "+": "X", "=": "X" };
  window.addEventListener("keydown", (e) => {
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select" || e.metaKey || e.ctrlKey || e.altKey) return;
    if (breakoutPlaying && ["a", "d", "ArrowLeft", "ArrowRight", " "].includes(e.key)) return;
    const ch = e.key.toUpperCase();
    let idx = hotkeyToIdx.has(ch) ? hotkeyToIdx.get(ch) : hotkeyToIdx.get(aliases[ch]);
    if (idx === undefined && /^[0-9]$/.test(ch)) idx = Number(ch) % keyStates.length;
    if (idx !== undefined) triggerKeyPress(idx, true);
  });
}

/* Point-in-polygon hit-test */
function pointInPoly(px, py, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x, yi = poly[i].y;
    const xj = poly[j].x, yj = poly[j].y;
    const intersect = (yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / ((yj - yi) || 1e-6) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/* =========================================================================
   PHOTOREALISTIC 3D ROUNDED-FRUSTUM KEYBOARD RENDERER
========================================================================= */
function initKeyboardEngine() {
  const canvas = document.getElementById("keyboard-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const sections = {
    home: document.getElementById("home"),
    stack: document.getElementById("tech-stack"),
    exp: document.getElementById("experience"),
    projects: document.getElementById("projects"),
    contact: document.getElementById("contact"),
  };

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let vw = window.innerWidth, vh = window.innerHeight, dpr = 1;
  let mouseNX = 0, mouseNY = 0;

  // Studio Lights (key light from top-left + subtle cool fill from right)
  const L1 = norm3([-0.55, 0.25, 0.80]);
  const L2 = norm3([0.65, 0.55, 0.52]);
  const VIEW = norm3([0, 0.65, 0.76]);
  const H1 = norm3([L1[0] + VIEW[0], L1[1] + VIEW[1], L1[2] + VIEW[2]]);

  // Smooth rounded rings with lower facet count (2× fewer polygons, still silky curves!)
  const UNIT_CASE_RING = makeRoundedRing(1, 1, 0.14, 5);
  const KEY_BOT_RING = makeRoundedRing(31.4, 31.4, 9.6, 3);
  const KEY_MID_RING = makeRoundedRing(27.0, 27.0, 8.6, 3);
  const KEY_PORTRAIT_RING = makeRoundedRing(29.0, 29.0, 8.8, 3);
  const KEY_TOP_RING = makeRoundedRing(22.2, 22.2, 7.6, 3);
  const CASE_RGB = [22, 25, 32];
  const BLACK_KEY_RGB = [30, 34, 44];

  // Cached section layout offsets (avoids forcing layout reads every animation frame!)
  let cachedAnchors = [];
  let cachedTriggerY = 0;
  let cachedHideY = 0;
  let cachedKeyframes = [];
  const sectionOrder = [sections.home, sections.stack, sections.exp, sections.projects, sections.contact];

  const updateMetrics = () => {
    const mobile = vw <= 860;
    const baseScale = mobile
      ? Math.min(vw / 560, 0.78)
      : Math.min(vw / 1180, vh / 780, 1.18);
    const heroScale = mobile ? baseScale * 0.96 : Math.min(baseScale * 1.46, (vw * 0.44) / 442);

    const states = [
      { cx: mobile ? vw * 0.5 : vw * 0.65, cy: mobile ? vh * 0.76 : vh * 0.51, scale: heroScale, rx: 0, ry: 0, rz: 0, opacity: mobile ? 0.68 : 0.96 },
      { cx: vw * 0.51, cy: mobile ? vh * 0.46 : vh * 0.51, scale: baseScale * 1.12, rx: 54, ry: -2, rz: -42, opacity: 1.0 },
      { cx: vw * 0.5, cy: vh * 0.52, scale: baseScale * 0.92, rx: 59, ry: 4, rz: 32, opacity: 0.28 },
      { cx: vw * 0.5, cy: mobile ? vh * 0.42 : vh * 0.44, scale: baseScale * (mobile ? 0.68 : 0.80), rx: 53, ry: -2, rz: -34, opacity: 0.98 },
      { cx: vw * 0.5, cy: vh * 0.62, scale: baseScale * 0.76, rx: 58, ry: 0, rz: -40, opacity: 0.14 },
    ];

    cachedKeyframes = [];
    for (let i = 0; i < sectionOrder.length; i++) {
      const el = sectionOrder[i];
      if (!el) continue;
      cachedKeyframes.push({ y: el.offsetTop + Math.min(el.offsetHeight * 0.42, 360), s: states[i] });
    }
    if (sections.stack) {
      cachedTriggerY = sections.stack.offsetTop - vh * 0.62;
      cachedHideY = sections.stack.offsetTop - vh * 0.78;
    }
    cachedAnchors = cachedKeyframes;
    kbDirty = true;
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    vw = window.innerWidth;
    vh = window.innerHeight;
    canvas.width = Math.floor(vw * dpr);
    canvas.height = Math.floor(vh * dpr);
    updateMetrics();
  };
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("load", updateMetrics);
  window.addEventListener("scroll", () => { kbDirty = true; }, { passive: true });

  // Camera state (starts dead straight horizontally beside name on hero, lerps smoothly between sections)
  const initState = cachedAnchors[0] ? cachedAnchors[0].s : { cx: vw * 0.65, cy: vh * 0.51, scale: 1, rx: 0, ry: 0, rz: 0, opacity: 0.96 };
  const cam = { ...initState, opacity: 0 };

  const getCamTarget = () => {
    const scrollY = window.scrollY;
    const scrollCenter = scrollY + vh * 0.48;

    // Trigger wave pop-out when entering Tech Stack
    if (!prefersReduced && sections.stack) {
      if (scrollY >= cachedTriggerY && !keysRevealed) setKeysRevealed(true);
      else if (scrollY <= cachedHideY && keysRevealed) setKeysRevealed(false);
    }

    const anchors = cachedAnchors;
    if (!anchors.length) return { ...cam, interactive: false };
    // Smooth Bongo Cat visibility strictly around the Projects section
    const catDist = anchors[3] ? Math.abs(scrollCenter - anchors[3].y) : 99999;
    const rawCat = clamp((vh * 0.60 - catDist) / (vh * 0.24), 0, 1);
    const catAlpha = rawCat * rawCat * (3 - 2 * rawCat);

    if (scrollCenter <= anchors[0].y) return { ...anchors[0].s, interactive: true, catAlpha };
    const last = anchors[anchors.length - 1];
    if (scrollCenter >= last.y) return { ...last.s, interactive: false, catAlpha };

    let i = 0;
    for (; i < anchors.length - 1; i++) {
      if (scrollCenter >= anchors[i].y && scrollCenter <= anchors[i + 1].y) break;
    }
    const a = anchors[i], b = anchors[i + 1];
    const rawT = clamp((scrollCenter - a.y) / Math.max(1, b.y - a.y), 0, 1);
    const t = rawT * rawT * (3 - 2 * rawT);

    const interactive = anchors[1] ? scrollCenter <= anchors[1].y + vh * 0.56 : true;
    return {
      cx: lerp(a.s.cx, b.s.cx, t),
      cy: lerp(a.s.cy, b.s.cy, t),
      scale: lerp(a.s.scale, b.s.scale, t),
      rx: lerp(a.s.rx, b.s.rx, t),
      ry: lerp(a.s.ry, b.s.ry, t),
      rz: lerp(a.s.rz, b.s.rz, t),
      opacity: lerp(a.s.opacity, b.s.opacity, t),
      interactive,
      catAlpha,
    };
  };

  if (prefersReduced) {
    setKeysRevealed(true);
    keyStates.forEach((ks) => { ks.pop = 1; ks.popTarget = 1; ks.reveal = 1; });
  }

  /* Pointer tracking (hit-test sculpted keycaps without ever blocking real links/buttons!) */
  let isCanvasInteractive = false;
  const isOverUI = (target) =>
    Boolean(target && target.closest && target.closest("a, button, input, textarea, label, form, .navbar, .glass-panel, .project-card"));

  window.addEventListener("pointermove", (e) => {
    mouseNX = (e.clientX / vw - 0.5) * 2;
    mouseNY = (e.clientY / vh - 0.5) * 2;
    if (window.scrollY > vh * 0.08) kbDirty = true;
    if (!isCanvasInteractive || isOverUI(e.target)) {
      if (hoveredIdx !== -1) {
        hoveredIdx = -1;
        document.body.style.cursor = "";
        kbDirty = true;
      }
      return;
    }

    let found = -1;
    // Check front-to-back in reverse draw order
    for (let i = keyStates.length - 1; i >= 0; i--) {
      const ks = keyStates[i];
      if (ks.hitPoly.length > 2 && pointInPoly(e.clientX, e.clientY, ks.hitPoly)) {
        found = ks.idx;
        break;
      }
    }
    if (found !== hoveredIdx) {
      hoveredIdx = found;
      document.body.style.cursor = found >= 0 ? "pointer" : "";
      if (found >= 0) triggerKeyPress(found, false);
      kbDirty = true;
    }
  }, { passive: true });

  window.addEventListener("pointerdown", (e) => {
    if (!isCanvasInteractive || isOverUI(e.target)) return;
    for (let i = keyStates.length - 1; i >= 0; i--) {
      const ks = keyStates[i];
      if (ks.hitPoly.length > 2 && pointInPoly(e.clientX, e.clientY, ks.hitPoly)) {
        triggerKeyPress(ks.idx, true);
        break;
      }
    }
  });

  /* Build 3D rotation + mild perspective projector */
  const makeProjector = (c) => {
    const rad = Math.PI / 180;
    const cz = Math.cos(c.rz * rad), sz = Math.sin(c.rz * rad);
    const cxr = Math.cos(c.rx * rad), sxr = Math.sin(c.rx * rad);
    const cyr = Math.cos(c.ry * rad), syr = Math.sin(c.ry * rad);
    const fov = 1400;

    const rotVec = (x, y, z) => {
      // Rotate Z (yaw)
      const x1 = x * cz - y * sz;
      const y1 = x * sz + y * cz;
      // Rotate X (pitch)
      const y2 = y1 * cxr - z * sxr;
      const z2 = y1 * sxr + z * cxr;
      // Rotate Y (subtle mouse tilt)
      const x3 = x1 * cyr + z2 * syr;
      const z3 = -x1 * syr + z2 * cyr;
      return [x3, y2, z3];
    };

    const project = (x, y, z) => {
      const [rx, ry, rz] = rotVec(x, y, z);
      const p = (fov / (fov - rz * c.scale)) * c.scale;
      return { x: c.cx + rx * p, y: c.cy + ry * p, z: rz, s: p };
    };

    return { project, rotVec };
  };

  /* Draw a smooth rounded frustum band (used for BOTH chassis & keycap skirts/bevels!) */
  const drawFrustumBand = (proj, ringBot, ringTop, cx, cy, zBot, zTop, sxBot, syBot, sxTop, syTop, rgb, slopeN, specStrength, aoBot = 0.65, aoTop = 1.0) => {
    const n = ringBot.length;
    const botP = new Array(n);
    const topP = new Array(n);
    for (let i = 0; i < n; i++) {
      botP[i] = proj(cx + ringBot[i].x * sxBot, cy + ringBot[i].y * syBot, zBot);
      topP[i] = proj(cx + ringTop[i].x * sxTop, cy + ringTop[i].y * syTop, zTop);
    }

    // Painter-sort individual wall facets back-to-front by screen Y depth
    const quads = [];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const b0 = botP[i], b1 = botP[j], t1 = topP[j], t0 = topP[i];
      // Backface cull via 2D signed area
      const area = (b1.x - b0.x) * (t0.y - b0.y) - (b1.y - b0.y) * (t0.x - b0.x);
      if (area <= 0) continue;

      const nx2 = (ringBot[i].nx + ringBot[j].nx) * 0.5;
      const ny2 = (ringBot[i].ny + ringBot[j].ny) * 0.5;
      const normal = norm3([nx2, ny2, slopeN]);
      const diff = 0.44 + 0.72 * Math.max(0, dot3(normal, L1)) + 0.28 * Math.max(0, dot3(normal, L2));
      const spec = specStrength * Math.pow(Math.max(0, dot3(normal, H1)), 22);
      const midY = (b0.y + b1.y + t0.y + t1.y) * 0.25;
      quads.push({ b0, b1, t1, t0, diff, spec, midY });
    }
    quads.sort((a, b) => a.midY - b.midY);

    const aoMid = (aoBot + aoTop) * 0.5;
    for (const q of quads) {
      // Solid shaded fill per facet (eliminates ~1,300 gradient allocations per frame!)
      const col = shadeColor(rgb, q.diff * aoMid, q.spec * 0.68);
      ctx.beginPath();
      ctx.moveTo(q.b0.x, q.b0.y);
      ctx.lineTo(q.b1.x, q.b1.y);
      ctx.lineTo(q.t1.x, q.t1.y);
      ctx.lineTo(q.t0.x, q.t0.y);
      ctx.closePath();
      ctx.fillStyle = col;
      ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 0.65;
      ctx.stroke();
    }
    return topP;
  };

  /* Fill rounded face polygon */
  const fillPoly = (pts, fillStyle) => {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();
  };

  /* Draw crisp tilted 3D floating label beside top-left edge of keyboard (like Express/NPM/Next.js in video!) */
  const drawFloatingLabel = (proj, tech, x0, y0) => {
    const lx = x0 + 6;
    const ly = y0 - 38;
    const o = proj(lx, ly, 42);
    const ux = proj(lx + 40, ly, 42);
    const vy = proj(lx, ly + 40, 42);
    const ax = (ux.x - o.x) / 40, ay = (ux.y - o.y) / 40;
    const bx = (vy.x - o.x) / 40, by = (vy.y - o.y) / 40;

    ctx.save();
    ctx.transform(ax, ay, bx, by, o.x, o.y);
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";

    // Title
    ctx.font = "800 44px 'Plus Jakarta Sans', 'Inter', sans-serif";
    ctx.shadowColor = "rgba(0,0,0,0.88)";
    ctx.shadowBlur = 18;
    ctx.fillStyle = "#ffffff";
    ctx.fillText(tech.name, 0, -40);

    // Description wrapped neatly to ~2 lines
    ctx.font = "500 18px 'Inter', sans-serif";
    ctx.fillStyle = "#dbe4f3";
    const words = tech.desc.split(" ");
    let line = "", lineY = -14;
    const lines = [];
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > 290 && line) {
        lines.push(line);
        line = w;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    lines.slice(0, 2).forEach((ln, i) => {
      ctx.fillText(ln, 0, lineY + i * 22);
    });
    ctx.restore();
  };

  /* Keyboard layout dimensions (dense 6x4 isometric mechanical pad!) */
  const PITCH = 68;
  const COLS = 6;
  const ROWS = 4;
  const GRID_W = COLS * PITCH;
  const GRID_H = ROWS * PITCH;
  const HALF_W = GRID_W / 2 + 17;
  const HALF_H = GRID_H / 2 + 17;
  const INNER_W = GRID_W / 2 + 5;
  const INNER_H = GRID_H / 2 + 5;

  /* Cute Bongo Cat mascot tapping the 3D keyboard in the Projects section */
  const CAT_LEFT_KEY = 4;   // JavaScript (top row)
  const CAT_RIGHT_KEY = 11; // React (upper-right edge)

  const drawBongoCatBody = (anchor, sc, alpha, bobY, tiltRad) => {
    const slideY = (1 - alpha) * 44 * sc;
    ctx.save();
    ctx.translate(anchor.x, anchor.y + slideY + bobY * sc);
    ctx.rotate(tiltRad);
    ctx.scale(sc, sc);
    ctx.globalAlpha = clamp(cam.opacity * alpha, 0, 1);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    // Soft drop shadow behind cat head
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath();
    ctx.ellipse(0, 6, 86, 52, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    // Seamless chubby white cat silhouette (body + pointed ears)
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#0b0e14";
    ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.moveTo(-92, 40);
    ctx.quadraticCurveTo(-84, -30, -56, -42);
    ctx.lineTo(-48, -76);
    ctx.lineTo(-22, -48);
    ctx.quadraticCurveTo(0, -54, 24, -46);
    ctx.lineTo(52, -74);
    ctx.lineTo(58, -36);
    ctx.quadraticCurveTo(86, -18, 92, 42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Soft rosy cheek blushes
    ctx.fillStyle = "rgba(249, 168, 212, 0.58)";
    ctx.beginPath();
    ctx.ellipse(-36, -6, 10, 5.5, 0, 0, Math.PI * 2);
    ctx.ellipse(34, -4, 10, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cute black dot eyes
    ctx.fillStyle = "#0b0e14";
    ctx.beginPath();
    ctx.arc(-22, -16, 4.6, 0, Math.PI * 2);
    ctx.arc(20, -14, 4.6, 0, Math.PI * 2);
    ctx.fill();

    // Tiny white eye shine
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-23.5, -17.5, 1.5, 0, Math.PI * 2);
    ctx.arc(18.5, -15.5, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Classic cute "ω" cat mouth
    ctx.strokeStyle = "#0b0e14";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-11, -10);
    ctx.quadraticCurveTo(-5.5, -1, -1, -8);
    ctx.quadraticCurveTo(4, -1, 9, -9);
    ctx.stroke();

    ctx.restore();
  };

  const drawBongoCatPaw = (shoulder, target, sc, alpha, isDown, pressAmt, isLeft) => {
    const slideY = (1 - alpha) * 44 * sc;
    const liftY = isDown ? 0 : -28 * sc;
    const px = lerp(shoulder.x, target.x, 0.88);
    const py = lerp(shoulder.y, target.y, 0.88) + slideY + liftY;
    const dx = target.x - shoulder.x;
    const dy = target.y - shoulder.y;
    const angle = Math.atan2(dy, dx) - Math.PI * 0.5;

    ctx.save();
    ctx.globalAlpha = clamp(cam.opacity * alpha, 0, 1);

    // Subtle tap shadow on keycap when paw slams down
    if (pressAmt > 0.2) {
      ctx.fillStyle = `rgba(0,0,0,${(pressAmt * 0.34).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(target.x, target.y + 4 * sc, 21 * sc, 12 * sc, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Little impact lines right as the paw taps the key!
    if (pressAmt > 0.65) {
      const fx = isLeft ? -1 : 1;
      ctx.strokeStyle = `rgba(255,255,255,${((pressAmt - 0.55) * 1.4).toFixed(2)})`;
      ctx.lineWidth = 2.4 * sc;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(target.x + fx * 24 * sc, target.y - 8 * sc);
      ctx.lineTo(target.x + fx * 34 * sc, target.y - 16 * sc);
      ctx.moveTo(target.x + fx * 26 * sc, target.y + 4 * sc);
      ctx.lineTo(target.x + fx * 36 * sc, target.y + 4 * sc);
      ctx.stroke();
    }

    ctx.translate(px, py);
    ctx.rotate(angle * 0.55);
    ctx.scale(sc, sc);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#0b0e14";
    ctx.lineWidth = 4.2;
    ctx.lineJoin = "round";

    // Plump white paw
    ctx.beginPath();
    ctx.ellipse(0, 0, 19, 23, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cute pink toe-beans visible when raised!
    if (!isDown) {
      ctx.fillStyle = "#f9a8d4";
      ctx.beginPath();
      ctx.ellipse(0, 5, 7.5, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-8.5, -5, 3.6, 0, Math.PI * 2);
      ctx.arc(0, -8.5, 3.6, 0, Math.PI * 2);
      ctx.arc(8.5, -5, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  };

  /* Elastic spring ease-out for pop-in wave */
  const easeOutBack = (t) => {
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };

  let lastTime = performance.now();
  const sortedKeys = [...keyStates];

  const frame = (now) => {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    // Frame-rate independent smooth camera lerp
    const tgt = getCamTarget();
    const catAlpha = tgt.catAlpha || 0;
    const catActive = catAlpha > 0.01;
    const catPhase = (now * 0.0042) % 2;
    const catLeftPress = (catActive && !prefersReduced && catPhase < 1) ? Math.sin(catPhase * Math.PI) : 0;
    const catRightPress = (catActive && !prefersReduced && catPhase >= 1) ? Math.sin((catPhase - 1) * Math.PI) : 0;

    const tilt = prefersReduced ? 0 : clamp((window.scrollY - vh * 0.08) / (vh * 0.25), 0, 1);
    const tgtRx = tgt.rx + (-mouseNY * 3.2 * tilt);
    const tgtRy = tgt.ry + (mouseNX * 4.5 * tilt);

    const camMoving =
      Math.abs(cam.cx - tgt.cx) > 0.08 ||
      Math.abs(cam.cy - tgt.cy) > 0.08 ||
      Math.abs(cam.scale - tgt.scale) > 0.002 ||
      Math.abs(cam.rx - tgtRx) > 0.02 ||
      Math.abs(cam.ry - tgtRy) > 0.02 ||
      Math.abs(cam.rz - tgt.rz) > 0.02 ||
      Math.abs(cam.opacity - tgt.opacity) > 0.004;

    const elapsed = (now - revealStartTime);
    let keysMoving = false;
    for (const ks of keyStates) {
      if (prefersReduced) {
        if (ks.reveal !== 1) keysMoving = true;
        ks.reveal = 1;
        ks.pop = 1;
      } else if (keysRevealed) {
        if (elapsed < 1400) keysMoving = true;
        if (ks.reveal !== 1 || elapsed < 1500) {
          const delay = ks.row * 165 + ks.col * 46;
          const raw = clamp((elapsed - delay) / 480, 0, 1);
          const nextRev = raw <= 0 ? 0 : easeOutBack(raw);
          if (Math.abs(nextRev - ks.reveal) > 0.001) keysMoving = true;
          ks.reveal = nextRev;
          ks.pop = nextRev;
        }
      } else if (ks.reveal > 0.002) {
        const delay = (23 - ks.idx) * 14;
        const raw = clamp((elapsed - delay) / 280, 0, 1);
        ks.reveal = Math.max(0, lerp(ks.reveal, 0, raw * 0.35 + (raw >= 1 ? 1 : 0)));
        if (ks.reveal <= 0.002) ks.reveal = 0;
        ks.pop = ks.reveal;
        keysMoving = true;
      }

      const catKeyPress =
        ks.idx === CAT_LEFT_KEY ? catLeftPress * 0.85 :
        ks.idx === CAT_RIGHT_KEY ? catRightPress * 0.85 : 0;
      const pressGoal = Math.max(ks.pressTarget, hoveredIdx === ks.idx ? 0.22 : 0, catKeyPress);
      const glowGoal = Math.max(hoveredIdx === ks.idx ? 0.72 : 0, catKeyPress * 0.78);
      if (Math.abs(ks.press - pressGoal) > 0.003 || pressGoal > 0) {
        ks.press = lerp(ks.press, pressGoal, 1 - Math.exp(-dt * 18));
        if (Math.abs(ks.press - pressGoal) <= 0.003) ks.press = pressGoal;
        else keysMoving = true;
      }
      if (Math.abs(ks.glow - glowGoal) > 0.004 || glowGoal > 0) {
        ks.glow = lerp(ks.glow, glowGoal, 1 - Math.exp(-dt * 10));
        if (Math.abs(ks.glow - glowGoal) <= 0.004) ks.glow = glowGoal;
        else keysMoving = true;
      }
    }

    if (!kbDirty && !camMoving && !keysMoving && !catActive) {
      requestAnimationFrame(frame);
      return;
    }
    kbDirty = false;

    const cf = prefersReduced ? 1 : 1 - Math.exp(-dt * 5.6);
    cam.cx = camMoving ? lerp(cam.cx, tgt.cx, cf) : tgt.cx;
    cam.cy = camMoving ? lerp(cam.cy, tgt.cy, cf) : tgt.cy;
    cam.scale = camMoving ? lerp(cam.scale, tgt.scale, cf) : tgt.scale;
    cam.rx = camMoving ? lerp(cam.rx, tgtRx, cf) : tgtRx;
    cam.ry = camMoving ? lerp(cam.ry, tgtRy, cf) : tgtRy;
    cam.rz = camMoving ? lerp(cam.rz, tgt.rz, cf) : tgt.rz;
    cam.opacity = camMoving ? lerp(cam.opacity, tgt.opacity, cf) : tgt.opacity;
    isCanvasInteractive = tgt.interactive;
    if (!isCanvasInteractive && hoveredIdx !== -1) {
      hoveredIdx = -1;
      document.body.style.cursor = "";
    }

    // Clear canvas
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);

    if (cam.opacity < 0.01) {
      requestAnimationFrame(frame);
      return;
    }

    ctx.globalAlpha = clamp(cam.opacity, 0, 1);
    const { project } = makeProjector(cam);

    // 1. Layered soft contact shadow under chassis (zero expensive shadowBlur pass!)
    const shadowOuter = UNIT_CASE_RING.map((p) => project(p.x * HALF_W * 1.07 + 6, p.y * HALF_H * 1.07 + 14, -40));
    fillPoly(shadowOuter, "rgba(0,0,0,0.28)");
    const shadowInner = UNIT_CASE_RING.map((p) => project(p.x * HALF_W * 1.03 + 4, p.y * HALF_H * 1.03 + 9, -38));
    fillPoly(shadowInner, "rgba(0,0,0,0.52)");

    // Bongo Cat body & head peek out right above the top-right peak of the keyboard in Projects!
    let catAnchor = null;
    if (catActive) {
      catAnchor = project(168, -110, 68);
      const catBob = prefersReduced ? 0 : Math.sin(catPhase * Math.PI * 2) * 3.5;
      drawBongoCatBody(catAnchor, cam.scale * 0.92, catAlpha, catBob, 0.16);
    }

    // 2. Chunky Matte-Black Anodized CNC Keyboard Chassis (rounded beveled frustum!)
    drawFrustumBand(project, UNIT_CASE_RING, UNIT_CASE_RING, 0, 0, -34, -2, HALF_W * 1.01, HALF_H * 1.01, HALF_W, HALF_H, CASE_RGB, 0.14, 0.16, 0.45, 0.85);
    const caseTop = drawFrustumBand(project, UNIT_CASE_RING, UNIT_CASE_RING, 0, 0, -2, 6, HALF_W, HALF_H, HALF_W * 0.985, HALF_H * 0.985, [28, 32, 42], 0.9, 0.34, 0.82, 1.08);
    fillPoly(caseTop, "#181c25");

    // 3. Recessed blank matte switch deck
    const deckPts = UNIT_CASE_RING.map((p) => project(p.x * INNER_W, p.y * INNER_H, 6.2));
    const opp = deckPts[Math.floor(deckPts.length / 2)];
    const dGrad = ctx.createLinearGradient(deckPts[0].x, deckPts[0].y, opp.x, opp.y);
    dGrad.addColorStop(0, "#090b10");
    dGrad.addColorStop(1, "#121620");
    fillPoly(deckPts, dGrad);

    // Painter-sort keys from back-top corner -> front-bottom corner (in-place, zero allocation!)
    sortedKeys.sort((a, b) => {
      const pa = project((a.col - (COLS - 1) / 2) * PITCH, (a.row - (ROWS - 1) / 2) * PITCH, 0);
      const pb = project((b.col - (COLS - 1) / 2) * PITCH, (b.row - (ROWS - 1) / 2) * PITCH, 0);
      return pa.y - pb.y;
    });

    for (const ks of sortedKeys) {
      const kx = (ks.col - (COLS - 1) / 2) * PITCH;
      const ky = (ks.row - (ROWS - 1) / 2) * PITCH;

      const colorMix = clamp(ks.reveal, 0, 1);
      const logoAlpha = clamp((ks.reveal - 0.18) / 0.62, 0, 1);
      const popScale = 1;
      const heightFactor = 0.72 + 0.28 * clamp(ks.reveal, -0.1, 1.12);
      const isLit = hoveredIdx === ks.idx || (colorMix > 0.2 && lockedIdx === ks.idx);
      const baseRgb = [
        lerp(BLACK_KEY_RGB[0], ks.rgb[0], colorMix),
        lerp(BLACK_KEY_RGB[1], ks.rgb[1], colorMix),
        lerp(BLACK_KEY_RGB[2], ks.rgb[2], colorMix),
      ];
      const boostAmt = isLit ? lerp(20, 32, colorMix) : 0;
      const rgbBoost = boostAmt > 0
        ? [Math.min(255, baseRgb[0] + boostAmt), Math.min(255, baseRgb[1] + boostAmt), Math.min(255, baseRgb[2] + boostAmt)]
        : baseRgb;

      // Key height: sleek blank black keycap on hero -> pops taller & bulging on scroll!
      const keyHeight = 40 * heightFactor;
      const zTravel = ks.press * 17;
      const zBase = 6.5 - Math.min(zTravel * 0.4, 3);
      const zMid = zBase + Math.max(2, keyHeight * 0.84 - zTravel * 0.55);
      const zTop = zBase + Math.max(3, keyHeight - zTravel * 0.65);

      // Soft ambient occlusion contact shadow on the dark switch deck
      const sPts = KEY_BOT_RING.map((p) => project(kx + p.x * popScale * 1.05 + 3, ky + p.y * popScale * 1.05 + 4, 6.3));
      fillPoly(sPts, `rgba(0,0,0,${(0.55 + 0.12 * (1 - colorMix)).toFixed(2)})`);

      // Subtle underglow when hovering or pressing a key (cool white on portrait keys, tech color once revealed!)
      if (ks.glow > 0.04) {
        const gc = project(kx, ky, 7);
        const gg = ctx.createRadialGradient(gc.x, gc.y, 8 * cam.scale, gc.x, gc.y, 48 * cam.scale);
        const gr = Math.round(lerp(200, ks.rgb[0], colorMix));
        const ggr = Math.round(lerp(220, ks.rgb[1], colorMix));
        const gb = Math.round(lerp(255, ks.rgb[2], colorMix));
        const ga = ks.glow * lerp(0.45, 0.72, colorMix);
        gg.addColorStop(0, `rgba(${gr},${ggr},${gb},${ga.toFixed(2)})`);
        gg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = gg;
        ctx.beginPath();
        ctx.arc(gc.x, gc.y, 48 * cam.scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Lower steep bulging skirt (wide bottom -> tapered upper shoulder, bright vivid shading!)
      drawFrustumBand(project, KEY_BOT_RING, KEY_MID_RING, kx, ky, zBase, zMid, popScale, popScale, popScale, popScale, rgbBoost, 0.24, 0.18, 0.72, 1.12);

      // Smooth curved glossy upper bevel shoulder (catches bright studio specular rim light!)
      const topPts = drawFrustumBand(project, KEY_MID_RING, KEY_TOP_RING, kx, ky, zMid, zTop, popScale, popScale, popScale, popScale, rgbBoost, 0.88, 0.54, 1.05, 1.24);

      // Sculpted slightly domed top crown face (blank matte black -> vivid color on scroll!)
      const cTL = project(kx - 20 * popScale, ky - 20 * popScale, zTop);
      const cBR = project(kx + 20 * popScale, ky + 20 * popScale, zTop);
      const topGrad = ctx.createLinearGradient(cTL.x, cTL.y, cBR.x, cBR.y);
      topGrad.addColorStop(0, shadeColor(rgbBoost, 1.18, 0.16));
      topGrad.addColorStop(0.55, shadeColor(rgbBoost, 1.06, 0.05));
      topGrad.addColorStop(1, shadeColor(rgbBoost, 0.92, 0));
      fillPoly(topPts, topGrad);

      // Save full rounded keycap hull for accurate hover/click hit-testing on BOTH Hero & Tech Stack
      const portraitAlpha = 1 - colorMix;
      const pPts = portraitAlpha > 0.02
        ? KEY_PORTRAIT_RING.map((p) => project(kx + p.x * popScale, ky + p.y * popScale, zMid))
        : null;
      ks.hitPoly = pPts || topPts;

      // Cached portrait keycap tile (1 fast drawImage per key instead of clipping 960x640 + 2 gradients!)
      if (heroPortraitReady && ks.portraitSlice && portraitAlpha > 0.02) {
        const po = project(kx, ky, zMid);
        const pux = project(kx + 29 * popScale, ky, zMid);
        const pvy = project(kx, ky + 29 * popScale, zMid);
        ctx.save();
        ctx.transform((pux.x - po.x) / 29, (pux.y - po.y) / 29, (pvy.x - po.x) / 29, (pvy.y - po.y) / 29, po.x, po.y);
        ctx.globalAlpha = clamp(cam.opacity * portraitAlpha * 0.96, 0, 1);
        ctx.drawImage(ks.portraitSlice, -29, -29, 58, 58);
        ctx.restore();
      }

      // Subtle glossy rim stroke on crown edge (brightens on hover/press!)
      const rimAlpha = lerp(lerp(0.12, 0.44, ks.glow), isLit ? 0.36 : 0.16, colorMix);
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
      ctx.closePath();
      ctx.strokeStyle = `rgba(255,255,255,${rimAlpha.toFixed(2)})`;
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Perspective-mapped razor-sharp white brand logo fades in as each key pops into color!
      if (ks.logoImg && logoAlpha > 0.02) {
        const o = project(kx, ky, zTop + 0.4);
        const ux = project(kx + 20 * popScale, ky, zTop + 0.4);
        const vy = project(kx, ky + 20 * popScale, zTop + 0.4);
        ctx.save();
        ctx.transform((ux.x - o.x) / 20, (ux.y - o.y) / 20, (vy.x - o.x) / 20, (vy.y - o.y) / 20, o.x, o.y);
        ctx.globalAlpha = clamp(cam.opacity * logoAlpha, 0, 1);
        ctx.drawImage(ks.logoImg, -16, -16, 32, 32);
        ctx.restore();
      }
    }

    // Bongo Cat paws tap right ON TOP of the actual 3D keycaps!
    if (catActive && catAnchor) {
      const catSc = cam.scale * 0.92;
      const lk = keyStates[CAT_LEFT_KEY];
      const rk = keyStates[CAT_RIGHT_KEY];
      const lkx = (lk.col - (COLS - 1) / 2) * PITCH;
      const lky = (lk.row - (ROWS - 1) / 2) * PITCH;
      const rkx = (rk.col - (COLS - 1) / 2) * PITCH;
      const rky = (rk.row - (ROWS - 1) / 2) * PITCH;
      const leftTarget = project(lkx, lky, 44 - lk.press * 11);
      const rightTarget = project(rkx, rky, 44 - rk.press * 11);
      const leftShoulder = { x: catAnchor.x - 54 * catSc, y: catAnchor.y + 10 * catSc };
      const rightShoulder = { x: catAnchor.x + 54 * catSc, y: catAnchor.y + 18 * catSc };
      drawBongoCatPaw(leftShoulder, leftTarget, catSc, catAlpha, catLeftPress > 0.35, catLeftPress, true);
      drawBongoCatPaw(rightShoulder, rightTarget, catSc, catAlpha, catRightPress > 0.35, catRightPress, false);
    }

    // 4. Floating tilted 3D skill label along the top-left keyboard edge (just like the video!)
    const activeIdx = hoveredIdx >= 0 ? hoveredIdx : lockedIdx;
    if (activeIdx >= 0 && keysRevealed && cam.opacity > 0.55) {
      drawFloatingLabel(project, keyStates[activeIdx].tech, -HALF_W + 4, -HALF_H + 14);
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  };

  requestAnimationFrame(frame);
}

/* Real recorded keyboard switch samples (extracted from your recording!) */
const KEY_SOUND_URLS = [
  "assets/key-1.mp3",
  "assets/key-2.mp3",
  "assets/key-3.mp3",
  "assets/key-4.mp3",
  "assets/key-5.mp3",
];
const keySoundBuffers = [];
const keySoundEls = [];
let lastSampleIdx = -1;
let keyNoiseBuf = null;
let keySamplesLoading = false;

function ensureKeyAudio() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  return audioCtx;
}

function preloadKeySounds() {
  if (keySamplesLoading) return;
  keySamplesLoading = true;

  // Always prepare lightweight <audio> elements (works even on file:// with zero CORS errors)
  KEY_SOUND_URLS.forEach((url, i) => {
    const a = new Audio(url);
    a.preload = "auto";
    a.volume = 0.85;
    keySoundEls[i] = a;
  });

  // Unlock Web Audio eagerly on the very first tap/click/keypress anywhere on the page
  const unlock = () => {
    const c = ensureKeyAudio();
    if (c && c.state === "running") {
      window.removeEventListener("pointerdown", unlock, true);
      window.removeEventListener("keydown", unlock, true);
      window.removeEventListener("touchend", unlock, true);
    }
  };
  window.addEventListener("pointerdown", unlock, true);
  window.addEventListener("keydown", unlock, true);
  window.addEventListener("touchend", unlock, true);

  // Also fetch + decode into Web Audio buffers on http/https for 0ms polyphonic playback
  if (location.protocol === "file:") return;
  const ctx = (() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) audioCtx = new AudioCtx();
    return audioCtx;
  })();
  if (!ctx) return;

  KEY_SOUND_URLS.forEach(async (url) => {
    try {
      const res = await fetch(url);
      if (!res.ok) return;
      const arr = await res.arrayBuffer();
      const buf = await ctx.decodeAudioData(arr);
      keySoundBuffers.push(buf);
    } catch {
      // Fallback to <audio> elements or synth
    }
  });
}

function pickSampleIdx(len) {
  if (len <= 1) return 0;
  let pick = Math.floor(Math.random() * len);
  if (pick === lastSampleIdx) pick = (pick + 1) % len;
  lastSampleIdx = pick;
  return pick;
}

function playSynthFallback(ctx, idx) {
  if (!keyNoiseBuf) {
    const len = Math.floor(ctx.sampleRate * 0.08);
    keyNoiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = keyNoiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
  }
  const now = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = keyNoiseBuf;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1600 - Math.floor(idx / 6) * 80, now);
  filter.Q.setValueAtTime(1.5, now);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.3, now);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);
  src.connect(filter);
  filter.connect(g);
  g.connect(ctx.destination);
  src.start(now);
  src.stop(now + 0.036);
}

function fireSampleBuffer(ctx, idx) {
  const buf = keySoundBuffers[pickSampleIdx(keySoundBuffers.length)];
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const row = Math.floor(idx / 6);
  // Subtle real-keyboard variance across rows without distorting your recorded sound
  src.playbackRate.value = 1.03 - row * 0.02 + (Math.random() - 0.5) * 0.04;
  const g = ctx.createGain();
  g.gain.value = 0.88;
  src.connect(g);
  g.connect(ctx.destination);
  src.start(0);
}

function playKeyClick(idx = 12, fromGesture = true) {
  if (!soundEnabled) return;
  try {
    const ctx = ensureKeyAudio();

    // 1. Primary: real decoded Web Audio sample (0ms latency, overlapping presses)
    if (ctx && keySoundBuffers.length > 0) {
      if (ctx.state === "running") {
        fireSampleBuffer(ctx, idx);
        return;
      }
      // On an actual click/keypress while AudioContext is still waking up, wait so the 1st key never drops!
      // (Never queue stale hover sounds before user activation or they'd all blast at once later.)
      if (fromGesture) {
        ctx.resume().then(() => {
          if (soundEnabled && keySoundBuffers.length > 0) fireSampleBuffer(ctx, idx);
        }).catch(() => {});
      }
      return;
    }

    // 2. Fallback: HTMLAudioElement (works on file:// or while Web Audio buffers finish decoding)
    if (keySoundEls.length > 0 && (fromGesture || !ctx || ctx.state === "running")) {
      const base = keySoundEls[pickSampleIdx(keySoundEls.length)];
      const clone = base.cloneNode();
      clone.volume = 0.82;
      clone.play().catch(() => {});
      return;
    }

    // 3. Final safety fallback
    if (ctx && (fromGesture || ctx.state === "running")) playSynthFallback(ctx, idx);
  } catch {
    // Ignore audio errors
  }
}

function initSoundToggle() {
  const btn = document.getElementById("sound-toggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    btn.setAttribute("aria-pressed", String(soundEnabled));
    if (soundEnabled) playKeyClick(12, true);
  });
}

/* Navbar & Mobile Drawer */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const toggleBtn = document.getElementById("nav-toggle");
  const nav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const onScroll = () => { if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 24); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  if (!toggleBtn || !nav) return;
  const setOpen = (open) => {
    toggleBtn.classList.toggle("open", open);
    nav.classList.toggle("open", open);
    toggleBtn.setAttribute("aria-expanded", String(open));
  };
  toggleBtn.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  navLinks.forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

/* Active Section Tracking */
function initActiveSectionTracking() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!visible.length) return;
      const id = visible[0].target.id;
      navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${id}`));
    },
    { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
  );
  sections.forEach((s) => observer.observe(s));
}

/* Entrance Reveal Animations */
function initRevealAnimations() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  els.forEach((el) => observer.observe(el));
}

/* Copy Email */
function initCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  const emailText = document.getElementById("contact-email-text");
  if (!btn || !emailText) return;
  btn.addEventListener("click", async () => {
    const email = emailText.textContent.trim();
    try { await navigator.clipboard.writeText(email); }
    catch {
      const tmp = document.createElement("textarea");
      tmp.value = email; tmp.style.position = "fixed"; tmp.style.left = "-9999px";
      document.body.appendChild(tmp); tmp.select(); document.execCommand("copy"); document.body.removeChild(tmp);
    }
    btn.textContent = "Copied!";
    btn.classList.add("copied");
    setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("copied"); }, 2200);
  });
}

/* Honest Static-Site Contact Form Validation */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const statusBox = document.getElementById("form-status");
  if (!form || !nameInput || !emailInput || !messageInput || !statusBox) return;

  const setError = (input, id, msg) => {
    const el = document.getElementById(id);
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (el) el.textContent = msg;
  };
  const checkName = () => {
    const v = nameInput.value.trim();
    if (!v) return setError(nameInput, "name-error", "Please enter your name."), false;
    if (v.length < 2) return setError(nameInput, "name-error", "At least 2 characters."), false;
    return setError(nameInput, "name-error", ""), true;
  };
  const checkEmail = () => {
    const v = emailInput.value.trim();
    if (!v) return setError(emailInput, "email-error", "Please enter your email."), false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return setError(emailInput, "email-error", "Please enter a valid email."), false;
    return setError(emailInput, "email-error", ""), true;
  };
  const checkMessage = () => {
    const v = messageInput.value.trim();
    if (!v) return setError(messageInput, "message-error", "Please enter a message."), false;
    if (v.length < 10) return setError(messageInput, "message-error", "At least 10 characters."), false;
    return setError(messageInput, "message-error", ""), true;
  };

  nameInput.addEventListener("blur", checkName);
  emailInput.addEventListener("blur", checkEmail);
  messageInput.addEventListener("blur", checkMessage);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = [checkName(), checkEmail(), checkMessage()].every(Boolean);
    if (!ok) {
      statusBox.hidden = true;
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Samarth,\n\n${message}\n\nBest,\n${name}\n(${email})`);
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    statusBox.textContent = "";
    const p1 = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = "Validation passed — message not sent yet.";
    p1.appendChild(strong);
    const p2 = document.createElement("p");
    p2.textContent = "Since this portfolio runs without a backend server, open your email app below to send the pre-filled message.";
    const link = document.createElement("a");
    link.className = "mailto-link";
    link.href = mailtoUrl;
    link.textContent = "Open in Email App →";
    statusBox.appendChild(p1);
    statusBox.appendChild(p2);
    statusBox.appendChild(link);
    statusBox.hidden = false;
  });
}

/* =========================================================================
   5.5 HELLO WORLD PIXEL BRICK-BREAKER GAME
   Pure black minimalist Breakout with exact 5x7 HELLO / WORLD pixel bricks,
   ghosted smashed bricks, smooth paddle physics, touch/mouse/keyboard,
   3 ball lives, subtle shatter chips, and zero CPU cost when off-screen!
========================================================================= */
function initBreakoutGame() {
  const canvas = document.getElementById("breakout-canvas");
  const livesEl = document.getElementById("game-lives");
  const hintEl = document.getElementById("game-hint");
  const endActionsEl = document.getElementById("game-end-actions");
  const statusEl = document.getElementById("game-status");
  const againBtn = document.getElementById("game-again-btn");
  if (!canvas || !livesEl || !againBtn) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const W = 960;
  const H = 520;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Exact 5x7 pixel font matching HELLO / WORLD reference
  const GLYPHS = {
    H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
    E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
    L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
    O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
    W: ["10001", "10001", "10001", "10001", "10101", "11011", "10001"],
    R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
    D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  };

  const WORDS = ["HELLO", "WORLD"];
  const BRICK_SIZE = 13;
  const BRICK_GAP = 3.2;
  const STEP = BRICK_SIZE + BRICK_GAP;
  const LETTER_GAP = 22;
  const WORD_GAP = 48;
  const PADDLE_W = 164;
  const PADDLE_H = 12;
  const PADDLE_Y = H - 30;
  const BALL_R = 8;
  const MAX_LIVES = 3;

  const lifeDots = Array.from(livesEl.querySelectorAll(".game-life"));

  let bricks = [];
  let totalBricks = 0;
  let brokenCount = 0;
  let lives = MAX_LIVES;
  let state = "ready"; // "ready" | "playing" | "lost" | "won"
  let paddleX = (W - PADDLE_W) / 2;
  let ballX = W / 2;
  let ballY = PADDLE_Y - BALL_R - 4;
  let ballVX = 0;
  let ballVY = 0;
  let particles = [];
  let trail = [];
  let inView = false;
  let rafId = 0;
  let lastTime = 0;
  const keysHeld = { left: false, right: false };

  const buildBricks = () => {
    bricks = [];
    const wordH = 7 * STEP - BRICK_GAP;
    const totalH = WORDS.length * wordH + (WORDS.length - 1) * WORD_GAP;
    const startY = 48;
    const letterW = 5 * STEP - BRICK_GAP;

    WORDS.forEach((word, wi) => {
      const totalW = word.length * letterW + (word.length - 1) * LETTER_GAP;
      const startX = (W - totalW) / 2;
      const wy = startY + wi * (wordH + WORD_GAP) + Math.max(0, (310 - totalH) * 0.25);
      for (let li = 0; li < word.length; li++) {
        const glyph = GLYPHS[word[li]];
        const lx = startX + li * (letterW + LETTER_GAP);
        for (let r = 0; r < glyph.length; r++) {
          for (let c = 0; c < glyph[r].length; c++) {
            if (glyph[r][c] === "1") {
              bricks.push({
                x: lx + c * STEP,
                y: wy + r * STEP,
                w: BRICK_SIZE,
                h: BRICK_SIZE,
                alive: true,
              });
            }
          }
        }
      }
    });
    totalBricks = bricks.length;
    brokenCount = 0;
  };

  const playGameTick = (freq, dur, vol) => {
    if (!soundEnabled) return;
    try {
      const c = ensureKeyAudio();
      if (!c || c.state !== "running") return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.65, now + dur);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(now);
      osc.stop(now + dur + 0.006);
    } catch {
      // Ignore audio errors
    }
  };

  const syncHud = () => {
    lifeDots.forEach((dot, i) => dot.classList.toggle("is-lost", i >= lives));
    livesEl.setAttribute("aria-label", `Remaining balls: ${lives}`);
    if (hintEl) hintEl.classList.toggle("is-hidden", state !== "ready");
    if (endActionsEl) endActionsEl.hidden = state !== "lost" && state !== "won";
    if (statusEl) {
      if (state === "lost") statusEl.textContent = "OUT OF BALLS";
      else if (state === "won") statusEl.textContent = "YOU BROKE IT. IT STILL SHIPS.";
    }
    breakoutPlaying = inView && state === "playing";
  };

  const resetBallOnPaddle = () => {
    ballX = paddleX + PADDLE_W / 2;
    ballY = PADDLE_Y - BALL_R - 4;
    ballVX = 0;
    ballVY = 0;
    trail = [];
  };

  const resetGame = () => {
    buildBricks();
    lives = MAX_LIVES;
    particles = [];
    paddleX = (W - PADDLE_W) / 2;
    state = "ready";
    resetBallOnPaddle();
    syncHud();
    draw();
  };

  const ensureLoop = () => {
    inView = true;
    if (!rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(loop);
    }
  };

  const launchBall = () => {
    if (state !== "ready") return;
    ensureKeyAudio();
    const speed = 390;
    const angle = (Math.random() * 0.55 - 0.275); // crisp slight angle left or right
    ballVX = Math.sin(angle) * speed;
    ballVY = -Math.cos(angle) * speed;
    state = "playing";
    ensureLoop();
    syncHud();
    playGameTick(360, 0.05, 0.055);
  };

  const spawnChips = (bx, by) => {
    if (particles.length > 90) return;
    for (let i = 0; i < 6; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 65 + Math.random() * 145;
      particles.push({
        x: bx,
        y: by,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life: 0,
        size: 2.5 + Math.random() * 2.5,
      });
    }
  };

  const movePaddleToClientX = (clientX) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    const lx = ((clientX - rect.left) / rect.width) * W;
    paddleX = clamp(lx - PADDLE_W / 2, 12, W - PADDLE_W - 12);
    if (state === "ready") resetBallOnPaddle();
  };

  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse" || e.buttons > 0) movePaddleToClientX(e.clientX);
  }, { passive: true });

  canvas.addEventListener("pointerdown", (e) => {
    movePaddleToClientX(e.clientX);
    if (state === "ready") launchBall();
    else if (state === "lost" || state === "won") resetGame();
  });

  againBtn.addEventListener("click", () => {
    resetGame();
    launchBall();
  });

  window.addEventListener("keydown", (e) => {
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (!inView) return;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      keysHeld.left = true;
      if (e.key === "ArrowLeft") e.preventDefault();
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      keysHeld.right = true;
      if (e.key === "ArrowRight") e.preventDefault();
    } else if (e.key === " " && (state === "ready" || state === "lost" || state === "won")) {
      e.preventDefault();
      if (state === "ready") launchBall();
      else { resetGame(); launchBall(); }
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keysHeld.left = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keysHeld.right = false;
  });

  const stepPhysics = (dt) => {
    // Keyboard steering
    const dir = (keysHeld.right ? 1 : 0) - (keysHeld.left ? 1 : 0);
    if (dir !== 0) {
      paddleX = clamp(paddleX + dir * 560 * dt, 12, W - PADDLE_W - 12);
      if (state === "ready") resetBallOnPaddle();
    }

    // Shatter particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt / 0.38;
      if (p.life >= 1) { particles.splice(i, 1); continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 260 * dt;
    }

    if (state !== "playing") return;

    // Gentle speed ramp as player clears more of HELLO WORLD
    const progress = totalBricks ? brokenCount / totalBricks : 0;
    const targetSpeed = 390 + progress * 155;
    const curSpeed = Math.hypot(ballVX, ballVY) || targetSpeed;
    if (Math.abs(curSpeed - targetSpeed) > 1) {
      const scale = targetSpeed / curSpeed;
      ballVX *= scale;
      ballVY *= scale;
    }

    // Sub-stepped ball movement prevents tunneling through thin pixel bricks
    const subSteps = 3;
    const subDt = dt / subSteps;

    for (let s = 0; s < subSteps; s++) {
      ballX += ballVX * subDt;
      ballY += ballVY * subDt;

      // Wall bounces
      if (ballX - BALL_R < 0) { ballX = BALL_R; ballVX = Math.abs(ballVX); playGameTick(220, 0.03, 0.03); }
      else if (ballX + BALL_R > W) { ballX = W - BALL_R; ballVX = -Math.abs(ballVX); playGameTick(220, 0.03, 0.03); }
      if (ballY - BALL_R < 0) { ballY = BALL_R; ballVY = Math.abs(ballVY); playGameTick(220, 0.03, 0.03); }

      // Paddle bounce with angle control
      if (
        ballVY > 0 &&
        ballY + BALL_R >= PADDLE_Y &&
        ballY - BALL_R <= PADDLE_Y + PADDLE_H &&
        ballX + BALL_R >= paddleX &&
        ballX - BALL_R <= paddleX + PADDLE_W
      ) {
        ballY = PADDLE_Y - BALL_R;
        const hit = clamp((ballX - (paddleX + PADDLE_W / 2)) / (PADDLE_W / 2), -1, 1);
        const angle = hit * 1.05; // up to ~60°
        const spd = Math.hypot(ballVX, ballVY) || targetSpeed;
        ballVX = Math.sin(angle) * spd;
        ballVY = -Math.abs(Math.cos(angle) * spd);
        playGameTick(310, 0.045, 0.05);
      }

      // Brick collisions (circle vs AABB)
      for (let i = 0; i < bricks.length; i++) {
        const b = bricks[i];
        if (!b.alive) continue;
        const nearestX = clamp(ballX, b.x, b.x + b.w);
        const nearestY = clamp(ballY, b.y, b.y + b.h);
        const dx = ballX - nearestX;
        const dy = ballY - nearestY;
        if (dx * dx + dy * dy <= BALL_R * BALL_R) {
          b.alive = false;
          brokenCount++;
          spawnChips(b.x + b.w / 2, b.y + b.h / 2);

          const overlapX = Math.min(Math.abs(ballX - b.x), Math.abs(ballX - (b.x + b.w)));
          const overlapY = Math.min(Math.abs(ballY - b.y), Math.abs(ballY - (b.y + b.h)));
          if (overlapX < overlapY) ballVX = -ballVX;
          else ballVY = -ballVY;

          playGameTick(460 + (brokenCount % 12) * 28, 0.04, 0.045);

          if (brokenCount >= totalBricks) {
            state = "won";
            ballVX = 0;
            ballVY = 0;
            syncHud();
          }
          break;
        }
      }

      if (state !== "playing") break;

      // Missed paddle (bottom out)
      if (ballY - BALL_R > H) {
        lives--;
        playGameTick(140, 0.14, 0.06);
        if (lives <= 0) {
          lives = 0;
          state = "lost";
          ballVX = 0;
          ballVY = 0;
        } else {
          state = "ready";
          resetBallOnPaddle();
        }
        syncHud();
        break;
      }
    }

    if (state === "playing") {
      trail.push({ x: ballX, y: ballY });
      if (trail.length > 7) trail.shift();
    }
  };

  const draw = () => {
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, W, H);

    // Ghosted dark bricks where letters were broken (matches reference screenshot!)
    ctx.fillStyle = "#161618";
    for (let i = 0; i < bricks.length; i++) {
      const b = bricks[i];
      if (!b.alive) ctx.fillRect(b.x, b.y, b.w, b.h);
    }

    // Crisp cream-white intact bricks spelling HELLO / WORLD
    ctx.fillStyle = "#eae7dc";
    for (let i = 0; i < bricks.length; i++) {
      const b = bricks[i];
      if (b.alive) ctx.fillRect(b.x, b.y, b.w, b.h);
    }

    // Subtle shatter chips
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      ctx.globalAlpha = 1 - p.life;
      ctx.fillStyle = "#eae7dc";
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }
    ctx.globalAlpha = 1;

    // Subtle fading ball trail
    if (state === "playing") {
      for (let i = 0; i < trail.length; i++) {
        const pt = trail[i];
        const frac = (i + 1) / (trail.length + 1);
        ctx.globalAlpha = frac * 0.2;
        ctx.fillStyle = "#ece9de";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, BALL_R * (0.45 + frac * 0.45), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // Ball (hidden once out of balls, matching reference!)
    if (state !== "lost") {
      ctx.fillStyle = "#ece9de";
      ctx.beginPath();
      ctx.arc(ballX, ballY, BALL_R, 0, Math.PI * 2);
      ctx.fill();
    }

    // Minimal rounded pill paddle (hidden once out of balls, matching reference!)
    if (state !== "lost") {
      ctx.fillStyle = "#e2dfd5";
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(paddleX, PADDLE_Y, PADDLE_W, PADDLE_H, PADDLE_H / 2);
      else ctx.rect(paddleX, PADDLE_Y, PADDLE_W, PADDLE_H);
      ctx.fill();
    }
  };

  const loop = (now) => {
    if (!inView) { rafId = 0; return; }
    const dt = lastTime ? Math.min(0.04, (now - lastTime) / 1000) : 0.016;
    lastTime = now;
    stepPhysics(dt);
    draw();
    rafId = requestAnimationFrame(loop);
  };

  const observer = new IntersectionObserver((entries) => {
    inView = entries.some((e) => e.isIntersecting);
    breakoutPlaying = inView && state === "playing";
    if (inView && !rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(loop);
    } else if (!inView) {
      keysHeld.left = false;
      keysHeld.right = false;
    }
  }, { threshold: 0.1 });
  observer.observe(canvas);

  resetGame();
}

/* =========================================================================
   SCROLL-LINKED WORD-BY-WORD TEXT REVEAL (APPLIED ACROSS SITE TEXT)
   Smoothly lights up words from dim (0.16) -> full brightness (1.0) on scroll!
   (Hero stays crisp on load; bottom-of-page guarantee ensures nothing gets stuck dim.)
========================================================================= */
function initScrollTextReveal() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const selector = [
    ".section-heading__title",
    ".section-heading__hint",
    ".exp-card__role",
    ".exp-card__company",
    ".exp-card__bullets li",
    ".project-card__title",
    ".project-card__desc",
    ".game-tagline",
    ".contact-card__title",
    ".contact-card__subtitle",
    ".contact-card__text",
    ".scroll-reveal-text",
  ].join(", ");

  const blocks = Array.from(document.querySelectorAll(selector))
    .filter((el) => !el.closest("#home"));
  if (!blocks.length) return;

  const entries = blocks.map((el) => {
    const words = [];
    const wrapNode = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        if (!text || !text.trim()) return;
        const frag = document.createDocumentFragment();
        const parts = text.split(/(\s+)/);
        for (const part of parts) {
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const span = document.createElement("span");
            span.className = "sr-word";
            span.textContent = part;
            span.style.opacity = "0.16";
            words.push({ el: span, op: 0.16 });
            frag.appendChild(span);
          }
        }
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        Array.from(node.childNodes).forEach(wrapNode);
      }
    };
    Array.from(el.childNodes).forEach(wrapNode);
    return { el, words };
  });

  let ticking = false;
  const FEATHER = 3.5;

  const update = () => {
    ticking = false;
    const vh = window.innerHeight || 1;
    const atBottom = window.scrollY + vh >= document.documentElement.scrollHeight - 40;
    for (const item of entries) {
      const rect = item.el.getBoundingClientRect();
      const total = item.words.length;
      if (!total) continue;
      // Finish cleanly by ~56% down the viewport (or 100% once at bottom of page!)
      const startY = vh * 0.92;
      const span = Math.max(rect.height + vh * 0.24, vh * 0.22);
      const progress = atBottom && rect.top < vh
        ? 1
        : clamp((startY - rect.top) / span, 0, 1);
      const edge = progress * (total + FEATHER);
      for (let i = 0; i < total; i++) {
        const w = item.words[i];
        const op = clamp((edge - i) / FEATHER, 0.16, 1);
        if (Math.abs(op - w.op) > 0.015) {
          w.op = op;
          w.el.style.opacity = op.toFixed(2);
        }
      }
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}
