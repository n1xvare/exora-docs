// Exora live demo.
// Every piece of the menu was rendered from the real library (the library + its example script) and saved as HTML in
// assets/demo/states.js: the window, the sections of every tab, and the header / page bar / tab bar in every
// zone they can dock to. This file puts the pieces together and wires up the input, using the same layout rules
// as the library (Window:_Compute, Window:_NearestZone). The library's source never ships to the browser.
(() => {
  "use strict";
  const root = document.querySelector(".js-demo");
  if (!root) return;
  const stageBox = root.querySelector(".js-demo-stage");

  // states.js is ~1 MB: only fetch it when the demo is close to the screen (or opened straight via #demo)
  let started = false;
  function load() {
    if (started) return;
    started = true;
    if (window.EXORA_DEMO) { start(); return; }
    const s = document.createElement("script");
    s.src = stageBox.dataset.src || "assets/demo/states.js";
    s.onload = start;
    s.onerror = () => fail();
    document.head.appendChild(s);
  }
  function start() {
    try { boot(); } catch (err) { fail(err); return; }
    stageBox.classList.remove("is-waiting");
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  function fail(err) {
    if (err) console.error("[Exora] demo failed:", err);
    stageBox.classList.remove("is-waiting");
    stageBox.innerHTML = '<p class="demo__error">The live demo did not load. <a href="">Reload the page</a> or watch the <a href="https://www.youtube.com/watch?v=LTv8Sg9mhvE" target="_blank" rel="noopener">showcase video</a>.</p>';
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  if (location.hash === "#demo" || !("IntersectionObserver" in window)) load();
  else {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: "1200px 0px" });
    io.observe(root);
  }
  addEventListener("hashchange", () => { if (location.hash === "#demo") load(); });

  function boot() {
  const D = window.EXORA_DEMO;
  if (!D) throw new Error("states.js loaded but EXORA_DEMO is missing");
  const MENU = {"window":{"Subtitle":"internal","Title":"Exora"},"pages":[{"tabs":[{"sections":[{"rows":[{"Default":true,"kind":"Toggle","inline":[{"Default":true,"kind":"Toggle","Title":"Extra check"},{"kind":"Toggle","Title":"Safe mode"},{"Default":45,"kind":"Slider","Suffix":"%","Paren":false,"Title":"Amount"},{"Options":["Default","Legit","Strict"],"kind":"Dropdown","Default":"Default","Title":"Profile"}],"Flag":"recoil","Title":"Enable recoil"},{"Default":true,"kind":"Toggle","Flag":"return","Title":"Return crosshair"},{"Default":100,"kind":"Slider","Suffix":"%","Flag":"sens","Title":"Sensitivity"},{"Default":70,"kind":"Slider","Suffix":"%","Title":"X-Axis"},{"Default":50,"kind":"Slider","Suffix":"%","Title":"Y-Axis"}],"Side":"Left","Title":"Recoil core"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Target prediction"},{"Default":true,"kind":"Toggle","Title":"Visible targets only"},{"Default":72,"kind":"Slider","Suffix":" deg","Max":180,"Min":1,"Paren":false,"Title":"Target field of view"},{"Options":["Lowest health","Closest","Crosshair","Highest threat"],"kind":"Dropdown","Default":"Lowest health","Title":"Target priority"}],"Side":"Left","Title":"Target acquisition"},{"rows":[{"Options":["Automatic","Rifles","SMGs","Pistols"],"kind":"Dropdown","Default":"Automatic","Title":"Weapon class"},{"Default":6,"kind":"Slider","Max":20,"Min":0,"Title":"Smoothing"},{"Default":true,"kind":"Toggle","Title":"Adaptive curve"}],"Side":"Left","Title":"Compensation profile"},{"rows":[{"Default":true,"kind":"Toggle","inline":[{"Default":true,"kind":"Toggle","Title":"Extra check"},{"kind":"Toggle","Title":"Safe mode"},{"Default":45,"kind":"Slider","Suffix":"%","Paren":false,"Title":"Amount"},{"Options":["Default","Legit","Strict"],"kind":"Dropdown","Default":"Default","Title":"Profile"}],"Title":"Enable trigger"},{"Default":0.8,"kind":"Slider","Suffix":" ms","Max":5,"Min":0,"Increment":0.1,"Title":"Delay before firing"},{"kind":"Toggle","Title":"Disable while flashed"},{"Default":true,"kind":"Toggle","Title":"Disable through smoke"}],"Side":"Right","Title":"Trigger discipline"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Auto switch"},{"Default":true,"kind":"Toggle","Title":"Limb priority"},{"Options":["Tap fire","Burst fire","Controlled"],"kind":"Dropdown","Default":"Tap fire","Title":"Trigger mode"}],"Side":"Right","Title":"Shot calibration"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Filter occluded targets"},{"kind":"Toggle","Title":"Prefire corners"},{"kind":"Toggle","Title":"Only spotted targets"}],"Side":"Right","Title":"Protection rules"}],"Title":"General","Short":"General"},{"sections":[{"rows":[{"Default":true,"kind":"Toggle","Title":"Raw input"},{"kind":"Toggle","Title":"Mouse acceleration"},{"Default":4,"kind":"Slider","Suffix":" ms","Max":50,"Min":0,"Title":"Input delay"}],"Side":"Left","Title":"Input"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Hit sound"},{"Default":true,"kind":"Toggle","Title":"Hit markers"},{"Options":["Cross","Dot","Ring"],"kind":"Dropdown","Default":"Cross","Title":"Marker style"}],"Side":"Right","Title":"Feedback"}],"Title":"Miscellaneous","Short":"Misc"}],"Icon":"aimbot","Title":"Aimbot"},{"tabs":[{"Title":"Overview","sections":[{"rows":[{"Default":true,"kind":"Toggle","inline":[{"Default":true,"kind":"Toggle","Title":"Extra check"},{"kind":"Toggle","Title":"Safe mode"},{"Default":45,"kind":"Slider","Suffix":"%","Paren":false,"Title":"Amount"},{"Options":["Default","Legit","Strict"],"kind":"Dropdown","Default":"Default","Title":"Profile"}],"Title":"Player boxes"},{"Default":true,"kind":"Toggle","Title":"Player names"},{"Default":true,"kind":"Toggle","Title":"Health bar"},{"Default":true,"kind":"Toggle","Title":"Armor bar"}],"Side":"Left","Title":"Player overlay"},{"rows":[{"kind":"Toggle","Title":"Health number"},{"Default":true,"kind":"Toggle","Title":"Distance labels"},{"Default":{"r":255,"g":96,"b":40},"kind":"ColorPicker","Title":"Box color"}],"Side":"Left","Title":"Player details"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Skeleton"},{"Default":true,"kind":"Toggle","Title":"Head tracker"},{"Default":true,"kind":"Toggle","Title":"Tracers"},{"Default":true,"kind":"Toggle","Title":"Visible only glow"}],"Side":"Right","Title":"Player filters"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Draw teammates"},{"kind":"Toggle","Title":"Only spotted targets"}],"Side":"Right","Title":"Player routing"}]},{"Title":"Options","sections":[{"rows":[{"Default":400,"kind":"Slider","Suffix":" m","Max":1000,"Min":50,"Paren":false,"Title":"Max distance"},{"Options":["Corners","Full","3D"],"kind":"Dropdown","Default":"Corners","Title":"Box style"}],"Side":"Left","Title":"Rendering"},{"rows":[{"Default":12,"kind":"Slider","Max":18,"Min":8,"Title":"Font size"},{"Default":true,"kind":"Toggle","Title":"Outline text"}],"Side":"Right","Title":"Text"}]}],"Icon":"players","Title":"Players"},{"tabs":[{"Title":"Overview","sections":[{"rows":[{"Default":true,"kind":"Toggle","Title":"Bomb marker"},{"Default":true,"kind":"Toggle","Title":"Bomb window"},{"Default":true,"kind":"Toggle","Title":"Bomb timer"},{"Default":true,"kind":"Toggle","Title":"Radar"}],"Side":"Left","Title":"World overlay"},{"rows":[{"Default":true,"kind":"Toggle","Title":"World items"},{"Default":true,"kind":"Toggle","Title":"World exits"},{"Default":250,"kind":"Slider","Suffix":" m","Max":500,"Min":0,"Paren":false,"Title":"Item distance"},{"Default":true,"kind":"Toggle","Title":"Dropped weapons"}],"Side":"Left","Title":"Item overlay"},{"rows":[{"Options":["Default","Competitive","Casual"],"kind":"Dropdown","Default":"Default","Title":"World profile"}],"Side":"Left","Title":"World profile"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Spectator list"},{"kind":"Toggle","Title":"Detailed spectators"},{"Default":true,"kind":"Toggle","Title":"Self only spectators"},{"kind":"Toggle","Title":"Velocity graph"}],"Side":"Right","Title":"World filters"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Objective pulse"},{"Default":true,"kind":"Toggle","Title":"Dropped weapons"},{"Default":true,"kind":"Toggle","Title":"Bomb window"},{"Default":450,"kind":"Slider","Suffix":" m","Max":1000,"Min":0,"Paren":false,"Title":"Glow distance"}],"Side":"Right","Title":"Objective layer"},{"rows":[{"kind":"Toggle","Title":"No-rotate radar"},{"Default":true,"kind":"Toggle","Title":"Capture pings"}],"Side":"Right","Title":"World sync"}]},{"Title":"Options","sections":[{"rows":[{"kind":"Toggle","Title":"Fullbright"},{"Default":1,"kind":"Slider","Max":3,"Min":0,"Increment":0.1,"Title":"Brightness"},{"Default":{"r":120,"g":130,"b":150},"kind":"ColorPicker","Title":"Ambient"}],"Side":"Left","Title":"Lighting"}]}],"Icon":"world","Title":"World"},{"tabs":[{"Title":"Overview","sections":[{"rows":[{"Default":true,"kind":"Toggle","Title":"Watermark"},{"kind":"Toggle","Title":"Stream proof"},{"Default":true,"kind":"Toggle","Title":"VSync"},{"Default":true,"kind":"Toggle","Title":"Free CPU"}],"Side":"Left","Title":"Interface"},{"rows":[{"Default":448,"kind":"Slider","Min":400,"Max":1000,"Paren":false,"Increment":1,"Title":"Menu width"},{"Default":359,"kind":"Slider","Min":300,"Max":760,"Paren":false,"Increment":1,"Title":"Menu height"},{"Default":100,"kind":"Slider","Suffix":"%","Max":100,"Min":20,"Paren":false,"Title":"Menu opacity"},{"Options":["Dark","Light"],"kind":"Dropdown","Default":"Dark","Title":"Theme profile"},{"Default":true,"kind":"Toggle","Title":"Pinned menu follows you"},{"Default":true,"kind":"Toggle","Title":"Pinned menu levitates"},{"Default":true,"kind":"Toggle","Title":"Show pin bar"},{"Default":false,"kind":"Toggle","Title":"Snap pinned menu to surfaces"}],"Side":"Left","Title":"Menu style"},{"rows":[{"kind":"Toggle","Title":"No-rotate radar"},{"Default":true,"kind":"Toggle","Title":"Name flag"},{"kind":"Toggle","Title":"Weapon flag"},{"kind":"Toggle","Title":"Ammo flag"}],"Side":"Right","Title":"Perspective"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Capture alerts"},{"Default":true,"kind":"Toggle","Title":"Clickthrough idle"}],"Side":"Right","Title":"Runtime"}]},{"Title":"Options","sections":[{"rows":[{"Options":["Top","TopOut","Right","RightOut"],"kind":"Dropdown","Default":"Top","Title":"Header"},{"Options":["LeftOut","Left","RightOut","Bottom","TopOut"],"kind":"Dropdown","Default":"LeftOut","Title":"Navigation"},{"Options":["Top","TopOut","Bottom","Left","RightOut"],"kind":"Dropdown","Default":"Top","Title":"Tabs"}],"Side":"Left","Title":"Layout"},{"rows":[{"kind":"Button","Title":"Ember"},{"kind":"Button","Title":"Violet"},{"kind":"Button","Title":"Ice"}],"Side":"Right","Title":"Accent"}]}],"Icon":"settings","Title":"Settings"},{"tabs":[{"Title":"Overview","sections":[{"rows":[{"Default":true,"kind":"Toggle","Title":"Ready status"},{"Default":true,"kind":"Toggle","Title":"Invite notifications"},{"Default":true,"kind":"Toggle","Title":"Private party"},{"Default":true,"kind":"Toggle","Title":"Queue presence"}],"Side":"Left","Title":"Lobby status"},{"rows":[{"Options":["Auto","Europe","North America","Asia"],"kind":"Dropdown","Default":"Auto","Title":"Queue region"},{"Default":1,"kind":"Slider","Suffix":" s","Min":0,"Max":5,"Paren":false,"Increment":0.1,"Title":"Accept delay"}],"Side":"Left","Title":"Queue setup"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Auto ready"},{"Default":true,"kind":"Toggle","Title":"Party notifications"},{"Options":["Default","Ranked","Casual"],"kind":"Dropdown","Default":"Default","Title":"Lobby profile"},{"Default":true,"kind":"Toggle","Title":"Party sync"}],"Side":"Right","Title":"Matchmaking"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Load on launch"},{"Default":true,"kind":"Toggle","Title":"Queue banner"}],"Side":"Right","Title":"Session automation"}]},{"Title":"Options","sections":[{"rows":[{"Default":5,"kind":"Slider","Max":5,"Min":1,"Title":"Party size"},{"Default":true,"kind":"Toggle","Title":"Friends only"}],"Side":"Left","Title":"Party"}]}],"Icon":"lobby","Title":"Lobby"},{"tabs":[{"Title":"Configs","sections":[{"rows":[{"Options":["default","legit","rage"],"kind":"Dropdown","Default":"default","Title":"Profile"},{"kind":"Button","Title":"Save"},{"kind":"Button","Title":"Load"}],"Side":"Left","Title":"Profiles"},{"rows":[{"kind":"Label","Title":"Drag the logo, the navigation or the tabs to dock them anywhere"},{"kind":"Label","Title":"Keyboard icon: record a combo and drop it on a toggle"},{"kind":"Label","Title":"Drag a binding onto the bin to remove it"}],"Side":"Right","Title":"Hints"}]}],"Icon":"config","Title":"Config"}]};   // element settings (min, max, suffix...) from example.lua
  const S = D.meta.s, UW = D.meta.W, UH = D.meta.H;   // px per unit, window size in units

  const stage = root.querySelector(".js-demo-stage");
  const log = root.querySelector(".js-log");

  // ---------- console ----------
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function print(name, v) {
    if (typeof v === "string") v = `"${v}"`;
    else if (v && typeof v === "object" && "r" in v) v = `Color3.fromRGB(${v.r}, ${v.g}, ${v.b})`;
    const line = document.createElement("div");
    line.className = "dm-log__line";
    line.innerHTML = `<span class="t">${new Date().toTimeString().slice(0, 8)}</span> <span class="k">[Exora]</span> ${esc(name)} <b>${esc(String(v))}</b>`;
    log.appendChild(line);
    while (log.children.length > 60) log.firstChild.remove();
    log.scrollTop = log.scrollHeight;
  }

  // ---------- layout rules (port of Window:_Compute / _NearestZone) ----------
  const L = { HeaderH: 38, HeaderOutW: 292, HeaderOutH: 27, HeaderVW: 62, HeaderVH: 250, HeaderInW: 64, NavW: 52, NavStep: 40.5, NavHStep: 40, NavHH: 44,
    TabsH: 46, TabsBH: 42, TabsOutH: 44, TabStep: 66, TabsVW: 58, TabVStep: 36, ContentRight: 30 };
  const ZONES = { Header: ["Top", "TopOut", "Left", "Right", "RightOut"], Nav: ["LeftOut", "Left", "RightOut", "Bottom", "TopOut"], Tabs: ["Top", "TopOut", "Bottom", "Left", "RightOut"] };
  const NPAGES = MENU.pages.length, NTABS = Math.max(...MENU.pages.map(p => p.tabs.length));
  function compute(Z) {
    const W = UW, H = UH, R = {};
    let top = 0, bottom = 0, left = 0, right = 0;
    if (Z.Header === "Top") { R.Header = [0, 0, W, L.HeaderH]; top = L.HeaderH; }
    else if (Z.Header === "Right") { R.Header = [W - L.HeaderInW, 0, L.HeaderInW, H]; right = L.HeaderInW; }
    else if (Z.Header === "Left") { R.Header = [0, 0, L.HeaderInW, H]; left = L.HeaderInW; }
    const navVH = NPAGES * L.NavStep + 8, navHW = NPAGES * L.NavHStep + 14;
    if (Z.Nav === "Left") {
      if (Z.Header === "Left") R.Nav = [0, 56, L.HeaderInW, H - 56 - 76];
      else { R.Nav = [0, top, L.NavW, H - top]; left = L.NavW; }
    } else if (Z.Nav === "Bottom") { R.Nav = [left, H - L.NavHH, W - left - right, L.NavHH]; bottom = L.NavHH; }
    if (Z.Tabs === "Top") { R.Tabs = [left, top, W - left - right, L.TabsH]; top += L.TabsH; }
    else if (Z.Tabs === "Bottom") { R.Tabs = [left, H - bottom - L.TabsBH, W - left - right, L.TabsBH]; bottom += L.TabsBH; }
    else if (Z.Tabs === "Left") { R.Tabs = [left, top, L.TabsVW, H - top - bottom]; left += L.TabsVW; }
    const tabsOW = NTABS * L.TabStep + 12, tabsVH = NTABS * L.TabVStep + 18;
    let ty = -6;
    for (const b of ["Header", "Nav", "Tabs"]) if (Z[b] === "TopOut") {
      const [w, h] = b === "Header" ? [L.HeaderOutW, L.HeaderOutH] : b === "Nav" ? [navHW, L.NavHH] : [tabsOW, L.TabsOutH];
      R[b] = [(W - w) / 2, ty - h, w, h]; ty -= h + 6;
    }
    let rx = W + 6;
    for (const b of ["Header", "Nav", "Tabs"]) if (Z[b] === "RightOut") {
      const [w, h] = b === "Header" ? [L.HeaderVW, L.HeaderVH] : b === "Nav" ? [L.NavW, navVH] : [L.TabsVW, tabsVH];
      R[b] = [rx, (H - h) / 2, w, h]; rx += w + 6;
    }
    if (Z.Nav === "LeftOut") R.Nav = [-6 - L.NavW, (H - navVH) / 2, L.NavW, navVH];
    const c = { x: left + 10 };
    c.y = top + (top > 0 ? 8 : 10);
    c.w = W - right - L.ContentRight - c.x + (right > 0 ? 12 : 0);
    c.h = H - bottom - (bottom > 0 ? 4 : 2) - c.y;
    return { R, c };
  }
  function nearestZone(block, x, y) {
    const W = UW, H = UH;
    const out = { Left: -x, Right: x - W, Top: -y, Bottom: y - H };
    let side = null, m = 0;
    for (const k in out) if (out[k] > m) { side = k; m = out[k]; }
    let order;
    if (side) order = [side + "Out", side];
    else {
      const d = { Left: x, Right: W - x, Top: y, Bottom: H - y };
      let best = null;
      for (const k in d) if (!best || d[k] < d[best]) best = k;
      if (d[best] > 95) return null;
      order = [best, best + "Out"];
    }
    return order.find(z => ZONES[block].includes(z)) || null;
  }

  // ---------- DOM ----------
  const el = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };
  const fit = el("div", "dx-fit"), rig = el("div", "dx-rig"), world = el("div", "dx-world");
  const winEl = el("div", "dx-win"), contentEl = el("div", "dx-content"), pops = el("div", "dx-pops"), ghost = el("div", "dx-ghost");
  const blocks = { Header: el("div", "dx-block"), Nav: el("div", "dx-block"), Tabs: el("div", "dx-block") };
  Object.entries(blocks).forEach(([k, b]) => { b.dataset.block = k; });
  winEl.style.width = UW * S + "px"; winEl.style.height = UH * S + "px";
  world.append(winEl, blocks.Header, blocks.Nav, blocks.Tabs, ghost, pops);
  rig.append(world); fit.append(rig); stage.append(fit);

  // ---------- state ----------
  const st = { theme: "Dark", page: 1, tabs: {}, a1: [245, 245, 248], a2: [150, 150, 158], glow: 1, pinned: false, open: null,
    Z: { Header: "Top", Nav: "LeftOut", Tabs: "Top" }, scrollY: 0, move: { x: 0, y: 0 }, box: null, scale: 1 };
  const vals = new Map();
  function rowMeta(id) {
    const [p, t, s, r, i] = id.split(".");
    const sec = MENU.pages[p - 1].tabs[t - 1].sections[s - 1];
    let rec = sec.rows[r - 1];
    if (i) rec = (rec.inline || [])[+i.slice(1) - 1];
    return rec || {};
  }
  const q = (e, n) => e.querySelector(`[data-n="${n}"]`);
  const all = (e, n) => [...e.querySelectorAll(`[data-n="${n}"]`)];
  const rowId = e => e.dataset.n.split("|")[2];
  const px = v => parseFloat(v) || 0;
  const tabOf = p => st.tabs[p] || 1;
  function setAccent() {
    root.style.setProperty("--a1", `rgb(${st.a1.join(",")})`);
    root.style.setProperty("--a2", `rgb(${st.a2.join(",")})`);
  }

  // ---------- placing the pieces ----------
  function zoneKey(name, Z) { return name === "Nav" && Z.Nav === "Left" && Z.Header === "Left" ? "LeftShared" : Z[name]; }
  function blockHTML(name, Z) {
    const z = zoneKey(name, Z);
    if (name === "Header") return D.header[`${st.theme}|${z}`];
    if (name === "Nav") return D.nav[`${st.theme}|${z}|${st.page}`];
    return D.tabs[`${st.theme}|${z}|${st.page}|${tabOf(st.page)}`];
  }
  function placeBlock(name, r, Z, html) {
    const b = blocks[name];
    b.style.left = r[0] * S + "px"; b.style.top = r[1] * S + "px";
    b.style.width = r[2] * S + "px"; b.style.height = r[3] * S + "px";
    b.style.setProperty("--bw", r[2] * S); b.style.setProperty("--bh", r[3] * S);
    const key = zoneKey(name, Z);
    if (html !== false && (b.dataset.zone !== key || b.dataset.key !== `${st.theme}|${st.page}|${tabOf(st.page)}` || html === true)) {
      b.innerHTML = blockHTML(name, Z) || "";
      b.dataset.zone = key; b.dataset.key = `${st.theme}|${st.page}|${tabOf(st.page)}`;
      if (name === "Header") setGlow(st.glow, true);
    }
  }
  function bounds(Z) {
    const { R } = compute(Z);
    let x0 = 0, y0 = 0, x1 = UW, y1 = UH;
    for (const k in R) { const r = R[k]; x0 = Math.min(x0, r[0]); y0 = Math.min(y0, r[1]); x1 = Math.max(x1, r[0] + r[2]); y1 = Math.max(y1, r[1] + r[3]); }
    return { x0: x0 - 10, y0: y0 - 10, x1: x1 + 10, y1: y1 + 10 };
  }
  function layout(Z, opts = {}) {
    const { R, c } = compute(Z);
    for (const name of ["Header", "Nav", "Tabs"]) if (name !== opts.skip) placeBlock(name, R[name], Z, opts.force ? true : undefined);
    // content rect, like Window:_Apply (the scroll frame is 4 units wider on the left)
    contentEl.style.left = (c.x - 4) * S + "px"; contentEl.style.top = c.y * S + "px";
    contentEl.style.width = (c.w + 8) * S + "px"; contentEl.style.height = c.h * S + "px";
    contentEl.style.setProperty("--cw", (c.w + 8) * S);
    st.c = c;
    updateBar();
    if (!opts.keepBox) frame(Z);
    return R;
  }
  function frame(Z) {
    const b = bounds(Z);
    st.box = b;
    const w = (b.x1 - b.x0) * S, h = (b.y1 - b.y0) * S;
    st.scale = Math.min(1, stage.clientWidth / w);
    world.style.transform = `translate(${-b.x0 * S + st.move.x}px, ${-b.y0 * S + st.move.y}px)`;
    rig.style.transform = `scale(${st.scale})`;
    fit.style.width = w * st.scale + "px"; fit.style.height = h * st.scale + "px";
  }
  function renderContent(anim) {
    const ct = D.content[`${st.theme}|${st.page}|${tabOf(st.page)}`];
    contentEl.innerHTML = ct ? ct.html : "";
    contentEl.dataset.canvas = ct ? ct.canvas : 0;
    contentEl.querySelectorAll('[data-n^="R|"]').forEach(applyValue);
    st.scrollY = 0; applyScroll();
    if (anim) contentEl.querySelectorAll('[data-n^="Section_"]').forEach((s, i) => { s.style.animationDelay = (i * 0.04) + "s"; s.classList.add("dx-in"); });
  }
  function renderWin() {
    winEl.innerHTML = D.win[st.theme];
    (q(winEl, "Win") || winEl).append(contentEl);
  }
  function renderAll(anim) {
    closePops();
    renderWin(); renderContent(anim);
    layout(st.Z, { force: true });
    setGlow(st.glow, true);
  }

  // ---------- scrolling content ----------
  function applyScroll() {
    const inner = contentEl.firstElementChild;
    if (inner) inner.style.transform = `translateY(${-st.scrollY}px)`;
    updateBar();
  }
  function maxScroll() { return Math.max(0, +contentEl.dataset.canvas - px(contentEl.style.height)); }
  function updateBar() {
    const bar = q(winEl, "Scrollbar"); if (!bar || !st.c) return;
    const c = st.c, canvas = +contentEl.dataset.canvas || 0, view = c.h * S;
    bar.style.display = canvas > view + 1 ? "" : "none";
    const h = Math.max(24 * S, view * view / Math.max(canvas, 1));
    const max = maxScroll();
    bar.style.left = (c.x + c.w + 14) * S + "px";
    bar.style.height = h + "px";
    bar.style.top = (c.y * S + (max > 0 ? st.scrollY / max : 0) * (view - h)) + "px";
  }
  contentEl.addEventListener("wheel", e => {
    const max = maxScroll(); if (max <= 0) return;
    const ny = Math.max(0, Math.min(max, st.scrollY + e.deltaY * 0.6 / st.scale));
    if (ny === st.scrollY) return;
    e.preventDefault(); e.stopPropagation(); st.scrollY = ny; applyScroll(); closePops();
  }, { passive: false });
  let ty = null;
  contentEl.addEventListener("touchstart", e => { ty = e.touches[0].clientY; }, { passive: true });
  contentEl.addEventListener("touchmove", e => {
    const max = maxScroll(); if (ty == null || max <= 0) return;
    const d = (ty - e.touches[0].clientY) / st.scale; ty = e.touches[0].clientY;
    const ny = Math.max(0, Math.min(max, st.scrollY + d));
    if (ny !== st.scrollY) { e.preventDefault(); st.scrollY = ny; applyScroll(); }
  }, { passive: false });

  // ---------- element values ----------
  const isOn = row => { const t = q(row, "Tick"); const im = t && t.querySelector(".im"); return !!im && px(im.style.opacity) > 0.5; };
  function paintToggle(row, on) {
    const look = D.meta.looks[st.theme][on ? "on" : "off"];
    const swap = (name, html) => {
      const old = q(row, name); if (!old || !html) return;
      const t = document.createElement("div"); t.innerHTML = html;
      const nu = t.firstElementChild;
      ["left", "top", "width", "height"].forEach(k => (nu.style[k] = old.style[k]));
      old.replaceWith(nu);
    };
    swap("Box", look.box); swap("CGlow", look.glow);
    const lab = q(row, "Label"); if (lab) lab.querySelector("span").style.color = look.label;
    const box = q(row, "Box"); if (box) { box.classList.remove("dx-pop"); void box.offsetWidth; box.classList.add("dx-pop"); }
  }
  function flipToggle(row) {
    const id = rowId(row), rec = rowMeta(id);
    const v = !(vals.has(id) ? vals.get(id) : isOn(row));
    vals.set(id, v); paintToggle(row, v); print(rec.Flag || rec.Title, v);
  }
  function fmt(rec, v) {
    const step = rec.Increment || 1;
    let s = step % 1 === 0 ? String(Math.round(v)) : v.toFixed(Math.max(1, String(step).length - 2));
    s += rec.Suffix || "";
    return rec.Paren === false ? s : `( ${s} )`;
  }
  function paintSlider(row, v) {
    const rec = rowMeta(rowId(row));
    const min = rec.Min || 0, max = rec.Max == null ? 100 : rec.Max;
    const tr = q(row, "Track"), fill = q(row, "Fill"), knob = q(row, "Knob"), val = q(row, "Val");
    if (!tr || !fill) return;
    const w = tr.getBoundingClientRect().width / st.scale, p = (v - min) / ((max - min) || 1);
    fill.style.width = (p * w) + "px";
    if (knob) knob.style.left = (p * w - px(knob.style.width) / 2) + "px";
    if (val) val.querySelector("span").textContent = fmt(rec, v);
  }
  function dragSlider(row, e) {
    const id = rowId(row), rec = rowMeta(id);
    const min = rec.Min || 0, max = rec.Max == null ? 100 : rec.Max, step = rec.Increment || 1;
    const tr = q(row, "Track");
    row.classList.add("dx-drag");
    const at = ev => {
      const r = tr.getBoundingClientRect();
      let v = min + (max - min) * Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width));
      v = +(Math.round(v / step) * step).toFixed(4);
      if (vals.get(id) === v) return;
      vals.set(id, v); paintSlider(row, v); print(rec.Flag || rec.Title, v);
    };
    at(e);
    const mv = ev => at(ev), up = () => { row.classList.remove("dx-drag"); removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); };
    addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up);
  }
  const fieldText = row => q(row, "FieldText").querySelector("span");
  function applyValue(row) {
    const id = rowId(row), kind = row.dataset.n.split("|")[1];
    if (!vals.has(id)) return;
    const v = vals.get(id);
    if (kind === "Toggle" && v !== isOn(row)) paintToggle(row, v);
    if (kind === "Slider") paintSlider(row, v);
    if (kind === "Dropdown") fieldText(row).textContent = v;
    if (kind === "Color") { const sw = q(row, "Swatch"); if (sw) { sw.style.background = `rgb(${v.join(",")})`; sw.style.boxShadow = `0 0 0 3.3px rgba(${v.join(",")},.5)`; } }
  }

  // ---------- popups ----------
  function closePops() {
    if (!st.open) return;
    const { pop, anchor } = st.open;
    pop.classList.add("dx-closing");
    setTimeout(() => pop.remove(), 160);
    if (anchor) { const row = anchor.closest('[data-n^="R|"]'); const ch = row && q(row, "Chev"); if (ch) ch.classList.remove("dx-flip"); }
    st.open = null;
  }
  function openPop(key, anchor) {
    const same = st.open && st.open.key === key;
    closePops();
    if (same) return null;
    const html = D.pops[`${st.theme}|pop|${key}`];
    if (!html) return null;
    const pop = el("div", "dx-popwrap");
    pop.innerHTML = html;
    // the popup was baked next to its anchor in the default layout; move it to where the anchor is now
    const base = D.anchors[`pop|${key}`];
    if (base && anchor) {
      const a = anchor.getBoundingClientRect(), w = winEl.getBoundingClientRect();
      pop.style.left = ((a.left - w.left) / st.scale - base[0]) + "px";
      pop.style.top = ((a.top - w.top) / st.scale - base[1]) + "px";
    }
    pops.append(pop);
    st.open = { key, pop, anchor };
    return pop;
  }
  function openDropdown(row) {
    const id = rowId(row), rec = rowMeta(id);
    const pop = openPop("dd|" + id, q(row, "Field"));
    if (!pop) return;
    const ch = q(row, "Chev"); if (ch) ch.classList.add("dx-flip");
    const opts = all(pop, "Opt");
    const text = o => o.querySelector('[data-n="OptText"] span');
    const geo = o => ["left", "top", "width", "height"].map(k => o.style[k]);
    let sel = opts.find(o => o.style.background) || null;
    const swapLook = (a, b) => {
      if (!a || !b || a === b) return;
      const sa = a.getAttribute("style"), sb = b.getAttribute("style"), ta = text(a).getAttribute("style"), tb = text(b).getAttribute("style");
      const ga = geo(a), gb = geo(b);
      a.setAttribute("style", sb); b.setAttribute("style", sa);
      ["left", "top", "width", "height"].forEach((k, i) => { a.style[k] = ga[i]; b.style[k] = gb[i]; });
      text(a).setAttribute("style", tb); text(b).setAttribute("style", ta);
    };
    const target = opts.find(o => text(o).textContent === fieldText(row).textContent);
    if (sel && target) { swapLook(sel, target); sel = target; }
    opts.forEach(o => o.addEventListener("click", ev => {
      ev.stopPropagation();
      const v = text(o).textContent;
      swapLook(sel, o); sel = o;
      vals.set(id, v); fieldText(row).textContent = v; print(rec.Flag || rec.Title, v);
      setTimeout(closePops, 140);
    }));
  }
  function hsv(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0; if (d) { if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h /= 6; if (h < 0) h += 1; } return [h, mx ? d / mx : 0, mx]; }
  function rgbOf(h, s, v) { const f = n => { const k = (n + h * 6) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return [f(5), f(3), f(1)].map(x => Math.round(x * 255)); }
  function openColor(key, anchor, start, onChange) {
    const pop = openPop(key, anchor);
    if (!pop) return;
    let [h, s, v] = hsv(...start);
    const sv = q(pop, "SV"), cur = q(pop, "SVCur"), hue = q(pop, "Hue"), hk = q(pop, "HueK"), al = q(pop, "Alpha"), hex = q(pop, "Hex");
    if (!sv || !hue) return;
    const draw = emit => {
      const c = rgbOf(h, s, v);
      sv.style.background = `rgb(${rgbOf(h, 1, 1).join(",")})`;
      if (cur) { cur.style.left = (s * px(sv.style.width) - px(cur.style.width) / 2) + "px"; cur.style.top = ((1 - v) * px(sv.style.height) - px(cur.style.height) / 2) + "px"; }
      if (hk) hk.style.left = (h * px(hue.style.width) - px(hk.style.width) / 2) + "px";
      if (al) { const f = [...al.children].find(k => k.classList.contains("g") && !k.dataset.n); if (f) f.style.background = `linear-gradient(90deg,rgba(${c.join(",")},0),rgb(${c.join(",")}))`; }
      if (hex) { const sp = hex.querySelector("span"); if (sp) sp.textContent = c.map(x => x.toString(16).padStart(2, "0")).join("").toUpperCase() + "FF"; }
      if (emit) onChange(c);
    };
    const drag = (target, fn) => target.addEventListener("pointerdown", e => {
      e.stopPropagation(); e.preventDefault(); fn(e);
      const mv = ev => fn(ev), up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); };
      addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up);
    });
    drag(sv, e => { const r = sv.getBoundingClientRect(); s = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); v = 1 - Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)); draw(true); });
    drag(hue, e => { const r = hue.getBoundingClientRect(); h = Math.max(0, Math.min(0.999, (e.clientX - r.left) / r.width)); draw(true); });
    draw(false);
  }
  function wireInline(pop) {
    pop.querySelectorAll('[data-n^="R|"]').forEach(applyValue);
    pop.addEventListener("click", e => { e.stopPropagation(); const row = e.target.closest('[data-n^="R|Toggle"]'); if (row) flipToggle(row); });
    pop.addEventListener("pointerdown", e => { const row = e.target.closest('[data-n^="R|Slider"]'); if (row) { e.preventDefault(); e.stopPropagation(); dragSlider(row, e); } });
  }
  function setGlow(g, quiet) {
    st.glow = g;
    ["Glow1", "Glow2"].forEach(n => { const e = q(winEl, n); if (e) e.style.opacity = g; });
    const hb = blocks.Header, sl = q(hb, "HSlider"), f = q(hb, "HSFill"), k = q(hb, "HSKnob");
    if (sl && f) f.style.width = (g * px(sl.style.width) || g * sl.getBoundingClientRect().width / st.scale) + "px";
    if (sl && k) k.style.left = (g * (px(sl.style.width) || sl.getBoundingClientRect().width / st.scale) - px(k.style.width) / 2) + "px";
    if (!quiet) print("glow", +g.toFixed(2));
  }

  // ---------- dragging blocks to another zone (like Window:_BlockDrag) ----------
  function local(e) {
    const w = winEl.getBoundingClientRect();
    return { x: (e.clientX - w.left) / (S * st.scale), y: (e.clientY - w.top) / (S * st.scale) };
  }
  function startBlockDrag(name, e) {
    const sx = e.clientX, sy = e.clientY;
    let dragging = false, cand = st.Z[name], grab, size;
    const b = blocks[name];
    const pid = e.pointerId;
    const mv = ev => {
      if (ev.pointerId !== pid) return;
      if (!dragging) {
        if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
        dragging = true; closePops();
        const r = compute(st.Z).R[name];
        const p0 = local(e);
        grab = { x: p0.x - r[0], y: p0.y - r[1] }; size = { w: r[2], h: r[3] };
        b.classList.add("dx-dragging"); rig.classList.add("dx-docking");
        showGhost(r);
      }
      const p = local(ev);
      const z = nearestZone(name, p.x, p.y) || cand;
      if (z !== cand) {
        cand = z;
        const Z = { ...st.Z, [name]: z };
        const R = layout(Z, { skip: name, keepBox: true });
        const r = R[name];
        showGhost(r);
        // keep the grab point under the cursor when the block changes shape
        grab = { x: Math.max(6, Math.min(r[2] - 6, grab.x / size.w * r[2])), y: Math.max(6, Math.min(r[3] - 6, grab.y / size.h * r[3])) };
        size = { w: r[2], h: r[3] };
        b.style.width = r[2] * S + "px"; b.style.height = r[3] * S + "px";
        b.style.setProperty("--bw", r[2] * S); b.style.setProperty("--bh", r[3] * S);
        b.innerHTML = blockHTML(name, Z) || ""; b.dataset.zone = zoneKey(name, Z);
        if (name === "Header") setGlow(st.glow, true);
      }
      b.style.left = (p.x - grab.x) * S + "px"; b.style.top = (p.y - grab.y) * S + "px";
    };
    const up = ev => {
      if (ev.pointerId !== pid) return;
      removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up);
      if (!dragging) return;
      b.classList.remove("dx-dragging"); rig.classList.remove("dx-docking");
      ghost.classList.remove("is-on");
      st.justDragged = true; setTimeout(() => (st.justDragged = false), 60);
      if (ev.type === "pointercancel") cand = st.Z[name];   // gesture was taken away: snap back, don't dock
      if (cand !== st.Z[name]) print(`SetZone("${name}")`, cand);
      st.Z = { ...st.Z, [name]: cand };
      layout(st.Z, { force: true });
    };
    addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up);
  }
  function showGhost(r) {
    ghost.classList.add("is-on");
    ghost.style.left = r[0] * S + "px"; ghost.style.top = r[1] * S + "px";
    ghost.style.width = r[2] * S + "px"; ghost.style.height = r[3] * S + "px";
  }

  // ---------- input ----------
  const OPENERS = /^(Field|Gear|Swatch|HDot1|HDot2|HKey)$/;
  rig.addEventListener("pointerdown", e => {
    const t = e.target.closest("[data-n]");
    if (st.open && !st.open.pop.contains(e.target) && !(t && OPENERS.test(t.dataset.n))) closePops();
    if (st.open && st.open.pop.contains(e.target)) return;
    const blk = e.target.closest(".dx-block");
    // header: only the logo + title grab it; page bar and tab bar: anywhere on them
    if (blk && (blk.dataset.block !== "Header" || e.target.closest('[data-n="HGrip"]'))) { startBlockDrag(blk.dataset.block, e); }
    const row = e.target.closest('[data-n^="R|Slider"]');
    if (row && !e.target.closest('[data-n="Label"], [data-n="Val"]')) { e.preventDefault(); dragSlider(row, e); return; }
    const sl = e.target.closest('[data-n="HSlider"]');
    if (sl) {
      e.preventDefault();
      const at = ev => { const r = sl.getBoundingClientRect(); setGlow(Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)), true); };
      at(e);
      const mv = ev => at(ev), up = () => { print("glow", +st.glow.toFixed(2)); removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); };
      addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up);
      return;
    }
    // move the whole menu from empty space in the window or the header bar (not sections or controls)
    if (blk && blk.dataset.block !== "Header") return;
    if (blk && t && t.dataset.n !== "Panel") return;
    if (!blk && (!winEl.contains(e.target) || e.target.closest('[data-n^="Section_"], [data-n^="R|"], [data-n="ResizeGrip"]'))) return;
    e.preventDefault();
    const sx = e.clientX, sy = e.clientY, ox = st.move.x, oy = st.move.y;
    let moving = false;
    const mv = ev => {
      if (!moving && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 3) return;
      moving = true; rig.classList.add("dx-moving");
      st.move.x = Math.max(-260, Math.min(260, ox + (ev.clientX - sx) / st.scale));
      st.move.y = Math.max(-140, Math.min(140, oy + (ev.clientY - sy) / st.scale));
      frame(st.Z);
    };
    const up = () => { rig.classList.remove("dx-moving"); removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); };
    addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up);
  });
  document.addEventListener("pointerdown", e => { if (st.open && !rig.contains(e.target)) closePops(); });

  rig.addEventListener("click", e => {
    if (st.justDragged) return;
    if (st.open && st.open.pop.contains(e.target)) return;
    const hit = e.target.closest('[data-n="Field"], [data-n="Gear"], [data-n="Swatch"], [data-n^="H"], [data-n^="Nav|"], [data-n^="Tab|"]') || e.target.closest("[data-n]");
    if (!hit) return;
    const n = hit.dataset.n;
    if (n.startsWith("Nav|")) { const p = +n.split("|")[1]; if (p !== st.page) { st.page = p; renderContent(true); layout(st.Z, { force: true }); print("page", MENU.pages[p - 1].Title); } return; }
    if (n.startsWith("Tab|")) { const [, p, t] = n.split("|"); if (tabOf(+p) !== +t) { st.tabs[p] = +t; renderContent(true); layout(st.Z, { force: true }); print("tab", MENU.pages[p - 1].tabs[t - 1].Title); } return; }
    if (n === "Gear") { const row = hit.closest('[data-n^="R|"]'); const pop = openPop("in|" + rowId(row), hit); if (pop) wireInline(pop); return; }
    if (n === "Field") { openDropdown(hit.closest('[data-n^="R|"]')); return; }
    if (n === "Swatch") {
      const row = hit.closest('[data-n^="R|"]'), id = rowId(row), rec = rowMeta(id);
      const start = vals.get(id) || (rec.Default ? [rec.Default.r, rec.Default.g, rec.Default.b] : [255, 255, 255]);
      openColor("cp|" + id, hit, start, c => { vals.set(id, c); hit.style.background = `rgb(${c.join(",")})`; hit.style.boxShadow = `0 0 0 3.3px rgba(${c.join(",")},.5)`; print(rec.Flag || rec.Title, { r: c[0], g: c[1], b: c[2] }); });
      return;
    }
    if (n === "HDot1" || n === "HDot2") {
      const one = n === "HDot1";
      openColor(one ? "dot1" : "dot2", hit, one ? st.a1 : st.a2, c => { if (one) st.a1 = c; else st.a2 = c; setAccent(); markPreset(); print(one ? "SetAccent A1" : "SetAccent A2", { r: c[0], g: c[1], b: c[2] }); });
      return;
    }
    if (n === "HMoon") { st.theme = st.theme === "Dark" ? "Light" : "Dark"; renderAll(false); markTheme(); print("SetTheme", st.theme); return; }
    if (n === "HKey") { openPop("hk", hit); return; }
    if (n === "HPin") { st.pinned = !st.pinned; root.classList.toggle("dx-pinned", st.pinned); print("SetPinned", st.pinned); return; }
    const row = hit.closest('[data-n^="R|Toggle"]');
    if (row && !e.target.closest('[data-n="Gear"]')) flipToggle(row);
  });

  // ---------- side controls ----------
  const presets = root.querySelectorAll("[data-accent]");
  function markPreset() { presets.forEach(b => b.classList.toggle("is-on", b.dataset.accent === st.a1.join(",") + "|" + st.a2.join(","))); }
  presets.forEach(b => b.addEventListener("click", () => {
    const [a, c] = b.dataset.accent.split("|").map(x => x.split(",").map(Number));
    st.a1 = a; st.a2 = c; setAccent(); markPreset(); print("SetAccent", b.textContent.trim());
  }));
  const themes = root.querySelectorAll("[data-theme-set]");
  function markTheme() { themes.forEach(b => b.classList.toggle("is-on", b.dataset.themeSet === st.theme)); }
  themes.forEach(b => b.addEventListener("click", () => { if (st.theme === b.dataset.themeSet) return; st.theme = b.dataset.themeSet; renderAll(false); markTheme(); print("SetTheme", st.theme); }));
  root.querySelectorAll("[data-layout]").forEach(b => b.addEventListener("click", () => {
    const [h, n, t] = b.dataset.layout.split(",");
    st.Z = { Header: h, Nav: n, Tabs: t }; st.move = { x: 0, y: 0 };
    closePops(); layout(st.Z, { force: true }); print("layout", b.textContent.trim());
  }));
  const clear = root.querySelector(".js-clear");
  if (clear) clear.addEventListener("click", () => { log.innerHTML = ""; });

  addEventListener("resize", () => frame(st.Z));
  if (window.ResizeObserver) new ResizeObserver(() => frame(st.Z)).observe(stage);

  setAccent(); markPreset(); markTheme();
  renderAll(false);
  print("loaded", "v1.14.4");
  }
})();
