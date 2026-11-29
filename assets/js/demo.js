// Exora live demo.
// Every frame of the menu was rendered from the real library (InFamous.lua + example.lua) and saved as HTML in
// assets/demo/states.js, so it looks exactly like the game. This file only wires up the clicks; the library's
// source never ships to the browser.
(() => {
  "use strict";
  const D = window.EXORA_DEMO;
  const root = document.querySelector(".js-demo");
  if (!D || !root) return;
  const MENU = {"window":{"Subtitle":"internal","Title":"Exora"},"pages":[{"tabs":[{"sections":[{"rows":[{"Default":true,"kind":"Toggle","inline":[{"Default":true,"kind":"Toggle","Title":"Extra check"},{"kind":"Toggle","Title":"Safe mode"},{"Default":45,"kind":"Slider","Suffix":"%","Paren":false,"Title":"Amount"},{"Options":["Default","Legit","Strict"],"kind":"Dropdown","Default":"Default","Title":"Profile"}],"Flag":"recoil","Title":"Enable recoil"},{"Default":true,"kind":"Toggle","Flag":"return","Title":"Return crosshair"},{"Default":100,"kind":"Slider","Suffix":"%","Flag":"sens","Title":"Sensitivity"},{"Default":70,"kind":"Slider","Suffix":"%","Title":"X-Axis"},{"Default":50,"kind":"Slider","Suffix":"%","Title":"Y-Axis"}],"Side":"Left","Title":"Recoil core"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Target prediction"},{"Default":true,"kind":"Toggle","Title":"Visible targets only"},{"Default":72,"kind":"Slider","Suffix":" deg","Max":180,"Min":1,"Paren":false,"Title":"Target field of view"},{"Options":["Lowest health","Closest","Crosshair","Highest threat"],"kind":"Dropdown","Default":"Lowest health","Title":"Target priority"}],"Side":"Left","Title":"Target acquisition"},{"rows":[{"Options":["Automatic","Rifles","SMGs","Pistols"],"kind":"Dropdown","Default":"Automatic","Title":"Weapon class"},{"Default":6,"kind":"Slider","Max":20,"Min":0,"Title":"Smoothing"},{"Default":true,"kind":"Toggle","Title":"Adaptive curve"}],"Side":"Left","Title":"Compensation profile"},{"rows":[{"Default":true,"kind":"Toggle","inline":[{"Default":true,"kind":"Toggle","Title":"Extra check"},{"kind":"Toggle","Title":"Safe mode"},{"Default":45,"kind":"Slider","Suffix":"%","Paren":false,"Title":"Amount"},{"Options":["Default","Legit","Strict"],"kind":"Dropdown","Default":"Default","Title":"Profile"}],"Title":"Enable trigger"},{"Default":0.8,"kind":"Slider","Suffix":" ms","Max":5,"Min":0,"Increment":0.1,"Title":"Delay before firing"},{"kind":"Toggle","Title":"Disable while flashed"},{"Default":true,"kind":"Toggle","Title":"Disable through smoke"}],"Side":"Right","Title":"Trigger discipline"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Auto switch"},{"Default":true,"kind":"Toggle","Title":"Limb priority"},{"Options":["Tap fire","Burst fire","Controlled"],"kind":"Dropdown","Default":"Tap fire","Title":"Trigger mode"}],"Side":"Right","Title":"Shot calibration"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Filter occluded targets"},{"kind":"Toggle","Title":"Prefire corners"},{"kind":"Toggle","Title":"Only spotted targets"}],"Side":"Right","Title":"Protection rules"}],"Title":"General","Short":"General"},{"sections":[{"rows":[{"Default":true,"kind":"Toggle","Title":"Raw input"},{"kind":"Toggle","Title":"Mouse acceleration"},{"Default":4,"kind":"Slider","Suffix":" ms","Max":50,"Min":0,"Title":"Input delay"}],"Side":"Left","Title":"Input"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Hit sound"},{"Default":true,"kind":"Toggle","Title":"Hit markers"},{"Options":["Cross","Dot","Ring"],"kind":"Dropdown","Default":"Cross","Title":"Marker style"}],"Side":"Right","Title":"Feedback"}],"Title":"Miscellaneous","Short":"Misc"}],"Icon":"aimbot","Title":"Aimbot"},{"tabs":[{"Title":"Overview","sections":[{"rows":[{"Default":true,"kind":"Toggle","inline":[{"Default":true,"kind":"Toggle","Title":"Extra check"},{"kind":"Toggle","Title":"Safe mode"},{"Default":45,"kind":"Slider","Suffix":"%","Paren":false,"Title":"Amount"},{"Options":["Default","Legit","Strict"],"kind":"Dropdown","Default":"Default","Title":"Profile"}],"Title":"Player boxes"},{"Default":true,"kind":"Toggle","Title":"Player names"},{"Default":true,"kind":"Toggle","Title":"Health bar"},{"Default":true,"kind":"Toggle","Title":"Armor bar"}],"Side":"Left","Title":"Player overlay"},{"rows":[{"kind":"Toggle","Title":"Health number"},{"Default":true,"kind":"Toggle","Title":"Distance labels"},{"Default":{"r":255,"g":96,"b":40},"kind":"ColorPicker","Title":"Box color"}],"Side":"Left","Title":"Player details"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Skeleton"},{"Default":true,"kind":"Toggle","Title":"Head tracker"},{"Default":true,"kind":"Toggle","Title":"Tracers"},{"Default":true,"kind":"Toggle","Title":"Visible only glow"}],"Side":"Right","Title":"Player filters"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Draw teammates"},{"kind":"Toggle","Title":"Only spotted targets"}],"Side":"Right","Title":"Player routing"}]},{"Title":"Options","sections":[{"rows":[{"Default":400,"kind":"Slider","Suffix":" m","Max":1000,"Min":50,"Paren":false,"Title":"Max distance"},{"Options":["Corners","Full","3D"],"kind":"Dropdown","Default":"Corners","Title":"Box style"}],"Side":"Left","Title":"Rendering"},{"rows":[{"Default":12,"kind":"Slider","Max":18,"Min":8,"Title":"Font size"},{"Default":true,"kind":"Toggle","Title":"Outline text"}],"Side":"Right","Title":"Text"}]}],"Icon":"players","Title":"Players"},{"tabs":[{"Title":"Overview","sections":[{"rows":[{"Default":true,"kind":"Toggle","Title":"Bomb marker"},{"Default":true,"kind":"Toggle","Title":"Bomb window"},{"Default":true,"kind":"Toggle","Title":"Bomb timer"},{"Default":true,"kind":"Toggle","Title":"Radar"}],"Side":"Left","Title":"World overlay"},{"rows":[{"Default":true,"kind":"Toggle","Title":"World items"},{"Default":true,"kind":"Toggle","Title":"World exits"},{"Default":250,"kind":"Slider","Suffix":" m","Max":500,"Min":0,"Paren":false,"Title":"Item distance"},{"Default":true,"kind":"Toggle","Title":"Dropped weapons"}],"Side":"Left","Title":"Item overlay"},{"rows":[{"Options":["Default","Competitive","Casual"],"kind":"Dropdown","Default":"Default","Title":"World profile"}],"Side":"Left","Title":"World profile"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Spectator list"},{"kind":"Toggle","Title":"Detailed spectators"},{"Default":true,"kind":"Toggle","Title":"Self only spectators"},{"kind":"Toggle","Title":"Velocity graph"}],"Side":"Right","Title":"World filters"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Objective pulse"},{"Default":true,"kind":"Toggle","Title":"Dropped weapons"},{"Default":true,"kind":"Toggle","Title":"Bomb window"},{"Default":450,"kind":"Slider","Suffix":" m","Max":1000,"Min":0,"Paren":false,"Title":"Glow distance"}],"Side":"Right","Title":"Objective layer"},{"rows":[{"kind":"Toggle","Title":"No-rotate radar"},{"Default":true,"kind":"Toggle","Title":"Capture pings"}],"Side":"Right","Title":"World sync"}]},{"Title":"Options","sections":[{"rows":[{"kind":"Toggle","Title":"Fullbright"},{"Default":1,"kind":"Slider","Max":3,"Min":0,"Increment":0.1,"Title":"Brightness"},{"Default":{"r":120,"g":130,"b":150},"kind":"ColorPicker","Title":"Ambient"}],"Side":"Left","Title":"Lighting"}]}],"Icon":"world","Title":"World"},{"tabs":[{"Title":"Overview","sections":[{"rows":[{"Default":true,"kind":"Toggle","Title":"Watermark"},{"kind":"Toggle","Title":"Stream proof"},{"Default":true,"kind":"Toggle","Title":"VSync"},{"Default":true,"kind":"Toggle","Title":"Free CPU"}],"Side":"Left","Title":"Interface"},{"rows":[{"Default":448,"kind":"Slider","Min":400,"Max":1000,"Paren":false,"Increment":1,"Title":"Menu width"},{"Default":359,"kind":"Slider","Min":300,"Max":760,"Paren":false,"Increment":1,"Title":"Menu height"},{"Default":100,"kind":"Slider","Suffix":"%","Max":100,"Min":20,"Paren":false,"Title":"Menu opacity"},{"Options":["Dark","Light"],"kind":"Dropdown","Default":"Dark","Title":"Theme profile"},{"Default":true,"kind":"Toggle","Title":"Pinned menu follows you"},{"Default":true,"kind":"Toggle","Title":"Pinned menu levitates"},{"Default":true,"kind":"Toggle","Title":"Show pin bar"},{"Default":false,"kind":"Toggle","Title":"Snap pinned menu to surfaces"}],"Side":"Left","Title":"Menu style"},{"rows":[{"kind":"Toggle","Title":"No-rotate radar"},{"Default":true,"kind":"Toggle","Title":"Name flag"},{"kind":"Toggle","Title":"Weapon flag"},{"kind":"Toggle","Title":"Ammo flag"}],"Side":"Right","Title":"Perspective"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Capture alerts"},{"Default":true,"kind":"Toggle","Title":"Clickthrough idle"}],"Side":"Right","Title":"Runtime"}]},{"Title":"Options","sections":[{"rows":[{"Options":["Top","TopOut","Right","RightOut"],"kind":"Dropdown","Default":"Top","Title":"Header"},{"Options":["LeftOut","Left","RightOut","Bottom","TopOut"],"kind":"Dropdown","Default":"LeftOut","Title":"Navigation"},{"Options":["Top","TopOut","Bottom","Left","RightOut"],"kind":"Dropdown","Default":"Top","Title":"Tabs"}],"Side":"Left","Title":"Layout"},{"rows":[{"kind":"Button","Title":"Ember"},{"kind":"Button","Title":"Violet"},{"kind":"Button","Title":"Ice"}],"Side":"Right","Title":"Accent"}]}],"Icon":"settings","Title":"Settings"},{"tabs":[{"Title":"Overview","sections":[{"rows":[{"Default":true,"kind":"Toggle","Title":"Ready status"},{"Default":true,"kind":"Toggle","Title":"Invite notifications"},{"Default":true,"kind":"Toggle","Title":"Private party"},{"Default":true,"kind":"Toggle","Title":"Queue presence"}],"Side":"Left","Title":"Lobby status"},{"rows":[{"Options":["Auto","Europe","North America","Asia"],"kind":"Dropdown","Default":"Auto","Title":"Queue region"},{"Default":1,"kind":"Slider","Suffix":" s","Min":0,"Max":5,"Paren":false,"Increment":0.1,"Title":"Accept delay"}],"Side":"Left","Title":"Queue setup"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Auto ready"},{"Default":true,"kind":"Toggle","Title":"Party notifications"},{"Options":["Default","Ranked","Casual"],"kind":"Dropdown","Default":"Default","Title":"Lobby profile"},{"Default":true,"kind":"Toggle","Title":"Party sync"}],"Side":"Right","Title":"Matchmaking"},{"rows":[{"Default":true,"kind":"Toggle","Title":"Load on launch"},{"Default":true,"kind":"Toggle","Title":"Queue banner"}],"Side":"Right","Title":"Session automation"}]},{"Title":"Options","sections":[{"rows":[{"Default":5,"kind":"Slider","Max":5,"Min":1,"Title":"Party size"},{"Default":true,"kind":"Toggle","Title":"Friends only"}],"Side":"Left","Title":"Party"}]}],"Icon":"lobby","Title":"Lobby"},{"tabs":[{"Title":"Configs","sections":[{"rows":[{"Options":["default","legit","rage"],"kind":"Dropdown","Default":"default","Title":"Profile"},{"kind":"Button","Title":"Save"},{"kind":"Button","Title":"Load"}],"Side":"Left","Title":"Profiles"},{"rows":[{"kind":"Label","Title":"Drag the logo, the navigation or the tabs to dock them anywhere"},{"kind":"Label","Title":"Keyboard icon: record a combo and drop it on a toggle"},{"kind":"Label","Title":"Drag a binding onto the bin to remove it"}],"Side":"Right","Title":"Hints"}]}],"Icon":"config","Title":"Config"}]};   // element settings (min, max, suffix...) from example.lua

  const stage = root.querySelector(".js-demo-stage");
  const log = root.querySelector(".js-log");
  const W = D.meta.w, H = D.meta.h;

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

  // ---------- frame ----------
  const fit = document.createElement("div"); fit.className = "dx-fit";
  const rig = document.createElement("div"); rig.className = "dx-rig";
  rig.style.width = W + "px"; rig.style.height = H + "px";
  const menu = document.createElement("div"); menu.className = "dx-menu";
  const pops = document.createElement("div"); pops.className = "dx-pops";
  rig.append(menu, pops);
  fit.append(rig);
  stage.append(fit);
  let scale = 1;
  function resize() {
    scale = Math.min(1, stage.clientWidth / W);
    rig.style.transform = `scale(${scale})`;
    fit.style.width = W * scale + "px";
    fit.style.height = H * scale + "px";
  }
  addEventListener("resize", resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);

  // ---------- state ----------
  const S = { scrollY: 0, theme: "Dark", page: 1, tabs: {}, a1: [245, 245, 248], a2: [150, 150, 158], glow: 1, pinned: false, open: null };
  const vals = new Map();      // row id -> value the user set
  function rowMeta(id) {
    const [p, t, s, r, i] = id.split(".");
    const sec = MENU.pages[p - 1].tabs[t - 1].sections[s - 1];
    let rec = sec.rows[r - 1];
    if (i) rec = (rec.inline || [])[+i.slice(1) - 1];
    return rec || {};
  }
  const q = (el, n) => el.querySelector(`[data-n="${n}"]`);
  const all = (el, n) => [...el.querySelectorAll(`[data-n="${n}"]`)];
  const rowId = el => el.dataset.n.split("|")[2];
  const px = v => parseFloat(v) || 0;
  function setAccent() {
    root.style.setProperty("--a1", `rgb(${S.a1.join(",")})`);
    root.style.setProperty("--a2", `rgb(${S.a2.join(",")})`);
  }

  // ---------- toggles ----------
  const isOn = row => { const t = q(row, "Tick"); const im = t && t.querySelector(".im"); return !!im && px(im.style.opacity) > 0.5; };
  function paintToggle(row, on) {
    const look = D.meta.looks[S.theme][on ? "on" : "off"];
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
  function flipToggle(row, quietName) {
    const id = rowId(row), rec = rowMeta(id);
    const v = !(vals.has(id) ? vals.get(id) : isOn(row));
    vals.set(id, v); paintToggle(row, v); print(quietName || rec.Flag || rec.Title, v);
  }

  // ---------- sliders ----------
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
    const w = px(tr.style.width), p = (v - min) / ((max - min) || 1);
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
    const mv = ev => at(ev), up = () => { row.classList.remove("dx-drag"); removeEventListener("pointermove", mv); removeEventListener("pointerup", up); };
    addEventListener("pointermove", mv); addEventListener("pointerup", up);
  }

  // ---------- dropdowns ----------
  const fieldText = row => q(row, "FieldText").querySelector("span");
  const paintDropdown = (row, v) => { fieldText(row).textContent = v; };

  // ---------- popups ----------
  function closePops() {
    if (!S.open) return;
    const { el, anchor } = S.open;
    el.classList.add("dx-closing");
    setTimeout(() => el.remove(), 160);
    if (anchor) { const ch = q(anchor, "Chev"); if (ch) ch.classList.remove("dx-flip"); }
    S.open = null;
  }
  function openPop(key, anchor) {
    const same = S.open && S.open.key === key;
    closePops();
    if (same) return null;
    const html = D.pops[`${S.theme}|pop|${key}`];
    if (!html) return null;
    const el = document.createElement("div"); el.className = "dx-popwrap";
    el.innerHTML = html;
    if (anchor && anchor.closest && anchor.closest('[data-n="Content"]')) el.style.top = (-S.scrollY) + "px";
    pops.append(el);
    S.open = { key, el, anchor };
    return el;
  }
  function openDropdown(row) {
    const id = rowId(row), rec = rowMeta(id);
    const el = openPop("dd|" + id, row);
    if (!el) return;
    const ch = q(row, "Chev"); if (ch) ch.classList.add("dx-flip");
    const opts = all(el, "Opt");
    const text = o => o.querySelector('[data-n="OptText"] span');
    const geo = o => ["left", "top", "width", "height"].map(k => o.style[k]);
    // the baked popup shows the default as selected; move that look to the current value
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
      vals.set(id, v); paintDropdown(row, v); print(rec.Flag || rec.Title, v);
      setTimeout(closePops, 140);
    }));
  }
  // colour picker: header dots and colour rows
  function hsv(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0; if (d) { if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h /= 6; if (h < 0) h += 1; } return [h, mx ? d / mx : 0, mx]; }
  function rgbOf(h, s, v) { const f = n => { const k = (n + h * 6) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return [f(5), f(3), f(1)].map(x => Math.round(x * 255)); }
  function openColor(key, anchor, start, onChange) {
    const el = openPop(key, anchor);
    if (!el) return;
    let [h, s, v] = hsv(...start);
    const sv = q(el, "SV"), cur = q(el, "SVCur"), hue = q(el, "Hue"), hk = q(el, "HueK"), al = q(el, "Alpha"), hex = q(el, "Hex");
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
      const mv = ev => fn(ev), up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); };
      addEventListener("pointermove", mv); addEventListener("pointerup", up);
    });
    drag(sv, e => { const r = sv.getBoundingClientRect(); s = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); v = 1 - Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)); draw(true); });
    drag(hue, e => { const r = hue.getBoundingClientRect(); h = Math.max(0, Math.min(0.999, (e.clientX - r.left) / r.width)); draw(true); });
    draw(false);
  }
  function wireInline(pop) {
    pop.querySelectorAll('[data-n^="R|"]').forEach(row => {
      const id = rowId(row), kind = row.dataset.n.split("|")[1];
      if (!vals.has(id)) return;
      const v = vals.get(id);
      if (kind === "Toggle" && v !== isOn(row)) paintToggle(row, v);
      if (kind === "Slider") paintSlider(row, v);
      if (kind === "Dropdown") paintDropdown(row, v);
    });
    pop.addEventListener("click", e => {
      e.stopPropagation();
      const row = e.target.closest('[data-n^="R|Toggle"]');
      if (row) flipToggle(row);
    });
    pop.addEventListener("pointerdown", e => {
      const row = e.target.closest('[data-n^="R|Slider"]');
      if (row) { e.preventDefault(); e.stopPropagation(); dragSlider(row, e); }
    });
  }

  // ---------- page / tab / theme ----------
  function render(anim) {
    closePops();
    const tab = S.tabs[S.page] || 1;
    menu.innerHTML = D.states[`${S.theme}|${S.page}|${tab}`] || "";
    menu.querySelectorAll('[data-n^="R|"]').forEach(row => {
      const id = rowId(row), kind = row.dataset.n.split("|")[1];
      if (!vals.has(id)) return;
      const v = vals.get(id);
      if (kind === "Toggle" && v !== isOn(row)) paintToggle(row, v);
      if (kind === "Slider") paintSlider(row, v);
      if (kind === "Dropdown") paintDropdown(row, v);
      if (kind === "Color") { const sw = q(row, "Swatch"); if (sw) { sw.style.background = `rgb(${v.join(",")})`; sw.style.boxShadow = `0 0 0 3.3px rgba(${v.join(",")},.5)`; } }
    });
    setGlow(S.glow, true);
    wireScroll();
    if (anim) menu.querySelectorAll('[data-n^="Section_"]').forEach((s, i) => { s.style.animationDelay = (i * 0.04) + "s"; s.classList.add("dx-in"); });
  }
  function setGlow(g, quiet) {
    S.glow = g;
    ["Glow1", "Glow2"].forEach(n => { const e = q(menu, n); if (e) e.style.opacity = g; });
    const sl = q(menu, "HSlider"), f = q(menu, "HSFill"), k = q(menu, "HSKnob");
    if (sl && f) f.style.width = (g * px(sl.style.width)) + "px";
    if (sl && k) k.style.left = (g * px(sl.style.width) - px(k.style.width) / 2) + "px";
    if (!quiet) print("glow", +g.toFixed(2));
  }
  // the content scrolls with the wheel or a finger, like the ScrollingFrame in game
  function wireScroll() {
    const sc = q(menu, "Content");
    if (!sc) return;
    const max = Math.max(0, +sc.dataset.scroll - px(sc.style.height));
    const inner = sc.firstElementChild, bar = q(menu, "Scrollbar");
    const view = px(sc.style.height), barH = bar ? px(bar.style.height) : 0, barTop = bar ? px(bar.style.top) : 0;
    let y = 0;
    S.scrollY = 0;
    const apply = () => {
      S.scrollY = y;
      if (inner) inner.style.transform = `translateY(${-y}px)`;
      if (bar && max > 0) bar.style.top = (barTop + (y / max) * (view - barH)) + "px";
    };
    sc.addEventListener("wheel", e => {
      if (max <= 0) return;
      const ny = Math.max(0, Math.min(max, y + e.deltaY * 0.6 / scale));
      if (ny === y) return;          // at the end: let the page scroll on
      e.preventDefault(); e.stopPropagation(); y = ny; apply(); closePops();
    }, { passive: false });
    let ty = null;
    sc.addEventListener("touchstart", e => { ty = e.touches[0].clientY; }, { passive: true });
    sc.addEventListener("touchmove", e => {
      if (ty == null || max <= 0) return;
      const d = (ty - e.touches[0].clientY) / scale; ty = e.touches[0].clientY;
      const ny = Math.max(0, Math.min(max, y + d));
      if (ny !== y) { e.preventDefault(); y = ny; apply(); }
    }, { passive: false });
    apply();
  }

  // ---------- input ----------
  const OPENERS = /^(Field|Gear|Swatch|HDot1|HDot2|HKey)$/;
  let moved = { x: 0, y: 0 };
  rig.addEventListener("pointerdown", e => {
    const t = e.target.closest("[data-n]");
    if (S.open && !S.open.el.contains(e.target) && !(t && OPENERS.test(t.dataset.n))) closePops();
    if (S.open && S.open.el.contains(e.target)) return;
    // sliders
    const row = e.target.closest('[data-n^="R|Slider"]');
    if (row && !e.target.closest('[data-n="Label"], [data-n="Val"]')) { e.preventDefault(); dragSlider(row, e); return; }
    // glow slider in the header
    const sl = e.target.closest('[data-n="HSlider"]');
    if (sl) {
      e.preventDefault();
      const at = ev => { const r = sl.getBoundingClientRect(); setGlow(Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)), true); };
      at(e);
      const mv = ev => at(ev), up = () => { print("glow", +S.glow.toFixed(2)); removeEventListener("pointermove", mv); removeEventListener("pointerup", up); };
      addEventListener("pointermove", mv); addEventListener("pointerup", up);
      return;
    }
    // drag the whole menu by the top strip of the window, like in game
    const win = q(menu, "Win");
    if (!win || (t && /^(H(?!Logo)|Tab\||Nav\|)/.test(t.dataset.n))) return;
    const r = win.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.top + 58 * scale) return;
    e.preventDefault();
    const sx = e.clientX, sy = e.clientY, ox = moved.x, oy = moved.y;
    rig.classList.add("dx-moving");
    const mv = ev => {
      moved.x = Math.max(-200, Math.min(200, ox + (ev.clientX - sx) / scale));
      moved.y = Math.max(-110, Math.min(110, oy + (ev.clientY - sy) / scale));
      menu.style.translate = pops.style.translate = `${moved.x}px ${moved.y}px`;
    };
    const up = () => { rig.classList.remove("dx-moving"); removeEventListener("pointermove", mv); removeEventListener("pointerup", up); };
    addEventListener("pointermove", mv); addEventListener("pointerup", up);
  });
  document.addEventListener("pointerdown", e => { if (S.open && !rig.contains(e.target)) closePops(); });

  rig.addEventListener("click", e => {
    if (S.open && S.open.el.contains(e.target)) return;
    const el = e.target.closest('[data-n="Field"], [data-n="Gear"], [data-n="Swatch"], [data-n^="H"], [data-n^="Nav|"], [data-n^="Tab|"]') || e.target.closest("[data-n]");
    if (!el) return;
    const n = el.dataset.n;
    if (n.startsWith("Nav|")) { const p = +n.split("|")[1]; if (p !== S.page) { S.page = p; render(true); print("page", MENU.pages[p - 1].Title); } return; }
    if (n.startsWith("Tab|")) { const [, p, t] = n.split("|"); if ((S.tabs[p] || 1) !== +t) { S.tabs[p] = +t; render(true); print("tab", MENU.pages[p - 1].tabs[t - 1].Title); } return; }
    if (n === "Gear") { const row = el.closest('[data-n^="R|"]'); const pop = openPop("in|" + rowId(row), el); if (pop) wireInline(pop); return; }
    if (n === "Field") { openDropdown(el.closest('[data-n^="R|"]')); return; }
    if (n === "Swatch") {
      const row = el.closest('[data-n^="R|"]'), id = rowId(row), rec = rowMeta(id);
      const start = vals.get(id) || (rec.Default ? [rec.Default.r, rec.Default.g, rec.Default.b] : [255, 255, 255]);
      openColor("cp|" + id, el, start, c => { vals.set(id, c); el.style.background = `rgb(${c.join(",")})`; el.style.boxShadow = `0 0 0 3.3px rgba(${c.join(",")},.5)`; print(rec.Flag || rec.Title, { r: c[0], g: c[1], b: c[2] }); });
      return;
    }
    if (n === "HDot1" || n === "HDot2") {
      const one = n === "HDot1";
      openColor(one ? "dot1" : "dot2", el, one ? S.a1 : S.a2, c => { if (one) S.a1 = c; else S.a2 = c; setAccent(); markPreset(); print(one ? "SetAccent A1" : "SetAccent A2", { r: c[0], g: c[1], b: c[2] }); });
      return;
    }
    if (n === "HMoon") { S.theme = S.theme === "Dark" ? "Light" : "Dark"; render(false); markTheme(); print("SetTheme", S.theme); return; }
    if (n === "HKey") { openPop("hk", el); return; }
    if (n === "HPin") { S.pinned = !S.pinned; root.classList.toggle("dx-pinned", S.pinned); print("SetPinned", S.pinned); return; }
    const row = el.closest('[data-n^="R|Toggle"]');
    if (row && !e.target.closest('[data-n="Gear"]')) flipToggle(row);
  });

  // ---------- side controls ----------
  const presets = root.querySelectorAll("[data-accent]");
  function markPreset() { presets.forEach(b => b.classList.toggle("is-on", b.dataset.accent === S.a1.join(",") + "|" + S.a2.join(","))); }
  presets.forEach(b => b.addEventListener("click", () => {
    const [a, c] = b.dataset.accent.split("|").map(x => x.split(",").map(Number));
    S.a1 = a; S.a2 = c; setAccent(); markPreset(); print("SetAccent", b.textContent.trim());
  }));
  const themes = root.querySelectorAll("[data-theme-set]");
  function markTheme() { themes.forEach(b => b.classList.toggle("is-on", b.dataset.themeSet === S.theme)); }
  themes.forEach(b => b.addEventListener("click", () => { if (S.theme === b.dataset.themeSet) return; S.theme = b.dataset.themeSet; render(false); markTheme(); print("SetTheme", S.theme); }));
  const clear = root.querySelector(".js-clear");
  if (clear) clear.addEventListener("click", () => { log.innerHTML = ""; });

  setAccent(); markPreset(); markTheme();
  resize();
  render(false);
  print("loaded", "v1.14.4");
})();
