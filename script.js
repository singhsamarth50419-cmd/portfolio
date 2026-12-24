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
  pop: 0,        // 0 = hidden inside blank board, 1 = full bulging height
  popTarget: 0,
  press: 0,      // 0 = resting, 1 = fully depressed
  pressTarget: 0,
  glow: 0,
  hitPoly: [],   // projected 2D polygon for exact pointer hit-testing
  logoImg: null,
}));

const hotkeyToIdx = new Map();
keyStates.forEach((k) => hotkeyToIdx.set(k.tech.hotkey.toUpperCase(), k.idx));

/* Pre-rasterize crisp white SVG logos to images for ultra-fast perspective drawing */
function loadKeyLogos() {
  for (const ks of keyStates) {
    const img = new Image();
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(ks.tech.svg);
    img.onload = () => { ks.logoImg = img; };
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initStarfield();
  loadKeyLogos();
  initA11yButtons();
  initKeyboardEngine();
  initPhysicalKeyboardSupport();
  initSoundToggle();
  initNavbar();
  initActiveSectionTracking();
  initRevealAnimations();
  initCopyEmail();
  initContactForm();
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
    b.addEventListener("click", () => triggerKeyPress(ks.idx));
    host.appendChild(b);
  });
}

/* 1. Drifting Starfield Canvas */
function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, stars = [];

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(140, Math.floor((w * h) / 10500));
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.35 + 0.3, a: Math.random() * 0.58 + 0.14,
      vx: (Math.random() - 0.5) * 0.05, vy: -(Math.random() * 0.09 + 0.02),
      phase: Math.random() * Math.PI * 2,
    }));
  };

  const draw = (t) => {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      if (!prefersReduced) {
        s.x += s.vx; s.y += s.vy;
        if (s.y < -4) s.y = h + 4;
        if (s.x < -4) s.x = w + 4;
        if (s.x > w + 4) s.x = -4;
      }
      const tw = prefersReduced ? 1 : 0.65 + 0.35 * Math.sin(t * 0.0017 + s.phase);
      ctx.globalAlpha = s.a * tw;
      ctx.fillStyle = s.r > 1.2 ? "#bfdbfe" : "#f1f5f9";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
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
  if (!reveal) {
    lockedIdx = -1;
    hoveredIdx = -1;
  }
}

function triggerKeyPress(idx) {
  const ks = keyStates[idx];
  if (!ks) return;
  if (!keysRevealed) setKeysRevealed(true);
  lockedIdx = idx;
  ks.pressTarget = 1;
  ks.glow = 1;
  playKeyClick();
  window.setTimeout(() => { ks.pressTarget = 0; }, 165);
}

/* Physical keyboard typing presses the exact matching 3D keycap! */
function initPhysicalKeyboardSupport() {
  const aliases = { B: "H", U: "F", I: "O", Y: "P", "+": "X", "=": "X" };
  window.addEventListener("keydown", (e) => {
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select" || e.metaKey || e.ctrlKey || e.altKey) return;
    const ch = e.key.toUpperCase();
    let idx = hotkeyToIdx.has(ch) ? hotkeyToIdx.get(ch) : hotkeyToIdx.get(aliases[ch]);
    if (idx === undefined && /^[0-9]$/.test(ch)) idx = Number(ch) % keyStates.length;
    if (idx !== undefined) triggerKeyPress(idx);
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

  // Pre-build smooth rounded rings (balanced 60-120fps speed + zero visible corner facets!)
  const UNIT_CASE_RING = makeRoundedRing(1, 1, 0.14, 8);
  const KEY_BOT_RING = makeRoundedRing(31.4, 31.4, 9.6, 6);
  const KEY_MID_RING = makeRoundedRing(27.0, 27.0, 8.6, 6);
  const KEY_TOP_RING = makeRoundedRing(22.2, 22.2, 7.6, 6);
  const CASE_RGB = [22, 25, 32];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth;
    vh = window.innerHeight;
    canvas.width = Math.floor(vw * dpr);
    canvas.height = Math.floor(vh * dpr);
  };
  resize();
  window.addEventListener("resize", resize);

  // Camera state (smoothly lerped between sections)
  const cam = { cx: vw * 0.68, cy: vh * 0.54, scale: 1.0, rx: 56, ry: -4, rz: -42, opacity: 0 };

  const getCamTarget = () => {
    const mobile = vw <= 860;
    const baseScale = mobile
      ? Math.min(vw / 560, 0.78)
      : Math.min(vw / 1180, vh / 780, 1.18);

    const keyframes = [
      { el: sections.home, s: { cx: mobile ? vw * 0.5 : vw * 0.68, cy: mobile ? vh * 0.76 : vh * 0.54, scale: baseScale * 0.94, rx: 57, ry: -4, rz: -42, opacity: mobile ? 0.42 : 0.62 } },
      { el: sections.stack, s: { cx: vw * 0.51, cy: mobile ? vh * 0.46 : vh * 0.51, scale: baseScale * 1.12, rx: 54, ry: -2, rz: -42, opacity: 1.0 } },
      { el: sections.exp, s: { cx: vw * 0.5, cy: vh * 0.52, scale: baseScale * 0.92, rx: 59, ry: 4, rz: 32, opacity: 0.28 } },
      { el: sections.projects, s: { cx: vw * 0.5, cy: vh * 0.34, scale: baseScale * 0.84, rx: 55, ry: -2, rz: -34, opacity: 0.22 } },
      { el: sections.contact, s: { cx: vw * 0.5, cy: vh * 0.62, scale: baseScale * 0.76, rx: 58, ry: 0, rz: -40, opacity: 0.14 } },
    ].filter((k) => k.el);

    const scrollY = window.scrollY;
    const scrollCenter = scrollY + vh * 0.48;

    // Trigger wave pop-out when entering Tech Stack (blank board -> bulging keys!)
    if (!prefersReduced && sections.stack) {
      const triggerY = sections.stack.offsetTop - vh * 0.62;
      const hideY = sections.stack.offsetTop - vh * 0.78;
      if (scrollY >= triggerY && !keysRevealed) setKeysRevealed(true);
      else if (scrollY <= hideY && keysRevealed) setKeysRevealed(false);
    }

    const anchors = keyframes.map((k) => ({
      y: k.el.offsetTop + Math.min(k.el.offsetHeight * 0.42, 360),
      s: k.s,
    }));

    if (scrollCenter <= anchors[0].y) return { ...anchors[0].s, interactive: false };
    const last = anchors[anchors.length - 1];
    if (scrollCenter >= last.y) return { ...last.s, interactive: false };

    let i = 0;
    for (; i < anchors.length - 1; i++) {
      if (scrollCenter >= anchors[i].y && scrollCenter <= anchors[i + 1].y) break;
    }
    const a = anchors[i], b = anchors[i + 1];
    const rawT = clamp((scrollCenter - a.y) / Math.max(1, b.y - a.y), 0, 1);
    const t = rawT * rawT * (3 - 2 * rawT);

    const interactive = Math.abs(scrollCenter - anchors[1].y) < vh * 0.56;
    return {
      cx: lerp(a.s.cx, b.s.cx, t),
      cy: lerp(a.s.cy, b.s.cy, t),
      scale: lerp(a.s.scale, b.s.scale, t),
      rx: lerp(a.s.rx, b.s.rx, t),
      ry: lerp(a.s.ry, b.s.ry, t),
      rz: lerp(a.s.rz, b.s.rz, t),
      opacity: lerp(a.s.opacity, b.s.opacity, t),
      interactive,
    };
  };

  if (prefersReduced) {
    setKeysRevealed(true);
    keyStates.forEach((ks) => { ks.pop = 1; ks.popTarget = 1; });
  }

  /* Pointer tracking (hit-test sculpted keycaps without ever blocking real links/buttons!) */
  let isCanvasInteractive = false;
  const isOverUI = (target) =>
    Boolean(target && target.closest && target.closest("a, button, input, textarea, label, form, .navbar, .glass-panel, .project-card"));

  window.addEventListener("pointermove", (e) => {
    mouseNX = (e.clientX / vw - 0.5) * 2;
    mouseNY = (e.clientY / vh - 0.5) * 2;
    if (!isCanvasInteractive || isOverUI(e.target)) {
      if (hoveredIdx !== -1) {
        hoveredIdx = -1;
        document.body.style.cursor = "";
      }
      return;
    }

    let found = -1;
    // Check front-to-back in reverse draw order
    for (let i = keyStates.length - 1; i >= 0; i--) {
      const ks = keyStates[i];
      if (ks.pop > 0.35 && ks.hitPoly.length > 2 && pointInPoly(e.clientX, e.clientY, ks.hitPoly)) {
        found = ks.idx;
        break;
      }
    }
    if (found !== hoveredIdx) {
      hoveredIdx = found;
      document.body.style.cursor = found >= 0 ? "pointer" : "";
    }
  }, { passive: true });

  window.addEventListener("pointerdown", (e) => {
    if (!isCanvasInteractive || isOverUI(e.target)) return;
    for (let i = keyStates.length - 1; i >= 0; i--) {
      const ks = keyStates[i];
      if (ks.pop > 0.35 && ks.hitPoly.length > 2 && pointInPoly(e.clientX, e.clientY, ks.hitPoly)) {
        triggerKeyPress(ks.idx);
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

    for (const q of quads) {
      const grad = ctx.createLinearGradient(
        (q.b0.x + q.b1.x) * 0.5, (q.b0.y + q.b1.y) * 0.5,
        (q.t0.x + q.t1.x) * 0.5, (q.t0.y + q.t1.y) * 0.5
      );
      const cBot = shadeColor(rgb, q.diff * aoBot, q.spec * 0.35);
      const cTop = shadeColor(rgb, q.diff * aoTop, q.spec);
      grad.addColorStop(0, cBot);
      grad.addColorStop(1, cTop);

      ctx.beginPath();
      ctx.moveTo(q.b0.x, q.b0.y);
      ctx.lineTo(q.b1.x, q.b1.y);
      ctx.lineTo(q.t1.x, q.t1.y);
      ctx.lineTo(q.t0.x, q.t0.y);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      // Match gradient on stroke for zero vertical facet striping & seamless glossy corners!
      ctx.strokeStyle = grad;
      ctx.lineWidth = 0.85;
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
  const HALF_W = (COLS * PITCH) / 2 + 17;
  const HALF_H = (ROWS * PITCH) / 2 + 17;
  const INNER_W = (COLS * PITCH) / 2 + 5;
  const INNER_H = (ROWS * PITCH) / 2 + 5;

  /* Elastic spring ease-out for pop-in wave */
  const easeOutBack = (t) => {
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };

  let lastTime = performance.now();

  const frame = (now) => {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    // Lerp camera smoothly toward active section
    const tgt = getCamTarget();
    const cf = prefersReduced ? 1 : 0.088;
    cam.cx = lerp(cam.cx, tgt.cx, cf);
    cam.cy = lerp(cam.cy, tgt.cy, cf);
    cam.scale = lerp(cam.scale, tgt.scale, cf);
    cam.rx = lerp(cam.rx, tgt.rx + (prefersReduced ? 0 : -mouseNY * 3.2), cf);
    cam.ry = lerp(cam.ry, tgt.ry + (prefersReduced ? 0 : mouseNX * 4.5), cf);
    cam.rz = lerp(cam.rz, tgt.rz, cf);
    cam.opacity = lerp(cam.opacity, tgt.opacity, cf);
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

    // 1. Tight chassis contact shadow directly under the slab footprint (no outer circle halo!)
    const baseFootprint = UNIT_CASE_RING.map((p) => project(p.x * HALF_W * 1.015 + 4, p.y * HALF_H * 1.015 + 8, -38));
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.85)";
    ctx.shadowBlur = 24;
    fillPoly(baseFootprint, "rgba(0,0,0,0.72)");
    ctx.restore();

    // 2. Chunky Matte-Black Anodized CNC Keyboard Chassis (rounded beveled frustum!)
    drawFrustumBand(project, UNIT_CASE_RING, UNIT_CASE_RING, 0, 0, -34, -2, HALF_W * 1.01, HALF_H * 1.01, HALF_W, HALF_H, CASE_RGB, 0.14, 0.16, 0.45, 0.85);
    const caseTop = drawFrustumBand(project, UNIT_CASE_RING, UNIT_CASE_RING, 0, 0, -2, 6, HALF_W, HALF_H, HALF_W * 0.985, HALF_H * 0.985, [28, 32, 42], 0.9, 0.34, 0.82, 1.08);
    fillPoly(caseTop, "#181c25");

    // 3. Recessed blank matte switch deck (looks like a clean sleek BLANK board before keys pop!)
    const deckRing = UNIT_CASE_RING.map((p) => ({ x: p.x * INNER_W, y: p.y * INNER_H }));
    const deckPts = deckRing.map((p) => project(p.x, p.y, 6.2));
    const dGrad = ctx.createLinearGradient(deckPts[0].x, deckPts[0].y, deckPts[14].x, deckPts[14].y);
    dGrad.addColorStop(0, "#090b10");
    dGrad.addColorStop(1, "#121620");
    fillPoly(deckPts, dGrad);

    // Animate each key's pop-in wave (row-by-row, left-to-right!) & press travel
    const elapsed = (now - revealStartTime);
    for (const ks of keyStates) {
      if (prefersReduced) {
        ks.pop = 1;
      } else if (keysRevealed) {
        const delay = ks.row * 165 + ks.col * 46;
        const raw = clamp((elapsed - delay) / 480, 0, 1);
        ks.pop = raw <= 0 ? 0 : easeOutBack(raw);
      } else {
        const delay = (23 - ks.idx) * 14;
        const raw = clamp((elapsed - delay) / 280, 0, 1);
        ks.pop = Math.max(0, lerp(ks.pop, 0, raw * 0.35 + (raw >= 1 ? 1 : 0)));
      }

      const hoverBoost = hoveredIdx === ks.idx ? 0.22 : 0;
      ks.press = lerp(ks.press, Math.max(ks.pressTarget, hoverBoost), Math.min(1, dt * 18));
      ks.glow = lerp(ks.glow, hoveredIdx === ks.idx ? 0.72 : 0, Math.min(1, dt * 10));
    }

    // Painter-sort keys from back-top corner -> front-bottom corner!
    const sorted = [...keyStates].sort((a, b) => {
      const pa = project((a.col - (COLS - 1) / 2) * PITCH, (a.row - (ROWS - 1) / 2) * PITCH, 0);
      const pb = project((b.col - (COLS - 1) / 2) * PITCH, (b.row - (ROWS - 1) / 2) * PITCH, 0);
      return pa.y - pb.y;
    });

    for (const ks of sorted) {
      const kx = (ks.col - (COLS - 1) / 2) * PITCH;
      const ky = (ks.row - (ROWS - 1) / 2) * PITCH;

      if (ks.pop <= 0.02) {
        ks.hitPoly = [];
        continue;
      }

      const popScale = clamp(ks.pop, 0, 1.08);
      const isLit = hoveredIdx === ks.idx || lockedIdx === ks.idx;
      const rgbBoost = isLit
        ? [Math.min(255, ks.rgb[0] + 32), Math.min(255, ks.rgb[1] + 32), Math.min(255, ks.rgb[2] + 32)]
        : ks.rgb;

      // Key height: tall, chunky, bulging sculpted keycap!
      const keyHeight = 40 * popScale;
      const zTravel = ks.press * 17;
      const zBase = 6.5 - Math.min(zTravel * 0.4, 3);
      const zMid = zBase + Math.max(2, keyHeight * 0.84 - zTravel * 0.55);
      const zTop = zBase + Math.max(3, keyHeight - zTravel * 0.65);

      // Soft ambient occlusion contact shadow on the dark switch deck
      const sPts = KEY_BOT_RING.map((p) => project(kx + p.x * popScale * 1.05 + 3, ky + p.y * popScale * 1.05 + 4, 6.3));
      fillPoly(sPts, `rgba(0,0,0,${(0.55 * clamp(ks.pop, 0, 1)).toFixed(2)})`);

      // Subtle underglow when hovering or pressing a key
      if (ks.glow > 0.04) {
        const gc = project(kx, ky, 7);
        const gg = ctx.createRadialGradient(gc.x, gc.y, 8 * cam.scale, gc.x, gc.y, 48 * cam.scale);
        gg.addColorStop(0, `rgba(${ks.rgb[0]},${ks.rgb[1]},${ks.rgb[2]},${(ks.glow * 0.72).toFixed(2)})`);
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

      // Sculpted slightly domed top crown face (bright vibrant colors + crisp white icons!)
      const cTL = project(kx - 20 * popScale, ky - 20 * popScale, zTop);
      const cBR = project(kx + 20 * popScale, ky + 20 * popScale, zTop);
      const topGrad = ctx.createLinearGradient(cTL.x, cTL.y, cBR.x, cBR.y);
      topGrad.addColorStop(0, shadeColor(rgbBoost, 1.18, 0.16));
      topGrad.addColorStop(0.55, shadeColor(rgbBoost, 1.06, 0.05));
      topGrad.addColorStop(1, shadeColor(rgbBoost, 0.92, 0));
      fillPoly(topPts, topGrad);

      // Save convex hit-test hull combining crown + upper skirt
      ks.hitPoly = topPts;

      // Subtle glossy rim stroke on crown edge
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
      ctx.closePath();
      ctx.strokeStyle = `rgba(255,255,255,${isLit ? 0.36 : 0.16})`;
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Perspective-mapped razor-sharp white brand logo centered on the 3D top cap!
      if (ks.logoImg && popScale > 0.25) {
        const o = project(kx, ky, zTop + 0.4);
        const ux = project(kx + 20 * popScale, ky, zTop + 0.4);
        const vy = project(kx, ky + 20 * popScale, zTop + 0.4);
        ctx.save();
        ctx.transform((ux.x - o.x) / 20, (ux.y - o.y) / 20, (vy.x - o.x) / 20, (vy.y - o.y) / 20, o.x, o.y);
        ctx.globalAlpha = clamp(cam.opacity * popScale, 0, 1);
        ctx.drawImage(ks.logoImg, -16, -16, 32, 32);
        ctx.restore();
      }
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

/* Web Audio synthesized mechanical switch click */
function playKeyClick() {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(245 + Math.random() * 40, now);
    osc.frequency.exponentialRampToValueAtTime(66, now + 0.055);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.062);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.068);

    const clickOsc = audioCtx.createOscillator();
    const clickGain = audioCtx.createGain();
    clickOsc.type = "sine";
    clickOsc.frequency.setValueAtTime(1650 + Math.random() * 250, now);
    clickOsc.frequency.exponentialRampToValueAtTime(650, now + 0.018);
    clickGain.gain.setValueAtTime(0.026, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
    clickOsc.connect(clickGain);
    clickGain.connect(audioCtx.destination);
    clickOsc.start(now);
    clickOsc.stop(now + 0.022);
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
    if (soundEnabled) playKeyClick();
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
