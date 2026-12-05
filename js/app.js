import { W, H, MOODS, TIMES, WEATHERS, SCENES, SPRITES, SPRITE_IDS, createPainting, defaults, spritePixels, hashStr } from "./art.js";

/* ============ 存储 ============ */
const KEY = "xiangsu:v1";
const MAX_STK = 40;
const store = (() => {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || "{}");
    return { days: d.days && typeof d.days === "object" ? d.days : {}, set: { theme: "auto", anim: true, ...(d.set || {}) } };
  } catch { return { days: {}, set: { theme: "auto", anim: true } }; }
})();
let saveTimer = 0;
function save(now) {
  clearTimeout(saveTimer);
  const go = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { toast("存储空间不足，没有保存成功"); } };
  now ? go() : (saveTimer = setTimeout(go, 250));
}
addEventListener("pagehide", () => save(true));

/* ============ 工具 ============ */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = (n) => String(n).padStart(2, "0");
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const todayStr = () => ymd(new Date());
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
const WEEK = ["日", "一", "二", "三", "四", "五", "六"];
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const moodOf = (id) => MOODS.find((m) => m.id === id);
const validDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && ymd(parse(s)) === s;
let toastT;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2000); }

/* ============ 当前编辑的日子 ============ */
let cur = todayStr();
const entryOf = (d) => store.days[d];
const isFilled = (e) => e && e.mood;
// 当天没有记录时，用默认值（不写入存储，直到用户动手）
function working(d = cur) { return entryOf(d) || { ...defaults(d, d === todayStr() ? new Date().getHours() : 12) }; }
function commit(patch) {
  const e = { ...working(), ...patch };
  store.days[cur] = e; save();
  rebuild(); renderControls();
}

/* ============ 画布 ============ */
const cv = $("#art"), ctx = cv.getContext("2d");
const img = ctx.createImageData(W, H);
let painting = null, raf = 0, t0 = performance.now();
function rebuild() { painting = createPainting(working(), cur); draw(); }
function draw() {
  const t = store.set.anim && !reduce.matches ? (performance.now() - t0) / 1000 : 1.3;
  img.data.set(painting.render(t)); ctx.putImageData(img, 0, 0);
}
function loop() { draw(); raf = requestAnimationFrame(loop); }
function setAnim() {
  cancelAnimationFrame(raf);
  if (store.set.anim && !reduce.matches && !document.hidden && route() === "today") { let last = 0; const tick = (now) => { if (now - last > 66) { last = now; draw(); } raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); }
  else if (painting) draw();
}
document.addEventListener("visibilitychange", setAnim);
reduce.addEventListener("change", setAnim);

/* ============ 贴纸 ============ */
let tool = "tree", erase = false;
const history = [];
function toPx(e) {
  const r = cv.getBoundingClientRect();
  return [Math.floor(((e.clientX - r.left) / r.width) * W), Math.floor(((e.clientY - r.top) / r.height) * H)];
}
cv.addEventListener("pointerdown", (e) => {
  if (e.button > 0) return;
  const [x, y] = toPx(e);
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const e0 = working(), s = [...(e0.s || [])];
  const hit = painting.hit(x, y);
  if (erase || (hit >= 0 && e.altKey)) {
    if (hit < 0) return flash("这里没有贴纸");
    history.push(e0.s || []); s.splice(hit, 1); commit({ s }); return;
  }
  if (s.length >= MAX_STK) return flash(`最多 ${MAX_STK} 个贴纸`);
  history.push(e0.s || []);
  if (history.length > 50) history.shift();
  s.push([tool, x, y, hashStr(`${cur}${x},${y}${s.length}`) % 97]);
  commit({ s });
  if (navigator.vibrate) try { navigator.vibrate(8); } catch {}
});
cv.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  const [x, y] = toPx(e), hit = painting.hit(x, y);
  if (hit >= 0) { const e0 = working(), s = [...e0.s]; history.push(e0.s); s.splice(hit, 1); commit({ s }); }
});
let hintT;
function flash(m) { $("#hint").textContent = m; clearTimeout(hintT); hintT = setTimeout(updateHint, 1600); }
function updateHint() {
  const n = (working().s || []).length;
  $("#hint").textContent = erase ? "点贴纸把它擦掉" : n ? "" : `点画面放一个${SPRITES[tool].name}`;
}
function renderStickers() {
  $("#stickers").innerHTML = SPRITE_IDS.map((id) => `<button class="stk" data-stk="${id}" aria-pressed="${!erase && tool === id}" title="${SPRITES[id].name}"><canvas data-pv="${id}"></canvas>${SPRITES[id].name}</button>`).join("");
  $$("[data-pv]").forEach((c) => {
    const p = spritePixels(c.dataset.pv); c.width = p.w; c.height = p.h;
    c.style.height = Math.min(40, p.h * 3.3) + "px";
    c.getContext("2d").putImageData(new ImageData(p.data, p.w, p.h), 0, 0);
  });
}
$("#stickers").addEventListener("click", (e) => {
  const b = e.target.closest("[data-stk]"); if (!b) return;
  tool = b.dataset.stk; erase = false; syncTool();
});
function syncTool() {
  $$("[data-stk]").forEach((b) => b.setAttribute("aria-pressed", !erase && b.dataset.stk === tool));
  $("#eraseBtn").setAttribute("aria-pressed", erase); cv.classList.toggle("erase", erase); updateHint();
}
$("#eraseBtn").onclick = () => { erase = !erase; syncTool(); };
$("#undoBtn").onclick = () => { if (!history.length) return flash("没有可以撤销的了"); commit({ s: history.pop() }); };
$("#clearBtn").onclick = () => { const s = working().s || []; if (!s.length) return; history.push(s); commit({ s: [] }); toast("已清空贴纸，可以撤销"); };
$("#shuffleBtn").onclick = () => { commit({ v: ((working().v || 0) + 1) % 1000 }); };

/* ============ 选项 ============ */
function chipGroup(el, list, key, extra = () => "") {
  const v = working()[key];
  el.innerHTML = list.map((o) => `<button class="pbtn" role="radio" data-k="${key}" data-v="${o.id}" aria-checked="${v === o.id}" ${extra(o)}>${o.emoji} ${o.name}</button>`).join("");
}
function renderControls() {
  const e = working(), d = parse(cur), today = todayStr();
  chipGroup($("#moods"), MOODS, "mood", (o) => `style="--mc:${o.color}"`);
  chipGroup($("#times"), TIMES, "time"); chipGroup($("#weathers"), WEATHERS, "weather"); chipGroup($("#scenes"), SCENES, "scene");
  $("#needMood").hidden = !!e.mood;
  if (document.activeElement !== $("#note")) $("#note").value = e.note || "";
  $("#noteCount").textContent = `${[...(e.note || "")].length}/40`;
  const diff = Math.round((parse(today) - d) / 864e5);
  $("#dayTitle").textContent = `${d.getMonth() + 1} 月 ${d.getDate()} 日 · 周${WEEK[d.getDay()]}`;
  $("#daySub").textContent = diff === 0 ? "今天" : diff === 1 ? "昨天" : diff > 0 ? `${diff} 天前` : "";
  $("#nextDay").disabled = cur >= today;
  $("#undoBtn").disabled = !history.length;
  $("#clearBtn").disabled = !(e.s || []).length;
  cv.setAttribute("aria-label", `${$("#dayTitle").textContent} 的像素画，${(e.s || []).length} 个贴纸`);
  updateHint();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-k]"); if (!b) return;
  commit({ [b.dataset.k]: b.dataset.v });
});
$("#note").addEventListener("input", (e) => {
  const v = [...e.target.value].slice(0, 40).join("");
  store.days[cur] = { ...working(), note: v }; save();
  $("#noteCount").textContent = `${[...v].length}/40`;
});
$("#note").addEventListener("keydown", (e) => { if (e.key === "Enter") e.target.blur(); });
function gotoDay(d) {
  if (d > todayStr()) return;
  cur = d; history.length = 0;
  if (location.hash !== `#/d/${d}` && d !== todayStr()) location.hash = `#/d/${d}`;
  else if (d === todayStr() && location.hash.startsWith("#/d/")) location.hash = "#/today";
  rebuild(); renderControls();
}
$("#prevDay").onclick = () => gotoDay(addDays(cur, -1));
$("#nextDay").onclick = () => gotoDay(addDays(cur, 1));

/* ============ 导出 ============ */
function paintingCanvas(date, scale, t = 1.3) {
  const p = createPainting(working(date), date), c = document.createElement("canvas");
  c.width = W * scale; c.height = H * scale;
  const small = document.createElement("canvas"); small.width = W; small.height = H;
  small.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(p.render(t)), W, H), 0, 0);
  const g = c.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(small, 0, 0, c.width, c.height);
  return { c, p };
}
// 像素字体太难做，卡片文字用系统字体，排版保持像素风的方块边框
function diaryCard(date) {
  const e = working(date), S = 6, { c: art, p } = paintingCanvas(date, S);
  const Wc = art.width + 96, Hc = art.height + 300;
  const c = document.createElement("canvas"); c.width = Wc; c.height = Hc;
  const g = c.getContext("2d");
  const rgb = (a) => `rgb(${a.map(Math.round).join(",")})`;
  const bg = g.createLinearGradient(0, 0, 0, Hc); bg.addColorStop(0, rgb(p.skyTop)); bg.addColorStop(1, rgb(p.skyBot));
  g.fillStyle = bg; g.fillRect(0, 0, Wc, Hc);
  // 白色纸张
  g.fillStyle = "#fffdf8"; g.fillRect(24, 24, Wc - 48, Hc - 48);
  g.fillStyle = "#2a2140"; [[24, 24, Wc - 48, 6], [24, Hc - 30, Wc - 48, 6], [24, 24, 6, Hc - 48], [Wc - 30, 24, 6, Hc - 48]].forEach((r) => g.fillRect(...r));
  g.drawImage(art, 48, 48);
  g.fillRect(48, 48 + art.height, art.width, 6);
  const d = parse(date), m = moodOf(e.mood), tm = TIMES.find((x) => x.id === e.time), wx = WEATHERS.find((x) => x.id === e.weather);
  const font = getComputedStyle(document.body).fontFamily;
  let y = 48 + art.height + 70;
  g.fillStyle = "#2a2140"; g.font = `800 46px ${font}`; g.textBaseline = "alphabetic";
  g.fillText(`${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`, 52, y);
  g.font = `600 30px ${font}`; g.fillStyle = "#7b7092"; g.textAlign = "right";
  g.fillText(`周${WEEK[d.getDay()]}  ${tm ? tm.name : ""} · ${wx ? wx.emoji + wx.name : ""}`, Wc - 52, y);
  g.textAlign = "left"; y += 66;
  if (m) {
    g.fillStyle = m.color; g.fillRect(52, y - 40, 22, 22);
    g.fillStyle = "#2a2140"; g.font = `700 34px ${font}`; g.fillText(`${m.emoji} ${m.name}`, 88, y - 16);
  }
  y += 50;
  g.font = `500 32px ${font}`; g.fillStyle = "#3b3355";
  const note = e.note || "今天也是值得记下的一天。";
  // 简单按宽度换行，最多两行
  let line = "", lines = [];
  for (const ch of note) { if (g.measureText(line + ch).width > Wc - 110) { lines.push(line); line = ch; } else line += ch; }
  lines.push(line); lines = lines.slice(0, 2);
  lines.forEach((l, i) => g.fillText(l, 52, y + i * 44 - 10));
  // 署名放在纸张右下角
  g.font = `700 22px ${font}`; g.fillStyle = "rgba(42,33,64,.4)"; g.textAlign = "right";
  g.fillText("· 像素日记 ·", Wc - 52, Hc - 52);
  return c;
}
async function saveCanvas(c, name) {
  const blob = await new Promise((r) => c.toBlob(r, "image/png"));
  const file = new File([blob], name, { type: "image/png" });
  if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia("(pointer: coarse)").matches) {
    try { await navigator.share({ files: [file], title: "像素日记" }); return; } catch (e) { if (e.name === "AbortError") return; }
  }
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: name });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast("图片已保存");
}
let cardCanvas = null;
$("#cardBtn").onclick = () => {
  if (!working().mood) { toast("先选一个今天的心情吧"); $("#moodCard").scrollIntoView({ behavior: "smooth", block: "center" }); return; }
  store.days[cur] = working(); save(true);
  cardCanvas = diaryCard(cur); $("#cardImg").src = cardCanvas.toDataURL("image/png"); $("#cardDlg").showModal();
};
$("#cardSave").onclick = () => saveCanvas(cardCanvas, `像素日记-${cur}.png`);
$("#cardClose").onclick = () => $("#cardDlg").close();
$("#cardDlg").addEventListener("click", (e) => { if (e.target === $("#cardDlg")) $("#cardDlg").close(); });
$("#pngBtn").onclick = () => saveCanvas(paintingCanvas(cur, 8).c, `像素画-${cur}.png`);

/* ============ 日历 ============ */
let calMonth = todayStr().slice(0, 7);
const thumbCache = new Map();
function thumb(date) {
  const e = entryOf(date), k = date + JSON.stringify(e);
  if (thumbCache.has(k)) return thumbCache.get(k);
  const url = paintingCanvas(date, 1).c.toDataURL();
  thumbCache.set(k, url); return url;
}
function renderCal() {
  const [y, m] = calMonth.split("-").map(Number), first = new Date(y, m - 1, 1), n = new Date(y, m, 0).getDate();
  const lead = (first.getDay() + 6) % 7, today = todayStr();
  $("#monthTitle").textContent = `${y} 年 ${m} 月`;
  let html = "", cnt = 0;
  for (let i = 0; i < lead; i++) html += `<span class="day blank"></span>`;
  for (let d = 1; d <= n; d++) {
    const ds = `${calMonth}-${pad(d)}`, e = entryOf(ds), has = isFilled(e), fut = ds > today;
    if (has) cnt++;
    html += `<button class="day${has ? " has" : ""}${ds === today ? " today" : ""}${fut ? " future" : ""}" data-day="${ds}" ${fut ? "disabled" : ""} aria-label="${m} 月 ${d} 日${has ? "，" + moodOf(e.mood).name : ""}">${has ? `<img src="${thumb(ds)}" alt="">` : ""}<i>${d}</i>${has ? `<span class="m">${moodOf(e.mood).emoji}</span>` : ""}</button>`;
  }
  $("#cal").innerHTML = html;
  const past = calMonth < today.slice(0, 7) ? n : calMonth === today.slice(0, 7) ? +today.slice(8) : 0;
  $("#monthSum").textContent = past ? `这个月画了 ${cnt} 天 / ${past} 天${cnt === past && cnt ? "，全勤！🎉" : ""}` : "";
  $("#nextMonth").disabled = calMonth >= today.slice(0, 7);
}
const shiftMonth = (k) => { const [y, m] = calMonth.split("-").map(Number), d = new Date(y, m - 1 + k, 1); calMonth = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; renderCal(); };
$("#prevMonth").onclick = () => shiftMonth(-1);
$("#nextMonth").onclick = () => shiftMonth(1);
document.addEventListener("click", (e) => { const b = e.target.closest("[data-day]"); if (b && !b.disabled) { location.hash = `#/d/${b.dataset.day}`; } });

/* ============ 我的 ============ */
let year = new Date().getFullYear();
function streak() {
  let d = todayStr(), n = 0;
  if (!isFilled(entryOf(d))) d = addDays(d, -1);
  while (isFilled(entryOf(d))) { n++; d = addDays(d, -1); }
  return n;
}
function renderMe() {
  const filled = Object.entries(store.days).filter(([, e]) => isFilled(e));
  const stk = filled.reduce((a, [, e]) => a + (e.s || []).length, 0);
  let best = 0, run = 0, prev = null;
  for (const [d] of filled.sort(([a], [b]) => (a < b ? -1 : 1))) { run = prev && addDays(prev, 1) === d ? run + 1 : 1; best = Math.max(best, run); prev = d; }
  $("#stats").innerHTML = [[filled.length, "画过的天数"], [streak(), "连续天数 🔥"], [best, "最长连续"], [stk, "放过的贴纸"]]
    .map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join("");
  const counts = MOODS.map((m) => filled.filter(([, e]) => e.mood === m.id).length), mx = Math.max(1, ...counts);
  $("#moodBars").innerHTML = MOODS.map((m, i) => `<div class="bar" style="--c:${m.color}"><span>${m.emoji} ${m.name}</span><div><i style="width:${(counts[i] / mx) * 100}%"></i></div><small>${counts[i]}</small></div>`).join("");
  // 年度像素格：12 行 × 31 列
  $("#yearTitle").textContent = `${year} 年度心情`;
  let h = "";
  for (let m = 1; m <= 12; m++) {
    h += `<em>${m}</em>`;
    const n = new Date(year, m, 0).getDate();
    for (let d = 1; d <= 31; d++) {
      if (d > n) { h += `<span class="x"></span>`; continue; }
      const ds = `${year}-${pad(m)}-${pad(d)}`, e = entryOf(ds), mo = isFilled(e) && moodOf(e.mood);
      h += mo ? `<span data-d="${ds}" style="background:${mo.color}" title="${ds} ${mo.name}"></span>` : `<span title="${ds}"></span>`;
    }
  }
  $("#year").innerHTML = h;
  $("#legend").innerHTML = MOODS.map((m) => `<span><i style="background:${m.color}"></i>${m.name}</span>`).join("");
  $("#nextYear").disabled = year >= new Date().getFullYear();
  $$("#themeSeg button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.th === store.set.theme));
  $("#animToggle").checked = store.set.anim;
}
$("#year").addEventListener("click", (e) => { const s = e.target.closest("[data-d]"); if (s) location.hash = `#/d/${s.dataset.d}`; });
$("#prevYear").onclick = () => { year--; renderMe(); };
$("#nextYear").onclick = () => { year++; renderMe(); };
$("#yearPng").onclick = () => {
  const S = 24, c = document.createElement("canvas"); c.width = 31 * S + 40 + 40; c.height = 12 * S + 140;
  const g = c.getContext("2d"), dark = document.documentElement.dataset.theme === "dark";
  g.fillStyle = dark ? "#151030" : "#fffaf6"; g.fillRect(0, 0, c.width, c.height);
  const font = getComputedStyle(document.body).fontFamily;
  g.fillStyle = dark ? "#f1ecff" : "#2a2140"; g.font = `800 30px ${font}`; g.fillText(`${year} 像素心情`, 40, 52);
  for (let m = 1; m <= 12; m++) for (let d = 1; d <= new Date(year, m, 0).getDate(); d++) {
    const e = entryOf(`${year}-${pad(m)}-${pad(d)}`), mo = isFilled(e) && moodOf(e.mood);
    g.fillStyle = mo ? mo.color : dark ? "rgba(255,255,255,.08)" : "rgba(42,33,64,.08)";
    g.fillRect(40 + (d - 1) * S + 1, 76 + (m - 1) * S + 1, S - 3, S - 3);
  }
  g.font = `600 15px ${font}`; let x = 40;
  for (const m of MOODS) { g.fillStyle = m.color; g.fillRect(x, c.height - 38, 14, 14); g.fillStyle = dark ? "#a39cc0" : "#7b7092"; g.fillText(m.name, x + 20, c.height - 26); x += 84; }
  saveCanvas(c, `像素心情-${year}.png`);
};
$("#animToggle").onchange = (e) => { store.set.anim = e.target.checked; save(); setAnim(); };
$("#themeSeg").addEventListener("click", (e) => { const b = e.target.closest("[data-th]"); if (b) { store.set.theme = b.dataset.th; save(); applyTheme(); renderMe(); } });
$("#exportBtn").onclick = () => {
  const blob = new Blob([JSON.stringify({ app: "xiangsu", v: 1, at: new Date().toISOString(), days: store.days }, null, 1)], { type: "application/json" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `像素日记备份-${todayStr()}.json` });
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); toast("已导出备份");
};
$("#importBtn").onclick = () => $("#importFile").click();
$("#importFile").onchange = async (e) => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try {
    if (f.size > 5e6) throw 0;
    const j = JSON.parse(await f.text());
    if (j.app !== "xiangsu" || typeof j.days !== "object") throw 0;
    let n = 0;
    for (const [d, en] of Object.entries(j.days)) {
      if (!validDate(d) || !en || typeof en !== "object") continue;
      const s = Array.isArray(en.s) ? en.s.filter((x) => Array.isArray(x) && SPRITES[x[0]] && x.slice(1).every(Number.isFinite)).slice(0, MAX_STK) : [];
      store.days[d] = {
        mood: moodOf(en.mood) ? en.mood : null, time: TIMES.some((t) => t.id === en.time) ? en.time : "day",
        weather: WEATHERS.some((t) => t.id === en.weather) ? en.weather : "clear", scene: SCENES.some((t) => t.id === en.scene) ? en.scene : "mountain",
        v: Number.isFinite(en.v) ? en.v : 0, s, note: typeof en.note === "string" ? en.note.slice(0, 40) : "",
      };
      n++;
    }
    save(true); renderMe(); rebuild(); renderControls(); toast(`导入了 ${n} 天`);
  } catch { toast("文件格式不对"); }
};
$("#wipeBtn").onclick = () => {
  if (!confirm("确定清空所有日记吗？无法恢复，建议先备份导出。")) return;
  store.days = {}; save(true); renderMe(); rebuild(); renderControls(); toast("已清空");
};

/* ============ 主题 ============ */
const sysDark = matchMedia("(prefers-color-scheme: dark)");
function applyTheme() {
  const t = store.set.theme === "auto" ? (sysDark.matches ? "dark" : "light") : store.set.theme;
  document.documentElement.dataset.theme = t;
  $('meta[name="theme-color"]').content = t === "dark" ? "#1a1033" : "#ffe9f3";
  $("#themeBtn").textContent = t === "dark" ? "☾" : "☀";
}
sysDark.addEventListener("change", applyTheme);
$("#themeBtn").onclick = () => {
  store.set.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; save(); applyTheme();
  if (route() === "me") renderMe();
};

/* ============ 路由 ============ */
function route() { const h = location.hash; return h.startsWith("#/cal") ? "cal" : h.startsWith("#/me") ? "me" : "today"; }
function onRoute() {
  const r = route(), m = location.hash.match(/^#\/d\/(\d{4}-\d{2}-\d{2})$/);
  $$(".view").forEach((v) => (v.hidden = v.id !== `view-${r}`));
  $$("[data-tab]").forEach((a) => { const on = a.dataset.tab === r; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
  if (r === "today") {
    const d = m && validDate(m[1]) && m[1] <= todayStr() ? m[1] : todayStr();
    if (d !== cur || !painting) { cur = d; history.length = 0; rebuild(); }
    renderControls();
  }
  if (r === "cal") { if (m) calMonth = m[1].slice(0, 7); renderCal(); }
  if (r === "me") renderMe();
  setAnim();
  scrollTo({ top: 0 });
}
addEventListener("hashchange", onRoute);

/* ============ 键盘 ============ */
addEventListener("keydown", (e) => {
  if (route() !== "today" || /INPUT|TEXTAREA/.test(document.activeElement?.tagName) || $("#cardDlg").open) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); $("#undoBtn").click(); }
  else if (e.key === "e" || e.key === "E") $("#eraseBtn").click();
  else if (e.key === "ArrowLeft") $("#prevDay").click();
  else if (e.key === "ArrowRight") $("#nextDay").click();
  else if (/^[1-9]$/.test(e.key) && SPRITE_IDS[+e.key - 1]) { tool = SPRITE_IDS[+e.key - 1]; erase = false; syncTool(); }
});

/* ============ PWA ============ */
let installEvt = null;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; $("#installBtn").hidden = false; });
$("#installBtn").onclick = async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt = null; $("#installBtn").hidden = true; };
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
// 跨过午夜时，「今天」跟着变
setInterval(() => { if (route() === "today" && !location.hash.startsWith("#/d/")) { const t = todayStr(); if (t !== cur && !entryOf(cur)?.mood) onRoute(); } renderControls(); }, 60000);

/* ============ 启动 ============ */
applyTheme();
renderStickers();
syncTool();
onRoute();
