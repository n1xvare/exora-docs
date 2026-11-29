// Exora site: preloader, scroll-driven scenes, reveals, counters, cursor. No libraries.
(() => {
  "use strict";
  // Put the Discord invite here; every "Buy" button uses it.
  const DISCORD_URL = "#price";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => 1 - Math.pow(1 - t, 3);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  $$(".js-buy").forEach(a => { if (DISCORD_URL !== "#price") a.href = DISCORD_URL; else { a.href = "#price"; a.removeAttribute("target"); } });

  // ---------- image sequence for the 3D section ----------
  const SEQ = 77;
  const frames = [];
  let framesLoaded = 0;
  const seqSrc = i => `assets/seq/f${String(i + 1).padStart(3, "0")}.jpg`;
  function loadFrames() {
    for (let i = 0; i < SEQ; i++) {
      const im = new Image();
      im.decoding = "async";
      im.onload = im.onerror = () => { framesLoaded++; };
      im.src = seqSrc(i);
      frames[i] = im;
    }
  }

  // ---------- preloader ----------
  const countEl = $(".js-count");
  const barEl = $(".loader__bar i");
  const critical = $$(".hero img");
  let shown = 0;
  const started = performance.now();
  loadFrames();
  function loaderTick(now) {
    const imgsDone = critical.filter(i => i.complete).length / Math.max(1, critical.length);
    const real = 0.55 * imgsDone + 0.45 * (framesLoaded / SEQ);
    const timeCap = clamp((now - started) / 1800, 0, 1);       // never faster than ~1.8 s
    const target = Math.min(real, timeCap, 1);
    shown = lerp(shown, target, 0.12);
    if (target >= 1 && shown > 0.995) shown = 1;
    const n = Math.round(shown * 100);
    countEl.textContent = String(n).padStart(3, "0");
    barEl.style.width = n + "%";
    const giveUp = now - started > 7000;                      // slow network: don't hold the page forever
    if (shown >= 1 || giveUp) {
      countEl.textContent = "100"; barEl.style.width = "100%";
      setTimeout(() => {
        document.body.classList.add("is-ready");
        document.body.classList.remove("is-loading");
        setTimeout(() => { const l = $(".loader"); if (l) l.style.display = "none"; }, 1400);
      }, 250);
      return;
    }
    requestAnimationFrame(loaderTick);
  }
  requestAnimationFrame(loaderTick);

  // ---------- word split for the statement ----------
  const words = $(".js-words");
  if (words) {
    words.innerHTML = words.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(" ");
  }
  const wordEls = $$(".statement__text .w");

  // ---------- scroll scenes ----------
  const scenes = $$("[data-scrub]");
  const progress = el => {
    const r = el.getBoundingClientRect();
    const total = el.offsetHeight - innerHeight;
    return total > 0 ? clamp(-r.top / total, 0, 1) : 0;
  };
  const heroSec = $(".hero"), heroScreen = $(".js-hero-screen"), heroTitle = $(".hero__title");
  const statSec = $(".statement");
  const featSec = $(".features"), track = $(".js-track"), featNum = $(".js-feat-num");
  const worldSec = $(".world"), canvas = $(".js-seq"), steps = $$(".js-steps li"), worldBar = $(".js-world-bar");
  const ctx = canvas && canvas.getContext("2d");
  const marquee = $(".js-marquee");

  const smooth = { hero: 0, feat: 0, world: 0, mq: 0 };
  let lastY = scrollY, velocity = 0, lastFrame = -1;

  function drawFrame(i) {
    const im = frames[i];
    if (!ctx || !im || !im.complete || !im.naturalWidth) return false;
    const cw = canvas.clientWidth, ch = canvas.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) { canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr); }
    const s = Math.max(canvas.width / im.naturalWidth, canvas.height / im.naturalHeight);
    const w = im.naturalWidth * s, h = im.naturalHeight * s;
    ctx.drawImage(im, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    return true;
  }

  function frame() {
    const y = scrollY;
    velocity = lerp(velocity, y - lastY, 0.1);
    lastY = y;

    // hero: the screenshot starts laid back in 3D and stands up; the title slides away
    if (heroSec) {
      smooth.hero = lerp(smooth.hero, progress(heroSec), reduced ? 1 : 0.14);
      const p = ease(clamp(smooth.hero / 0.7, 0, 1));
      heroScreen.style.transform = `translateY(${lerp(0, -30, p)}vh) rotateX(${lerp(58, 0, p)}deg) scale(${lerp(0.82, 1, p)})`;
      heroTitle.style.transform = `translateY(${lerp(0, -18, p)}vh) scale(${lerp(1, 0.86, p)})`;
      heroTitle.style.opacity = String(lerp(1, 0.08, p));
    }

    // statement: words light up one by one
    if (statSec && wordEls.length) {
      const p = clamp(progress(statSec) * 1.25, 0, 1);
      const lit = Math.floor(p * wordEls.length);
      wordEls.forEach((w, i) => w.classList.toggle("on", i < lit));
    }

    // features: vertical scroll moves the track sideways
    if (featSec && track) {
      smooth.feat = lerp(smooth.feat, progress(featSec), reduced ? 1 : 0.12);
      const max = track.scrollWidth - innerWidth;
      track.style.transform = `translate3d(${-smooth.feat * Math.max(0, max)}px,0,0)`;
      const n = clamp(Math.round(smooth.feat * 4) + 1, 1, 5);
      featNum.textContent = String(n).padStart(2, "0");
    }

    // 3D: real footage of the pinned panel, one frame per scroll step
    if (worldSec && ctx) {
      smooth.world = lerp(smooth.world, progress(worldSec), reduced ? 1 : 0.15);
      const p = smooth.world;
      const i = clamp(Math.round(p * (SEQ - 1)), 0, SEQ - 1);
      if (i !== lastFrame && drawFrame(i)) lastFrame = i;
      if (lastFrame < 0) drawFrame(0) && (lastFrame = 0);
      const s = clamp(Math.floor(p * steps.length), 0, steps.length - 1);
      steps.forEach((li, k) => li.classList.toggle("on", k === s));
      worldBar.style.width = (p * 100) + "%";
    }

    // marquee: drifts on its own, speeds up and flips with scroll
    if (marquee) {
      const half = marquee.scrollWidth / 2;
      const dir = velocity < -0.5 ? 1 : -1;                     // scrolling up reverses it
      smooth.mq += dir * (0.6 + Math.abs(velocity) * 0.4);
      if (smooth.mq <= -half) smooth.mq += half;
      if (smooth.mq > 0) smooth.mq -= half;
      marquee.style.transform = `translate3d(${smooth.mq}px,0,0) skewX(${clamp(-velocity * 0.25, -8, 8)}deg)`;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  addEventListener("resize", () => { lastFrame = -1; });

  // ---------- reveal on view ----------
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal, .reveal-line").forEach(el => { if (!el.closest(".hero")) io.observe(el); });

  // ---------- counters ----------
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.to, t0 = performance.now(), dur = 1600;
    const step = now => {
      const t = clamp((now - t0) / dur, 0, 1);
      el.textContent = Math.round(ease(t) * to);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  $$(".js-num").forEach(el => cio.observe(el));

  // ---------- cursor + magnetic buttons ----------
  const cur = $(".cursor");
  if (cur && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; cur.classList.add("is-on"); });
    document.addEventListener("mouseleave", () => cur.classList.remove("is-on"));
    (function loop() {
      cx = lerp(cx, mx, 0.2); cy = lerp(cy, my, 0.2);
      cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      requestAnimationFrame(loop);
    })();
    $$("a, button").forEach(el => {
      el.addEventListener("mouseenter", () => cur.classList.add("is-big"));
      el.addEventListener("mouseleave", () => cur.classList.remove("is-big"));
    });
    $$(".magnetic").forEach(el => {
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.25}px, ${dy * 0.3}px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)"; el.style.transform = ""; setTimeout(() => { el.style.transition = ""; }, 600); });
    });
  }

  // ---------- video: load YouTube only on click ----------
  const vid = $(".js-video");
  if (vid) vid.addEventListener("click", () => {
    vid.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${vid.dataset.id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Exora showcase"></iframe>`;
  }, { once: true });
})();
