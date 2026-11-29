// Exora landing page. GSAP + ScrollTrigger + ScrollSmoother + SplitText (served from assets/vendor).
(() => {
  "use strict";
  // Discord invite for every "Buy" button. Leave as "#price" until there is one.
  const DISCORD_URL = "https://discord.gg/pjS3n9xehq";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(hover: none), (pointer: coarse)").matches;
  // every plugin the motion path uses must be there, or one missing file would leave the preloader up forever
  const hasGsap = ["gsap", "ScrollTrigger", "ScrollSmoother", "SplitText"].every(n => typeof window[n] !== "undefined");

  $$(".js-buy").forEach(a => {
    if (DISCORD_URL !== "#price") { a.href = DISCORD_URL; a.target = "_blank"; a.rel = "noopener"; }
  });

  // video: YouTube only loads when clicked
  const vid = $(".js-video");
  if (vid) vid.addEventListener("click", () => {
    // an iframe can't live inside a <button>: swap the button for a plain box with the player
    const box = document.createElement("div");
    box.className = "video__frame is-playing";
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${vid.dataset.id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Exora showcase"></iframe>`;
    vid.replaceWith(box);
  }, { once: true });

  // ---------- 3D footage frames ----------
  const SEQ = 77;
  const frames = new Array(SEQ);
  const canvas = $(".js-seq");
  const ctx = canvas && canvas.getContext("2d");
  const seq = { frame: 0 };
  let drawn = -1;
  function fitCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    drawn = -1;
    render();
  }
  function render() {
    if (!ctx) return;
    let i = Math.round(seq.frame);
    // if this frame isn't loaded yet, show the closest one that is
    let k = i;
    while (k >= 0 && !(frames[k] && frames[k].complete && frames[k].naturalWidth)) k--;
    if (k < 0 || k === drawn) return;
    const im = frames[k];
    const s = Math.max(canvas.width / im.naturalWidth, canvas.height / im.naturalHeight);
    const w = im.naturalWidth * s, h = im.naturalHeight * s;
    ctx.drawImage(im, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    drawn = k;
  }
  function loadFrames() {
    let i = 0;
    const next = () => {
      if (i >= SEQ) return;
      const n = i++;
      const im = new Image();
      im.onload = () => { if (n === Math.round(seq.frame) || drawn < 0) { drawn = -1; render(); } next(); };
      im.onerror = next;
      im.src = `assets/seq/f${String(n + 1).padStart(3, "0")}.jpg`;
      frames[n] = im;
    };
    for (let k = 0; k < 4; k++) next();   // 4 downloads at a time
  }

  // plain page, everything visible: used without GSAP, with reduced motion, and if the motion setup throws
  let plainDone = false;
  function plain() {
    if (plainDone) return; plainDone = true;
    clearTimeout(window.__exoraLoaderGuard);
    const l = $(".loader"); if (l) l.remove();
    document.body.classList.remove("is-loading");
    document.documentElement.classList.remove("js-motion");
    loadFrames();
    fitCanvas();
    addEventListener("resize", fitCanvas);
  }
  if (!hasGsap || reduced) { plain(); return; }

  document.documentElement.classList.add("js-motion");
  try {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });

  // smooth scrolling on desktop only; phones keep their native scroll
  const smoother = touch ? null : ScrollSmoother.create({ wrapper: "#smooth-wrapper", content: "#smooth-content", smooth: 1.1, effects: false });
  if (smoother) smoother.paused(true);

  // anchor links go through the smoother
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const id = a.getAttribute("href");
    const t = id.length > 1 && $(id);
    if (!t) return;
    e.preventDefault();
    if (smoother) smoother.scrollTo(t, true, "top 60px"); else t.scrollIntoView({ behavior: "smooth" });
    if (!t.hasAttribute("tabindex")) t.setAttribute("tabindex", "-1");
    t.focus({ preventScroll: true });   // next Tab continues from the section, not from the link
    if (id !== "#top") history.replaceState(null, "", id); else history.replaceState(null, "", location.pathname);
  }));

  // ---------- preloader ----------
  const heroTitle = new SplitText(".js-hero-title", { type: "chars", charsClass: "char" });
  gsap.set(heroTitle.chars, { yPercent: 110 });
  gsap.set(".js-fade", { y: 24 });
  gsap.set(".js-screen", { rotateX: 52, scale: 0.86, yPercent: 8 });

  const count = $(".js-count"), bar = $(".js-bar");
  const counter = { v: 0 };
  const heroImg = $(".js-screen img");
  const ready = Promise.all([
    document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve(),
    heroImg.complete ? Promise.resolve() : new Promise(r => { heroImg.onload = heroImg.onerror = r; }),
    new Promise(r => setTimeout(r, 1100)),
  ]);
  const safety = new Promise(r => setTimeout(r, 2500));   // never hold the page longer than this

  const intro = gsap.timeline({ paused: true });
  intro
    .to(".loader__word span", { yPercent: -110, duration: 0.7, stagger: 0.04, ease: "power3.in" })
    .to(".loader", { yPercent: -100, duration: 1, ease: "expo.inOut" }, "-=0.15")
    .to(heroTitle.chars, { yPercent: 0, duration: 1.2, stagger: 0.05, ease: "expo.out" }, "-=0.45")
    .to(".js-fade", { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: "power3.out" }, "-=0.9")
    .to(".js-screen", { yPercent: 0, duration: 1.4, ease: "expo.out" }, "-=1.1")
    .add(() => {
      clearTimeout(window.__exoraLoaderGuard);
      const l = $(".loader"); if (l) l.remove();
      document.body.classList.remove("is-loading");
      if (smoother) smoother.paused(false);
      ScrollTrigger.refresh();
      // opened with a hash (docs "Try it" -> /#demo): go there once the layout is measured
      const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
      if (target) requestAnimationFrame(() => { if (smoother) smoother.scrollTo(target, true, "top 60px"); else target.scrollIntoView({ behavior: "smooth" }); });
    });

  gsap.to(".loader__word span", { yPercent: 0, duration: 0.9, stagger: 0.05, ease: "expo.out" });
  const countTween = gsap.to(counter, {
    v: 90, duration: 1.1, ease: "power2.out",
    onUpdate: () => { count.textContent = Math.round(counter.v); gsap.set(bar, { scaleX: counter.v / 100 }); },
  });
  Promise.race([ready, safety]).then(() => {
    countTween.kill();
    gsap.to(counter, {
      v: 100, duration: 0.35, ease: "power1.out",
      onUpdate: () => { count.textContent = Math.round(counter.v); gsap.set(bar, { scaleX: counter.v / 100 }); },
      onComplete: () => { intro.play(); loadFrames(); },
    });
  });

  // ---------- nav: solid after the top, hides on the way down ----------
  const nav = $(".js-nav");
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: self => {
      const y = self.scroll();
      nav.classList.toggle("is-solid", y > 40);
      nav.classList.toggle("is-hidden", self.direction === 1 && y > 400);
    },
  });

  // ---------- hero ----------
  gsap.to(".js-screen", {
    rotateX: 0, scale: 1, ease: "none",
    scrollTrigger: { trigger: ".hero__stage", start: "top 85%", end: "top 12%", scrub: true },
  });
  // the whole top block (title, text, button) drifts up and fades as one piece, so nothing overlaps
  gsap.to(".hero__top", {
    yPercent: -18, opacity: 0, ease: "none",
    scrollTrigger: { trigger: ".js-hero", start: "top top", end: "60% top", scrub: true },
  });

  // ---------- marquee: endless loop that speeds up with scroll ----------
  const loop = gsap.to(".js-marquee", { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
  ScrollTrigger.create({
    trigger: ".marquee", start: "top bottom", end: "bottom top",
    onUpdate: self => {
      const dir = self.direction;                       // scrolling up runs it backwards
      const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5);
      gsap.to(loop, {
        timeScale: dir * boost, duration: 0.2, overwrite: true,
        onComplete: () => gsap.to(loop, { timeScale: dir, duration: 1, overwrite: true }),
      });
    },
  });

  // ---------- statement: words light up ----------
  const words = new SplitText(".js-words", { type: "words" });
  gsap.fromTo(words.words, { opacity: 0.12 }, {
    opacity: 1, stagger: 0.1, ease: "none",
    scrollTrigger: { trigger: ".statement", start: "top 70%", end: "bottom 65%", scrub: true },
  });

  // ---------- features: pinned, vertical scroll moves the cards sideways ----------
  const track = $(".js-track"), featNum = $(".js-feat-num");
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  gsap.to(track, {
    x: () => -dist(), ease: "none",
    scrollTrigger: {
      trigger: ".js-features", pin: true, start: "top top", end: () => "+=" + dist(), scrub: 0.8, invalidateOnRefresh: true,
      onUpdate: self => { featNum.textContent = String(Math.min(5, Math.round(self.progress * 4) + 1)).padStart(2, "0"); },
    },
  });

  // ---------- 3D: pinned, real footage follows the scroll ----------
  const steps = $$(".js-step");
  const world = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: ".js-world", pin: true, start: "top top", end: "+=260%", scrub: 0.6 },
  });
  world.to(seq, { frame: SEQ - 1, duration: 4, onUpdate: render }, 0);
  world.fromTo(".js-world-bar", { scaleX: 0 }, { scaleX: 1, duration: 4 }, 0);
  world.from(".js-w1", { yPercent: 60, opacity: 0, duration: 0.4, ease: "power2.out" }, 0);
  world.from(".js-w2", { yPercent: 60, opacity: 0, duration: 0.4, ease: "power2.out" }, 0.1);
  steps.forEach((p, i) => {
    world.fromTo(p, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25 }, i + 0.05);
    if (i < steps.length - 1) world.to(p, { opacity: 0, y: -24, duration: 0.25 }, i + 0.75);
  });
  fitCanvas();
  addEventListener("resize", fitCanvas);

  // ---------- reveals ----------
  gsap.set(".js-up", { y: 40 });
  ScrollTrigger.batch(".js-up", {
    start: "top 88%", once: true,
    onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: "power3.out" }),
  });
  $$(".js-clip").forEach(el => {
    const img = el.querySelector("img");
    gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } })
      .from(el, { clipPath: "inset(14% 14% 14% 14% round 18px)", duration: 1.4, ease: "expo.out" })
      .from(img, { scale: 1.25, duration: 1.6, ease: "expo.out" }, 0);
  });
  $$(".js-lines").forEach(el => {
    const s = new SplitText(el, { type: "lines", mask: "lines" });
    gsap.from(s.lines, { yPercent: 105, duration: 1.1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
  });
  $$(".js-chars").forEach(el => {
    const s = new SplitText(el, { type: "chars", charsClass: "char" });
    gsap.from(s.chars, { yPercent: 110, duration: 1.3, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 80%", once: true } });
  });

  // ---------- counters ----------
  $$(".js-num").forEach(el => {
    const to = +el.dataset.to, o = { v: 0 };
    el.textContent = "0";
    gsap.to(o, {
      v: to, duration: 1.6, ease: "power3.out",
      onUpdate: () => { el.textContent = Math.round(o.v); },
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });

  // ---------- footer word ----------
  gsap.from(".js-foot", { yPercent: 35, opacity: 0.3, ease: "none", scrollTrigger: { trigger: ".foot", start: "top bottom", end: "bottom bottom", scrub: true } });

  // images that finish loading can change the layout: measure again once they're all in
  let pending = 0;
  $$("img").forEach(img => { if (!img.complete) { pending++; img.addEventListener("load", () => { if (--pending === 0) ScrollTrigger.refresh(); }, { once: true }); } });
  addEventListener("load", () => ScrollTrigger.refresh());
  } catch (err) {
    // something in the motion setup failed: drop all of it and show the page as-is
    console.error("[Exora] motion disabled:", err);
    try { ScrollTrigger.getAll().forEach(t => t.kill(true)); if (ScrollSmoother.get()) ScrollSmoother.get().kill(); } catch (_) {}
    try { gsap.killTweensOf("*"); gsap.set(".js-hero-title .char, .js-fade, .js-screen, .js-up, .loader__word span, .js-track, .js-step", { clearProps: "all" }); } catch (_) {}
    plain();
  }
})();
