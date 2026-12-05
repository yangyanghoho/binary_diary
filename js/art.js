// 像素画生成器：同一天 + 同样的选择 = 同一幅画（160×100 像素）
export const W = 160, H = 100;

export const MOODS = [
  { id: "happy", name: "开心", emoji: "😊", color: "#ffc23d", tone: { h: 0, s: 1.18, l: 0.03 } },
  { id: "calm", name: "平静", emoji: "😌", color: "#4fd1b0", tone: { h: 16, s: 0.95, l: 0.01 } },
  { id: "hope", name: "期待", emoji: "✨", color: "#ff7eb6", tone: { h: -26, s: 1.2, l: 0.03 } },
  { id: "tired", name: "疲惫", emoji: "😪", color: "#a596d8", tone: { h: 38, s: 0.6, l: -0.03 } },
  { id: "sad", name: "低落", emoji: "😔", color: "#6c9be0", tone: { h: 52, s: 0.5, l: -0.05 } },
  { id: "angry", name: "烦躁", emoji: "😤", color: "#ff6b4a", tone: { h: -48, s: 1.22, l: 0 } },
];
export const TIMES = [
  { id: "dawn", name: "清晨", emoji: "🌅", sky: ["#6b7fe0", "#ffc4a6"], tint: "#ffb199", ta: 0.12, l: 0, s: 1 },
  { id: "day", name: "白天", emoji: "☀️", sky: ["#3f9cf2", "#c8eeff"], tint: null, ta: 0, l: 0, s: 1 },
  { id: "dusk", name: "黄昏", emoji: "🌇", sky: ["#3b2b72", "#ff9363"], tint: "#ff7a45", ta: 0.2, l: -0.05, s: 1 },
  { id: "night", name: "夜晚", emoji: "🌙", sky: ["#060a22", "#28336f"], tint: "#1c2a72", ta: 0.5, l: -0.2, s: 0.75 },
];
export const WEATHERS = [
  { id: "clear", name: "晴", emoji: "☀️" },
  { id: "cloudy", name: "多云", emoji: "⛅" },
  { id: "rain", name: "雨", emoji: "🌧️" },
  { id: "snow", name: "雪", emoji: "❄️" },
  { id: "fog", name: "雾", emoji: "🌫️" },
];
export const SCENES = [
  { id: "mountain", name: "山野", emoji: "⛰️" },
  { id: "sea", name: "海边", emoji: "🌊" },
  { id: "forest", name: "森林", emoji: "🌲" },
  { id: "lake", name: "湖泊", emoji: "🏞️" },
];

/* ---------- 精灵（贴纸） ---------- */
// 每个字符是一种颜色角色，"." 透明。anchor: bottom = 点击位置是底部中心；center = 中心
export const SPRITES = {
  tree: { name: "大树", anchor: "bottom", snowy: true, map: [
    "..lGGGl..", ".lGGGGGG.", "GGGgGGlGG", "GlGGGGGgG", "GGGGgGGGG", ".gGGGGGg.", "..ggGgg..", "....T....", "....T....", "...TTT..."] },
  pine: { name: "松树", anchor: "bottom", snowy: true, map: [
    "...P...", "..PPP..", "..pPP..", ".PPPPP.", "..PPp..", ".PpPPP.", "PPPPPPP", ".PPPpP.", "PPpPPPP", "PPPPPPp", "...T...", "...T..."] },
  flower: { name: "花丛", anchor: "bottom", cluster: [[-3, 0], [0, -1], [3, 0]], map: [".q.", "quq", ".q.", ".v.", "vv."] },
  house: { name: "小屋", anchor: "bottom", snowy: true, glow: { dx: -2, dy: -3, r: 8, c: "#ffd76a", s: 0.45, night: true }, map: [
    "....RRR....", "...RRRRR...", "..RRRRRRR..", ".RRRRRRRRR.", "RRRRRRRRRRR", ".WWWWWWWWW.", ".WYYWWWDDW.", ".WYYWWWDDW.", ".WWWWWWDDW.", ".wwwwwwDDw."] },
  tent: { name: "帐篷", anchor: "bottom", snowy: true, map: [
    ".....O.....", "....OOO....", "...OOdOO...", "..OOOdOOO..", ".OOOdddOOO.", "OOOOdddOOOO"] },
  fire: { name: "篝火", anchor: "bottom", fps: 6, glow: { dx: 0, dy: -3, r: 18, c: "#ff9a3c", s: 0.6, flicker: true }, frames: [
    ["...f...", "..fF...", "..FfF..", ".FFfFF.", "..FFF..", ".LLLLL.", "LL.L.LL"],
    ["....f..", "...Ff..", "..FfF..", ".FFfFF.", "..FfF..", ".LLLLL.", "LL.L.LL"],
    ["..f....", "..fF...", ".FFfF..", ".FfFFF.", "..FFF..", ".LLLLL.", "LL.L.LL"]] },
  cat: { name: "小猫", anchor: "bottom", map: [
    "K...K..", "KKKKK..", "KeKeK..", "KKNKK..", ".KKK...", "KKKKK.K", "KKKKK.K", "KKKKKK."] },
  person: { name: "小人", anchor: "bottom", map: [
    "..h..", ".hhh.", ".sss.", "..s..", ".ccc.", "ccccc", ".ccc.", ".b.b.", ".b.b."] },
  snowman: { name: "雪人", anchor: "bottom", map: [
    "..kkk..", ".kkkkk.", "..nnn..", ".nknkn.", ".nnoon.", "..nnn..", ".nnknn.", "nnnnnnn", "nnnknnn", ".nnnnn."] },
  boat: { name: "小船", anchor: "bottom", bob: 1, noShadow: true, map: [
    ".....m.....", ".....mS....", ".....mSS...", ".....mSSS..", ".....mSSSS.", "BBBBBBBBBBB", ".BBBBBBBBB."] },
  lighthouse: { name: "灯塔", anchor: "bottom", colors: { R: "#e04848" }, glow: { dx: 0, dy: -9, r: 10, c: "#fff1a0", s: 0.5, night: true, beam: true }, map: [
    ".kkk.", ".kyk.", ".kkk.", ".RRR.", ".WWW.", ".RRR.", ".WWW.", ".RRR.", ".WWW.", "RRRRR", "WWWWW"] },
  balloon: { name: "热气球", anchor: "center", bob: 1.5, noShadow: true, colors: { b: "#8a5a35" }, map: [
    ".AAAAA.", "AAaAAaA", "AAaAAaA", "AAaAAaA", ".AaAAa.", "..AAA..", "..b.b..", "..bbb..", "..bbb.."] },
  bird: { name: "飞鸟", anchor: "center", fps: 4, noShadow: true, hover: true, frames: [
    ["X...X", ".X.X.", "..X.."], [".....", "XX.XX", "..X.."]] },
  star: { name: "星星", anchor: "center", fps: 2, noShadow: true, glow: { dx: 0, dy: 0, r: 5, c: "#fff6c0", s: 0.4, night: true }, frames: [
    ["..Z..", "..Z..", "ZZZZZ", "..Z..", "..Z.."], [".....", ".z.z.", "..Z..", ".z.z.", "....."]] },
};
export const SPRITE_IDS = Object.keys(SPRITES);

const BASE = {
  G: "#4caf50", g: "#2f7d32", l: "#86d45e", T: "#7a4a2a", P: "#2f8a52", p: "#1e5e3a", W: "#f3e3c3", w: "#d6bf95",
  D: "#8a5a35", L: "#6b3e22", N: "#ff9aa8", s: "#f6c9a0", b: "#3a3550", S: "#fbfbfb", B: "#8a5a35", m: "#5a3a20",
  k: "#2b2b33", o: "#ff8a2b", n: "#ffffff", X: "#2b2b3a", v: "#3f8f3a", u: "#ffe066",
};
const EMIT = { F: "#ff7a1a", f: "#ffd34a", y: "#fff1a0", Z: "#fff6c0", z: "#d8cf9a" };
const VAR = {
  R: ["#d9534f", "#e07b39", "#4f7bd9", "#8e5cc4", "#3fae8a"],
  O: ["#ff8a3d", "#3dbcff", "#ffcf3d", "#ff5d7a", "#7ad15a"],
  K: ["#2b2b33", "#f0a050", "#f4f1ea", "#8a8a92"],
  h: ["#3a2a20", "#8a5a35", "#e0b050", "#2b2b33"],
  A: ["#ff5d7a", "#ffb13d", "#4fc3f7", "#9c6bff", "#4cd080"],
  q: ["#ff6b9a", "#ffd34a", "#ffffff", "#b388ff", "#ff8a3d"],
};

/* ---------- 工具 ---------- */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const bay = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
function mulberry32(a) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }
const rngOf = (s) => mulberry32(hashStr(s));
const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const HEX = new Map();
function hex(h) { if (typeof h !== "string") return h; let c = HEX.get(h); if (!c) { c = [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; HEX.set(h, c); } return c; }
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
function toHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60; }
  return [h, s, l];
}
function fromHsl(h, s, l) {
  h = (((h % 360) + 360) % 360) / 360;
  if (!s) return [l * 255, l * 255, l * 255];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = (t) => { t = (t + 1) % 1; return 255 * (t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p); };
  return [f(h + 1 / 3), f(h), f(h - 1 / 3)];
}
export function luminance(c) { c = hex(c); return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255; }

class Buf {
  constructor() { this.d = new Uint8ClampedArray(W * H * 4); }
  set(x, y, c, a = 1) {
    x = Math.floor(x); y = Math.floor(y);
    if (x < 0 || y < 0 || x >= W || y >= H || a <= 0) return;
    const d = this.d, i = (y * W + x) * 4;
    if (a >= 1) { d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; }
    else { d[i] += (c[0] - d[i]) * a; d[i + 1] += (c[1] - d[i + 1]) * a; d[i + 2] += (c[2] - d[i + 2]) * a; d[i + 3] = 255; }
  }
  add(x, y, c, a) {
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const d = this.d, i = (y * W + x) * 4;
    d[i] += c[0] * a; d[i + 1] += c[1] * a; d[i + 2] += c[2] * a;
  }
  get(x, y) { const i = (y * W + x) * 4; return [this.d[i], this.d[i + 1], this.d[i + 2], this.d[i + 3]]; }
  alpha(x, y) { return this.d[(y * W + x) * 4 + 3]; }
}

function noise1(rng, step) {
  const pts = Array.from({ length: Math.ceil(W / step) + 3 }, () => rng());
  return (i) => { const x = i / step, k = Math.floor(x), f = x - k, u = (1 - Math.cos(f * Math.PI)) / 2; return pts[k] * (1 - u) + pts[k + 1] * u; };
}
function ridge(rng, base, amp, sharp = 1) {
  const a = noise1(rng, 38), b = noise1(rng, 13), c = noise1(rng, 4);
  return Array.from({ length: W }, (_, x) => Math.round(base - amp * (Math.pow(a(x), sharp) * 0.68 + b(x) * 0.24 + c(x) * 0.08)));
}

/* ---------- 默认值（某天还没记录时） ---------- */
export function defaults(date, hour) {
  const r = rngOf("def" + date), month = +date.slice(5, 7);
  const winter = month === 12 || month <= 2;
  const pool = winter ? ["clear", "clear", "cloudy", "snow", "snow", "fog"] : ["clear", "clear", "clear", "cloudy", "cloudy", "rain", "fog"];
  const time = hour == null ? "day" : hour < 5 ? "night" : hour < 9 ? "dawn" : hour < 17 ? "day" : hour < 19 ? "dusk" : "night";
  return { mood: null, time, weather: pool[Math.floor(r() * pool.length)], scene: SCENES[Math.floor(r() * SCENES.length)].id, v: 0, s: [], note: "" };
}

/* ---------- 生成一幅画 ---------- */
export function createPainting(entry, date) {
  const e = { ...defaults(date), ...entry };
  const tm = TIMES.find((t) => t.id === e.time) || TIMES[1];
  const md = (MOODS.find((m) => m.id === e.mood) || { tone: { h: 0, s: 1, l: 0 } }).tone;
  const wx = e.weather, night = tm.id === "night", dark = night || tm.id === "dusk";

  // 统一的调色：心情 → 天气 → 时段
  const TC = new Map();
  const tone = (h, k = 1) => {
    const key = h + "|" + k;
    let c = TC.get(key);
    if (c) return c;
    let [hh, s, l] = toHsl(hex(h));
    hh += md.h * k; s = s * (1 + (md.s - 1) * k); l += md.l * k;
    if (wx === "rain") { s *= 0.72; l -= 0.07; } else if (wx === "fog") { s *= 0.7; l += 0.03; } else if (wx === "cloudy") s *= 0.85;
    s *= tm.s; l += tm.l;
    c = fromHsl(hh, clamp(s), clamp(l));
    if (tm.tint) c = mix(c, hex(tm.tint), tm.ta);
    TC.set(key, c);
    return c;
  };

  // 天空颜色
  const WMIX = { cloudy: ["#9aa6b8", "#2a3048", 0.3], rain: ["#6f7a8c", "#1a1f30", 0.5], snow: ["#d6dde8", "#2c3550", 0.35], fog: ["#c9cfd6", "#3a4058", 0.5] }[wx];
  const skyTone = (h) => { let c = hex(h); if (WMIX) c = mix(c, hex(night ? WMIX[1] : WMIX[0]), WMIX[2]); const [a, s, l] = toHsl(c); return fromHsl(a + md.h * 0.3, clamp(s * (1 + (md.s - 1) * 0.6)), clamp(l + md.l * 0.5)); };
  const skyTop = skyTone(tm.sky[0]), skyBot = skyTone(tm.sky[1]);

  const rng = rngOf(`${date}|${e.scene}|${e.v}`), rngSky = rngOf(`${date}|sky|${e.v}`);
  const HY = { mountain: 64, sea: 58, forest: 62, lake: 58 }[e.scene] || 62;
  const sky = new Buf(), land = new Buf(), water = new Uint8Array(W * H);

  // 1. 天空：抖动渐变
  for (let y = 0; y < H; y++) {
    const t = clamp(y / (HY + 4)), lv = t * 7, b = Math.floor(lv), f = lv - b;
    for (let x = 0; x < W; x++) {
      const k = (b + (f > bay(x, y) ? 1 : 0)) / 7;
      sky.set(x, y, mix(skyTop, skyBot, clamp(k)));
    }
  }
  // 2. 太阳 / 月亮
  const SUN = { dawn: [28, HY - 10, 7, "#ffd29a"], day: [118, 20, 6, "#fff3b0"], dusk: [126, HY - 4, 9, "#ff8a50"], night: [34, 20, 6, "#f4f1d8"] }[tm.id];
  const sunVis = wx === "clear" || wx === "cloudy" ? 1 : wx === "snow" ? 0.45 : 0;
  if (sunVis) {
    const [sx, sy, r, col] = SUN, c = hex(col);
    for (let y = sy - r - 6; y <= sy + r + 6; y++) for (let x = sx - r - 6; x <= sx + r + 6; x++) {
      const d = Math.hypot(x - sx, y - sy);
      if (night && d <= r && Math.hypot(x - sx - 3, y - sy + 2) < r - 0.5) continue; // 月牙
      if (d <= r) sky.set(x, y, c, sunVis);
      else if (d <= r + 6 && 0.4 * (1 - (d - r) / 6) * sunVis > bay(x, y) * 0.9) sky.set(x, y, mix(c, [255, 255, 255], 0.3), 0.35);
    }
  }
  // 3. 星星、云（动画层）
  const starN = wx === "rain" || wx === "fog" ? 0 : Math.round({ night: 70, dusk: 12, dawn: 5, day: 0 }[tm.id] * (wx === "cloudy" ? 0.35 : wx === "snow" ? 0.3 : 1));
  const stars = Array.from({ length: starN }, () => ({ x: Math.floor(rngSky() * W), y: Math.floor(rngSky() * (tm.id === "night" ? HY - 6 : 30)), ph: rngSky() * 6.28, b: 0.4 + rngSky() * 0.6 }));
  const CLOUD = { day: ["#ffffff", "#dfe8f5"], dawn: ["#ffe2d8", "#e9a9b8"], dusk: ["#ffb48a", "#b8648a"], night: ["#3a4370", "#262d55"] }[tm.id];
  const gray = wx === "rain" ? 0.5 : wx === "snow" ? 0.15 : 0;
  const cloudC = [mix(hex(CLOUD[0]), [122, 128, 144], gray), mix(hex(CLOUD[1]), [90, 96, 110], gray)];
  const clouds = Array.from({ length: { clear: 2, cloudy: 6, rain: 7, snow: 5, fog: 3 }[wx] }, () => {
    const w = 14 + Math.floor(rngSky() * 22), base = 8 + Math.floor(rngSky() * (HY - 26)), px = [];
    const nb = 3 + Math.floor(rngSky() * 3);
    const blobs = Array.from({ length: nb }, (_, i) => ({ x: (i + 0.5) * (w / nb), r: 3 + rngSky() * 5 }));
    for (let y = -12; y <= 0; y++) for (let x = -4; x < w + 4; x++) {
      if (blobs.some((b) => Math.hypot(x - b.x, y) <= b.r)) px.push([x, y, y > -2 ? 1 : 0]);
    }
    return { x: rngSky() * (W + 40), y: base, sp: 0.5 + rngSky() * 1.2, w, px };
  });

  // 4. 地形
  const far = mix(skyBot, tone("#6c7fc0"), 0.5), snowC = tone("#ffffff");
  const fillRidge = (rd, colAt, until = H) => { for (let x = 0; x < W; x++) for (let y = Math.max(0, rd[x]); y < until; y++) land.set(x, y, colAt(x, y, y - rd[x])); };
  const lit = (c, d, k = 0.16) => (d === 0 ? mix(c, [255, 255, 255], k) : c);
  const pineAt = (x0, top, h, c, cl) => {
    const hw = Math.max(1, Math.round(h * 0.4));
    for (let dy = 0; dy <= h; dy++) {
      const w = Math.round((dy / h) * hw);
      for (let dx = -w; dx <= w; dx++) land.set(x0 + dx, top + dy, (wx === "snow" && dy < 2) ? snowC : dx === -w ? cl : c);
    }
  };
  const ground = (rd) => {
    const g = tone("#5dbb4a"), gd = tone("#3f8f3a"), gl = tone("#8fd46a");
    const s1 = tone("#eef3fb"), s2 = tone("#c9d6ee");
    fillRidge(rd, (x, y, d) => {
      const r = rng();
      if (wx === "snow") return d === 0 ? snowC : r < 0.14 ? s2 : s1;
      return d === 0 ? gl : r < 0.12 ? gd : r < 0.17 ? gl : g;
    });
  };
  const mountains = (base, amp, until) => {
    const rd = ridge(rng, base, amp, 1.5), top = Math.min(...rd), cap = top + (base - top) * (wx === "snow" ? 0.5 : 0.26);
    const nz = noise1(rng, 3);
    fillRidge(rd, (x, y, d) => (y < cap + nz(x) * 3 ? mix(far, snowC, 0.75) : lit(far, d, 0.1)), until);
    return rd;
  };
  let sandTop = null;
  if (e.scene === "mountain") {
    mountains(HY - 2, 46);
    const mid = ridge(rng, HY + 6, 16), mc = mix(skyBot, tone("#4f8a6a"), 0.8);
    fillRidge(mid, (x, y, d) => lit(mc, d));
    const near = ridge(rng, HY + 16, 8), nc = tone("#4f9f4f");
    fillRidge(near, (x, y, d) => lit(nc, d));
    const pc = tone("#2f7d4f"), pl = tone("#3f9a5f");
    for (let i = 0; i < 10; i++) { const x = Math.floor(rng() * W); pineAt(x, near[x] - 5 - Math.floor(rng() * 4), 6 + Math.floor(rng() * 3), pc, pl); }
    ground(ridge(rng, 88, 4));
  } else if (e.scene === "forest") {
    mountains(HY, 28);
    for (let i = 0; i < 3; i++) {
      const rd = ridge(rng, HY + 4 + i * 8, 6), k = (2 - i) * 0.25;
      const hc = mix(tone("#3f8f55"), skyBot, k), pc = mix(tone("#2a7a4a"), skyBot, k), pl = mix(tone("#3f9a5f"), skyBot, k);
      fillRidge(rd, (x, y, d) => lit(hc, d));
      for (let x = Math.floor(rng() * 3); x < W; x += 2 + Math.floor(rng() * 4)) {
        const h = 5 + Math.floor(rng() * 6) + i * 3;
        pineAt(x, rd[x] - h + 2, h, pc, pl);
      }
    }
    ground(ridge(rng, 90, 3));
  } else if (e.scene === "sea") {
    const isl = ridge(rng, HY, 9), mask = noise1(rng, 30);
    for (let x = 0; x < W; x++) if (mask(x) > 0.58) for (let y = isl[x]; y < HY; y++) land.set(x, y, lit(far, y - isl[x], 0.1));
    const wt = mix(skyBot, tone("#3a9be0"), 0.55), wb = tone("#1d5fb0");
    sandTop = Array.from({ length: W }, (_, x) => Math.round(86 + Math.sin(x * 0.045 + rng() * 0.01) * 3 + (x / W) * 5));
    for (let y = HY; y < H; y++) {
      const t = (y - HY) / (H - HY), lv = t * 5, b = Math.floor(lv), f = lv - b;
      for (let x = 0; x < W; x++) {
        if (y >= sandTop[x]) continue;
        const k = (b + (f > bay(x, y) ? 1 : 0)) / 5;
        land.set(x, y, y === HY ? mix(skyBot, [255, 255, 255], 0.25) : mix(wt, wb, clamp(k)));
        water[y * W + x] = 1;
      }
    }
    if (sunVis) {
      const [sx, , , col] = SUN, c = hex(col);
      for (let y = HY + 1; y < H; y++) { const sp = 1 + (y - HY) * 0.35; for (let x = Math.floor(sx - sp); x <= sx + sp; x++) if (water[y * W + x] && rng() < 0.45 * sunVis) land.set(x, y, c, 0.55); }
    }
    const sd = tone("#f2d49b"), sdd = tone("#d9b77a"), wet = tone("#c9a46a");
    fillRidge(sandTop, (x, y, d) => (d < 2 ? wet : rng() < 0.1 ? sdd : sd));
  } else {
    // lake
    const LT = 68;
    mountains(HY + 4, 38, LT);
    const mid = ridge(rng, LT, 10), mc = mix(skyBot, tone("#4f8a6a"), 0.75);
    fillRidge(mid, (x, y, d) => lit(mc, d), LT);
    const shore = ridge(rng, 88, 4);
    const wc = tone("#2f7fc8");
    for (let y = LT; y < H; y++) for (let x = 0; x < W; x++) {
      if (y >= shore[x]) continue;
      const sy = 2 * LT - y - 1;
      const src = sy >= 0 ? (land.alpha(x, sy) ? land.get(x, sy) : sky.get(x, sy)) : skyTop;
      land.set(x, y, mix(mix(src, wc, 0.35), [0, 0, 0], 0.12 + (y - LT) * 0.006));
      water[y * W + x] = 1;
    }
    for (let x = 0; x < W; x++) land.set(x, LT, mix(skyBot, [255, 255, 255], 0.2), 0.6);
    ground(shore);
  }
  // 水面闪光点 / 浪花
  const shimmer = [];
  for (let i = 0; i < 400 && shimmer.length < 70; i++) { const x = Math.floor(rng() * W), y = Math.floor(rng() * H); if (water[y * W + x]) shimmer.push({ x, y, ph: rng() * 6.28, w: 1 + Math.floor(rng() * 3) }); }
  const shimC = mix(skyBot, [255, 255, 255], 0.45);

  // 5. 天气粒子
  const parts = Array.from({ length: wx === "rain" ? 90 : wx === "snow" ? 75 : 0 }, () => ({ x: rngSky() * W, y: rngSky() * H, s: 0.6 + rngSky() * 0.8, ph: rngSky() * 6.28 }));
  const fogC = hex({ day: "#e6eaee", dawn: "#f0dada", dusk: "#e8b8a8", night: "#4a5070" }[tm.id]);
  const glowK = { night: 1, dusk: 0.7, dawn: 0.3, day: 0 }[tm.id];

  // 6. 贴纸
  const stickers = (e.s || []).filter((s) => SPRITES[s[0]]).map((s, i) => ({ type: s[0], x: s[1], y: s[2], seed: s[3] || 0, i }));
  const sorted = [...stickers].sort((a, b) => a.y - b.y || a.i - b.i);
  const coat = (MOODS.find((m) => m.id === e.mood) || { color: "#ff7a59" }).color;
  const colorOf = (ch, def, seed) => {
    if (def.colors && def.colors[ch]) return tone(def.colors[ch]);
    if (EMIT[ch]) return hex(EMIT[ch]);
    switch (ch) {
      case "Y": return dark ? hex("#ffd76a") : tone("#a9dcff");
      case "e": return night ? hex("#a8ff7a") : tone("#2b2b33");
      case "c": return tone(coat, 0);
      case "d": return mix(tone(VAR.O[seed % 5]), [0, 0, 0], 0.3);
      case "a": return tone(VAR.A[(seed + 2) % 5]);
      default: return VAR[ch] ? tone(VAR[ch][seed % VAR[ch].length]) : tone(BASE[ch] || "#ff00ff");
    }
  };
  const box = (s) => {
    const def = SPRITES[s.type], m = def.frames ? def.frames[0] : def.map, w = m[0].length, h = m.length;
    const ox = s.x - Math.floor(w / 2), oy = def.anchor === "bottom" ? s.y - h + 1 : s.y - Math.floor(h / 2);
    return { ox, oy, w, h };
  };
  const drawMap = (buf, map, ox, oy, def, seed) => {
    const top = new Array(map[0].length).fill(true);
    for (let r = 0; r < map.length; r++) for (let c = 0; c < map[r].length; c++) {
      const ch = map[r][c];
      if (ch === ".") continue;
      let col = colorOf(ch, def, seed);
      if (def.snowy && wx === "snow" && top[c]) col = snowC;
      top[c] = false;
      buf.set(ox + c, oy + r, col);
    }
  };
  const drawSticker = (buf, s, t) => {
    const def = SPRITES[s.type];
    let { ox, oy, w, h } = box(s);
    if (def.bob) oy += Math.round(Math.sin(t * 1.6 + s.seed) * def.bob);
    if (def.hover) ox += Math.round(Math.sin(t * 0.7 + s.seed) * 3);
    if (!def.noShadow) for (let x = ox; x < ox + w; x++) buf.set(x, s.y + 1, [0, 0, 0], 0.18);
    const map = def.frames ? def.frames[Math.floor(t * def.fps + s.seed) % def.frames.length] : def.map;
    if (def.cluster) def.cluster.forEach(([dx, dy], k) => drawMap(buf, map, ox + dx, oy + dy, def, s.seed + k));
    else drawMap(buf, map, ox, oy, def, s.seed);
  };
  const glows = (buf, t) => {
    for (const s of stickers) {
      const g = SPRITES[s.type].glow; if (!g) continue;
      let k = g.night ? glowK : Math.max(0.15, glowK);
      if (!k) continue;
      if (g.flicker) k *= 0.82 + 0.18 * Math.sin(t * 9 + s.seed) * Math.sin(t * 5.3);
      const cx = s.x + g.dx, cy = s.y + g.dy, c = hex(g.c);
      for (let y = cy - g.r; y <= cy + g.r; y++) for (let x = cx - g.r; x <= cx + g.r; x++) {
        const d = Math.hypot(x - cx, y - cy) / g.r; if (d >= 1) continue;
        const a = (1 - d) * (1 - d) * g.s * k, q = Math.floor(a * 6 + bay(x, y)) / 6; // 量化，保留像素感
        if (q > 0) buf.add(x, y, c, q);
      }
      if (g.beam && night) {
        const ph = t * 0.8 + s.seed, ang = (Math.cos(ph) > 0 ? 0 : Math.PI) - 0.12 + Math.sin(ph) * 0.25; // 左右来回扫，略向上
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          const dx = x - cx, dy = y - cy, dist = Math.hypot(dx, dy); if (dist < 3 || dist > 90) continue;
          let da = Math.abs(Math.atan2(dy, dx) - ang); if (da > Math.PI) da = 2 * Math.PI - da;
          if (da < 0.09) buf.add(x, y, c, Math.floor((0.22 * (1 - dist / 90)) * 5 + bay(x, y)) / 5);
        }
      }
    }
  };

  /* ---------- 每帧 ---------- */
  const out = new Buf();
  function render(t = 1.3) {
    out.d.set(sky.d);
    for (const s of stars) { const a = s.b * (0.55 + 0.45 * Math.sin(t * 2 + s.ph)); out.set(s.x, s.y, [255, 250, 225], a); }
    for (const c of clouds) {
      const cx = Math.floor(((c.x + t * c.sp) % (W + 50)) - 40);
      for (const [x, y, sh] of c.px) out.set(cx + x, c.y + y, cloudC[sh], wx === "fog" ? 0.7 : 1);
    }
    const L = land.d, O = out.d;
    for (let i = 0; i < L.length; i += 4) if (L[i + 3]) { O[i] = L[i]; O[i + 1] = L[i + 1]; O[i + 2] = L[i + 2]; }
    for (const s of shimmer) if (Math.sin(t * 2.2 + s.ph) > 0.55) for (let k = 0; k < s.w; k++) if (water[s.y * W + s.x + k]) out.set(s.x + k, s.y, shimC, 0.7);
    if (sandTop) for (let x = 0; x < W; x++) { const v = Math.sin(t * 1.3 + x * 0.12); if (v > -0.3) out.set(x, sandTop[x] - 1 - (v > 0.5 ? 1 : 0), [255, 255, 255], 0.75); }
    for (const s of sorted) drawSticker(out, s, t);
    glows(out, t);
    if (wx === "rain") { const rc = mix(skyBot, [220, 235, 255], 0.6); for (const p of parts) { const x = Math.floor((p.x - t * 18 * p.s + W * 10) % W), y = Math.floor((p.y + t * 70 * p.s) % H); out.set(x, y, rc, 0.7); out.set(x - 1, y + 1, rc, 0.5); out.set(x - 1, y + 2, rc, 0.3); } }
    if (wx === "snow") for (const p of parts) { const x = Math.floor((p.x + Math.sin(t * 1.2 + p.ph) * 3 + W) % W), y = Math.floor((p.y + t * 9 * p.s) % H); out.set(x, y, [255, 255, 255], 0.9); if (p.s > 1.2) out.set(x + 1, y, [255, 255, 255], 0.5); }
    if (wx === "fog") for (let y = HY - 16; y < H; y++) for (let x = 0; x < W; x++) {
      const a = 0.42 * clamp((y - (HY - 16)) / 26) * (0.6 + 0.4 * Math.sin(x * 0.07 + t * 0.4 + y * 0.18));
      const q = Math.floor(a * 5 + bay(x, y)) / 5; if (q > 0) out.set(x, y, fogC, q);
    }
    return out.d;
  }
  function hit(x, y) {
    for (let k = sorted.length - 1; k >= 0; k--) {
      const s = sorted[k], b = box(s), pad = 2;
      if (x >= b.ox - pad && x < b.ox + b.w + pad && y >= b.oy - pad && y < b.oy + b.h + pad) return s.i;
    }
    return -1;
  }
  return { render, hit, skyTop, skyBot, horizon: HY };
}

/* ---------- 贴纸预览 ---------- */
export function spritePixels(type) {
  const def = SPRITES[type], map = def.frames ? def.frames[0] : def.map;
  // 按白天配色画在透明画布上
  const w = map[0].length + (def.cluster ? 6 : 0), h = map.length + (def.cluster ? 1 : 0);
  const data = new Uint8ClampedArray(w * h * 4);
  const pal = createPreviewPalette();
  const put = (m, ox, oy, seed) => m.forEach((row, r) => [...row].forEach((ch, c) => {
    if (ch === ".") return;
    const col = (def.colors && def.colors[ch] && hex(def.colors[ch])) || pal(ch, seed), i = ((oy + r) * w + ox + c) * 4;
    data[i] = col[0]; data[i + 1] = col[1]; data[i + 2] = col[2]; data[i + 3] = 255;
  }));
  if (def.cluster) def.cluster.forEach(([dx, dy], k) => put(map, dx + 3, dy + 1, k)); else put(map, 0, 0, 0);
  return { w, h, data };
}
function createPreviewPalette() {
  return (ch, seed) => {
    if (EMIT[ch]) return hex(EMIT[ch]);
    if (ch === "Y") return hex("#a9dcff");
    if (ch === "e") return hex("#2b2b33");
    if (ch === "c") return hex("#ff7a59");
    if (ch === "d") return mix(hex(VAR.O[0]), [0, 0, 0], 0.3);
    if (ch === "a") return hex(VAR.A[2]);
    if (VAR[ch]) return hex(VAR[ch][seed % VAR[ch].length]);
    return hex(BASE[ch] || "#ff00ff");
  };
}
