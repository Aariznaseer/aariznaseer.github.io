(function () {
  "use strict";
  const P = PROFILE;
  const $ = (id) => document.getElementById(id);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const pad = (n) => String(n).padStart(2, "0");

  /* ================= RENDER ================= */
  $("logo").innerHTML = `${esc(P.initials)}<b>.</b>`;
  $("loaderLogo").innerHTML = [...P.initials].map((c, i) => `<span style="animation-delay:${i * 0.12}s">${esc(c)}</span>`).join("");

  // Hero name: split into words -> chars
  let ci = 0;
  $("heroName").innerHTML = P.name.split(" ").map((w) =>
    `<span class="word">${[...w].map((c) => `<span class="ch" style="--i:${ci++}">${esc(c)}</span>`).join("")}</span>`).join("");
  $("heroName").setAttribute("aria-label", P.name);

  $("heroTag").textContent = P.tagline;
  // Animated cartoon puppet (head + body layers) or an optional video loop
  if ($("puppet")) {
    const v = $("heroVideo");
    const isSafari = /^((?!chrome|chromium|android|crios|edg).)*safari/i.test(navigator.userAgent);
    if (P.heroVideo && !reduced && !isSafari && v.canPlayType('video/webm; codecs="vp9"')) {
      v.src = P.heroVideo; v.preload = "auto"; v.muted = true; v.loop = true; v.playsInline = true;
      v.addEventListener("playing", () => $("puppet").classList.add("has-video"), { once: true });
      v.play?.().catch(() => {});
    } else { v.remove(); }
    $("toonBody").src = P.cartoonBody || P.cartoon || P.photo || "";
    if (P.cartoonHead) $("toonHead").src = P.cartoonHead; else $("pHead").remove();
    const bubbles = P.bubbles || [];
    if (bubbles.length && !reduced) {
      let bi = 0; const bub = $("bubble"), bt = $("bubbleText");
      setInterval(() => {
        bub.classList.remove("pop"); void bub.offsetWidth;
        bi = (bi + 1) % bubbles.length; bt.textContent = bubbles[bi]; bub.classList.add("pop");
      }, 2600);
      setTimeout(() => bub.classList.add("pop"), 2200);
    } else if (!bubbles.length) { $("bubble").remove(); }
  }
  if (!P.available) $("badge").remove();
  if (P.resume) $("resumeBtn").href = P.resume; else $("resumeBtn").remove();
  $("heroMeta").innerHTML = [P.location, P.experience[0] && `Currently @ ${P.experience[0].company}`, "Ships end-to-end"]
    .filter(Boolean).map((t) => `<span>${esc(t)}</span>`).join("");

  // Marquee
  const allSkills = P.skills.flatMap((g) => g.items);
  const mq = allSkills.map((s) => `<span>${esc(s)}</span><b>✦</b>`).join("");
  $("marquee").innerHTML = mq + mq;

  // About
  if (P.photo) $("avatar").classList.add("curtain", "reveal-c");
  $("avatar").innerHTML = P.photo ? `<img src="${esc(P.photo)}" alt="${esc(P.name)}">` : esc(P.initials);
  $("aboutText").innerHTML = P.about.map((p, i) => `<p class="reveal" style="--d:${i * 0.12}s">${esc(p)}</p>`).join("");
  $("stats").innerHTML = P.stats.map((s, i) => {
    const m = String(s.value).match(/^(\d+)(.*)$/);
    const val = m ? `<strong data-count="${m[1]}" data-suffix="${esc(m[2])}">0${esc(m[2])}</strong>` : `<strong>${esc(s.value)}</strong>`;
    return `<div class="stat card reveal" style="--d:${0.2 + i * 0.1}s">${val}<span>${esc(s.label)}</span></div>`;
  }).join("");

  // Experience
  $("timeline").innerHTML = P.experience.map((j, i) => `
    <li class="job card reveal tilt-soft"${j.image ? ` data-img="${esc(j.image)}"` : ""}>
      <div class="job-head">
        <div>
          <h3>${esc(j.role)}${/present/i.test(j.period) ? '<span class="now">● NOW</span>' : ""}</h3>
          <div class="job-company">${esc(j.company)}</div>
        </div>
        <div class="job-meta">${esc(j.period)}${j.location ? "<br>" + esc(j.location) : ""}</div>
      </div>
      ${j.points.length ? `<ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
    </li>`).join("");

  // Skills
  $("skillGrid").innerHTML = P.skills.map((g, i) => `
    <div class="card skill-card reveal tilt" style="--d:${i * 0.08}s">
      <h3><span class="num">${pad(i + 1)}</span>${esc(g.group)}</h3>
      <div class="chips">${g.items.map((it) => `<span class="chip">${esc(it)}</span>`).join("")}</div>
    </div>`).join("");
  if (P.certifications.length) {
    $("certGrid").innerHTML = P.certifications.map((c, i) => `
      <div class="card cert reveal" style="--d:${i * 0.06}s"><div class="cert-icon">✓</div>
        <div><strong>${esc(c.name)}</strong><small>${esc(c.issuer)}${c.year ? " · " + esc(c.year) : ""}</small></div>
      </div>`).join("");
  } else { $("certGrid").previousElementSibling.remove(); }

  // Projects — horizontal pinned gallery
  if (P.projects.length) {
    $("projectGrid").innerHTML = P.projects.map((p, i) => {
      const tag = p.link ? "a" : "article";
      const attrs = p.link ? ` href="${esc(p.link)}" target="_blank" rel="noopener"` : "";
      return `<${tag} class="pcard"${attrs}>
        <div class="pimg">${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : ""}</div>
        <div class="p-num"><span>${pad(i + 1)} / ${pad(P.projects.length)}</span><span class="p-arrow">↗</span></div>
        <h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>
        <div class="chips">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
      </${tag}>`;
    }).join("") + `<div class="pcard end"><h3>More shipping<br>every week.</h3><p>Most of my current work lives inside Zoca's product.</p><a class="btn magnetic" href="#contact"><span>Let's talk →</span></a></div>`;
  } else { $("projects").remove(); $$('a[href="#projects"]').forEach((a) => a.remove()); }

  // Hero + contact photos
  if ($("heroImg") && P.heroImage) $("heroImg").src = P.heroImage;
  if (P.contactImage || P.heroImage) $("contactImg").src = P.contactImage || P.heroImage; else $$(".contact-bg").forEach((e) => e.remove());

  // Statement (words light up)
  const HL = /^(AI|products|real|outcomes|customer|code)/i;
  $("statement").innerHTML = (P.statement || "").split(" ").map((w) => `<span class="sw${HL.test(w) ? " hl" : ""}">${esc(w)}</span>`).join(" ");
  const sWords = $$("#statement .sw");

  // Company showcase
  const co = P.company;
  if (co) {
    $("coName").textContent = co.name;
    $("coUrl").textContent = co.url.replace(/^https?:\/\//, "");
    $("coImg").src = co.image; $("coImg").alt = co.name + " website";
    if (co.image2) $("coImg2").src = co.image2; else $("coImg2").remove();
    $("coBlurb").textContent = co.blurb;
    $$(".float-stat").forEach((el, i) => {
      const st = co.stats[i]; if (!st) return el.remove();
      const m = String(st.value).match(/^(\d+)(.*)$/);
      el.innerHTML = `<strong ${m ? `data-count="${m[1]}" data-suffix="${esc(m[2])}"` : ""}>${m ? "0" + esc(m[2]) : esc(st.value)}</strong><span>${esc(st.label)}</span>`;
    });
  } else { $("zoca").remove(); $$('a[href="#zoca"]').forEach((a) => a.remove()); }

  // Process steps
  const steps = P.process || [];
  if (steps.length) {
    $("steps").innerHTML = steps.map((st, i) => `<li class="step${i ? "" : " active"}"><span class="sn">${pad(i + 1)}</span><h3>${esc(st.title)}</h3><p>${esc(st.text)}</p></li>`).join("");
    $("stack").innerHTML = steps.map((st) => `<figure><img src="${esc(st.image)}" alt="" loading="lazy"><figcaption>${esc(st.title)}.</figcaption></figure>`).join("");
    $("stepTotal").textContent = pad(steps.length);
  } else { $("process").remove(); $$('a[href="#process"]').forEach((a) => a.remove()); }

  // Education
  $("eduList").innerHTML = P.education.map((e) => `
    <div class="card edu reveal"><div><strong>${esc(e.degree)}</strong><span>${esc(e.school)}</span></div><span class="period">${esc(e.period)}</span></div>`).join("");

  // Contact
  const c = P.contact, cLinks = [];
  if (c.email) cLinks.push(`<a class="btn primary magnetic" href="mailto:${esc(c.email)}"><span>✉ ${esc(c.email)}</span></a>`);
  if (c.phone) cLinks.push(`<a class="btn magnetic" href="tel:${esc(c.phone)}"><span>☎ ${esc(c.phone)}</span></a>`);
  if (c.linkedin) cLinks.push(`<a class="btn ${c.email ? "" : "primary"} magnetic" href="${esc(c.linkedin)}" target="_blank" rel="noopener"><span>LinkedIn ↗</span></a>`);
  if (c.github) cLinks.push(`<a class="btn magnetic" href="${esc(c.github)}" target="_blank" rel="noopener"><span>GitHub ↗</span></a>`);
  $("contactLinks").innerHTML = cLinks.join("");
  $("footerText").textContent = `© ${new Date().getFullYear()} ${P.name} · Built from scratch, no templates.`;

  // Reel
  const R = P.reel;
  const emLast = (t) => { const w = esc(t).split(" "); const l = w.pop(); return (w.length ? w.join(" ") + " " : "") + `<em>${l}</em>`; };
  if (R) {
    $("reelImg").src = R.center;
    $("reelLayers").innerHTML = (R.layers || []).map((src) => `<div class="reel-layer"><img src="${esc(src)}" alt="" loading="lazy"></div>`).join("");
    $("reelA").innerHTML = emLast(R.lineA || ""); $("reelB").innerHTML = emLast(R.lineB || "");
  } else { $("reel").remove(); }

  // Roadmap nodes
  const RM = P.roadmap || [];
  if (RM.length) {
    $("rmNodes").innerHTML = RM.map((m) => `<div class="rm-node"><span class="rm-pin"></span><div class="rm-card"><div class="ph">${esc(m.phase)}</div><h3>${esc(m.title)}</h3><p>${esc(m.text)}</p></div></div>`).join("");
  } else { $("roadmap").remove(); $$('a[href="#roadmap"]').forEach((a) => a.remove()); }

  // Principles
  if (P.principles?.length) {
    $("prGrid").innerHTML = P.principles.map((x, i) => `
      <article class="pr-card"><div class="pr-img curtain reveal-c"><img src="${esc(x.image)}" alt="" loading="lazy"></div>
      <h3><span>${pad(i + 1)}</span>${esc(x.title)}</h3><p>${esc(x.text)}</p></article>`).join("");
  } else { $("principles").remove(); }

  // Split headings into words
  $$(".split").forEach((h) => {
    let i = 0;
    const walk = (node) => [...node.childNodes].map((n) => {
      if (n.nodeType === 3) return n.textContent.split(/(\s+)/).map((t) => /^\s+$/.test(t) || !t ? t : `<span class="w"><span style="--i:${i++}">${esc(t)}</span></span>`).join("");
      const inner = walk(n); return `<${n.tagName.toLowerCase()}>${inner}</${n.tagName.toLowerCase()}>`;
    }).join("");
    h.innerHTML = walk(h);
  });

  /* ================= LOADER ================= */
  const body = document.body;
  body.classList.add("loading");
  let pct = 0;
  const loaderTick = setInterval(() => {
    pct = Math.min(100, pct + Math.ceil(Math.random() * 14));
    $("loaderBar").style.width = pct + "%";
    $("loaderPct").textContent = pct + "%";
    if (pct >= 100) { clearInterval(loaderTick); setTimeout(start, 250); }
  }, reduced ? 10 : 70);

  function start() {
    $("loader").classList.add("done");
    body.classList.remove("loading");
    body.classList.add("ready");
    setTimeout(() => $("loader").remove(), 1100);
    typeRoles();
    setTimeout(runTerminal, reduced ? 0 : 900);
    setTimeout(() => $$(".fb [data-count], .h3-stats [data-count]").forEach(countUp), reduced ? 0 : 1400);
  }

  /* ================= TYPEWRITER ROLES ================= */
  function typeRoles() {
    const el = $("roleText"), roles = P.roles?.length ? P.roles : [P.title];
    if (reduced) { el.textContent = roles[0]; return; }
    let r = 0, i = 0, del = false;
    (function tick() {
      const word = roles[r];
      el.textContent = word.slice(0, i);
      if (!del && i === word.length) { del = true; return setTimeout(tick, 1900); }
      if (del && i === 0) { del = false; r = (r + 1) % roles.length; }
      i += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 75);
    })();
  }

  /* ================= TERMINAL ================= */
  function runTerminal() {
    const box = $("termBody"), lines = P.terminal || [];
    if (!box) return;
    box.innerHTML = "";
    if (reduced) { box.innerHTML = lines.map((l) => `<div class="term-line ${l.type}">${esc(l.text)}</div>`).join(""); return; }
    let li = 0;
    const cursor = document.createElement("span"); cursor.className = "term-cursor";
    (function next() {
      if (li >= lines.length) { box.appendChild(cursor); setTimeout(runTerminal, 6000); return; }
      const l = lines[li++], div = document.createElement("div");
      div.className = "term-line " + l.type; box.appendChild(div); div.appendChild(cursor);
      if (l.type === "cmd") {
        let k = 0;
        (function t() { div.textContent = l.text.slice(0, ++k); div.appendChild(cursor); k < l.text.length ? setTimeout(t, 28 + Math.random() * 40) : setTimeout(next, 450); })();
      } else { div.textContent = l.text; div.appendChild(cursor); setTimeout(next, l.type === "dim" ? 650 : 380); }
    })();
  }

  /* ================= NETWORK CANVAS ================= */
  (function net() {
    const cv = $("net"); if (!cv) return; const ctx = cv.getContext("2d");
    let W, H, pts = [], mouse = { x: -9999, y: -9999 }, dpr = Math.min(devicePixelRatio || 1, 2), raf, visible = true;
    const color = () => getComputedStyle(document.documentElement).getPropertyValue("--a2").trim() || "#00e0c6";
    const color2 = () => getComputedStyle(document.documentElement).getPropertyValue("--a1").trim() || "#7c5cff";
    function size() {
      W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(110, Math.floor((W * H) / 14000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 1.6 + 0.6 }));
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      const c1 = color(), c2 = color2();
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 140) { p.x += (dx / d) * 1.2; p.y += (dy / d) * 1.2; }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) { ctx.globalAlpha = (1 - d / 130) * 0.45; ctx.strokeStyle = c2; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 200) { ctx.globalAlpha = (1 - md / 200) * 0.8; ctx.strokeStyle = c1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.globalAlpha = 0.9; ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    }
    size(); draw();
    addEventListener("resize", () => { size(); if (reduced) draw(); });
    cv.parentElement.addEventListener("mousemove", (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    cv.parentElement.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; cancelAnimationFrame(raf); if (visible && !reduced) draw(); }).observe(cv);
  })();

  /* ================= SCROLL REVEALS ================= */
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("show");
    $$("[data-count]", en.target).forEach(countUp);
    io.unobserve(en.target);
  }), { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
  $$(".reveal, .split, .reveal-c").forEach((el) => io.observe(el));

  function countUp(el) {
    const end = +el.dataset.count, suf = el.dataset.suffix || "", dur = reduced ? 1 : 1600, t0 = performance.now();
    (function f(t) { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(end * e).toLocaleString('en-US') + suf; if (k < 1) requestAnimationFrame(f); })(t0);
  }

  /* ================= SCROLL: progress, nav, timeline, active link ================= */
  const nav = $("nav"), prog = $("progress"), tl = $("timelineWrap"), fill = $("timelineFill"), jobs = $$(".job");
  let lastY = scrollY, ticking = false;
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle("hide", y > lastY && y > 300 && !$("links").classList.contains("open"));
    lastY = y;
    const r = tl.getBoundingClientRect(), k = Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / r.height));
    fill.style.height = k * 100 + "%";
    jobs.forEach((j) => j.classList.toggle("lit", j.getBoundingClientRect().top < innerHeight * 0.6));
    if (!reduced) scrollScenes(y);
    ticking = false;
  }

  /* ================= SCROLL SCENES ================= */
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const secProgress = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
  const heroImg = $("heroImg"), heroInner = $$(".hero-inner")[0];
  const browser = $("browser"), coImg2 = $("coImg2"), fstats = $$(".float-stat"), showcase = $("zoca");
  const statementSec = $("statementSec");
  const proc = $("process"), figs = $$("#stack figure"), stepEls = $$(".step"), pBar = $("processBar");
  const hs = $("projects"), track = $("projectGrid"), hsBar = $("hsBar"), pcards = $$(".pcard");
  const contactImg = $("contactImg");
  let statsCounted = false;

  function sizeHScroll() {
    if (!hs || !track) return;
    if (reduced) { hs.style.height = ""; return; }
    const dist = Math.max(0, track.scrollWidth - innerWidth);
    hs.style.height = dist + innerHeight + "px";
  }

  function scrollScenes(y) {
    // Hero: photo zooms, content lifts & fades
    const hp = clamp(y / innerHeight);
    if (heroImg) heroImg.style.transform = `scale(${1.08 + hp * 0.25}) translateY(${hp * 60}px)`;
    if (heroInner) { heroInner.style.transform = `translateY(${hp * -90}px)`; heroInner.style.opacity = 1 - hp * 1.1; }

    // Statement words
    if (statementSec && sWords.length) {
      const k = clamp(secProgress(statementSec) * 1.15);
      const on = Math.round(k * sWords.length);
      sWords.forEach((w, i) => w.classList.toggle("on", i < on));
    }

    // Zoca showcase: 3D frame flattens & scales, second shot wipes in, stats float
    if (showcase && browser) {
      const k = secProgress(showcase), a = clamp(k / 0.45);
      const e = 1 - Math.pow(1 - a, 3);
      browser.style.transform = `rotateX(${(1 - e) * 38}deg) scale(${0.72 + e * 0.28}) translateY(${(1 - e) * 40}px)`;
      if (coImg2) { const t = clamp((k - 0.55) / 0.3); coImg2.style.clipPath = `inset(${(1 - t) * 100}% 0 0 0)`; }
      fstats.forEach((f, i) => {
        const t = clamp((k - 0.2 - i * 0.08) / 0.15);
        f.style.opacity = t;
        f.style.transform = `translateY(${(1 - t) * 60 + (k - 0.5) * (i % 2 ? -120 : 90)}px)`;
      });
      if (!statsCounted && k > 0.25) { statsCounted = true; $$(".float-stat [data-count]").forEach(countUp); }
    }

    // Process: pinned story, images wipe up, steps activate
    if (proc && figs.length) {
      const n = figs.length, k = secProgress(proc), x = k * n;
      const idx = Math.min(n - 1, Math.floor(x));
      figs.forEach((f, i) => {
        if (i > 0) { const t = clamp((x - (i - 0.35)) / 0.35); f.style.clipPath = `inset(${(1 - t) * 100}% 0 0 0 round 28px)`; }
        const img = f.firstElementChild; img.style.transform = `scale(${1.25 - 0.2 * clamp((x - i + 0.35) / 1.35)})`;
      });
      stepEls.forEach((s, i) => s.classList.toggle("active", i === idx));
      $("stepNum").textContent = pad(idx + 1);
      pBar.style.width = k * 100 + "%";
    }

    // Projects: horizontal pinned scroll + inner image parallax
    if (hs && track) {
      const k = secProgress(hs), dist = Math.max(0, track.scrollWidth - innerWidth);
      track.style.transform = `translate3d(${-k * dist}px,0,0)`;
      hsBar.style.width = k * 100 + "%";
      pcards.forEach((c) => {
        const img = c.querySelector(".pimg img"); if (!img) return;
        const r = c.getBoundingClientRect(), off = (r.left + r.width / 2 - innerWidth / 2) / innerWidth;
        img.style.transform = `translateX(${off * -60}px) scale(1.05)`;
      });
    }

    // Contact background parallax
    if (contactImg) { const r = contactImg.parentElement.getBoundingClientRect(); contactImg.style.transform = `translateY(${(r.top / innerHeight) * -60}px)`; }
  }
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  addEventListener("resize", () => { sizeHScroll(); onScroll(); });
  addEventListener("load", () => { sizeHScroll(); onScroll(); });
  sizeHScroll(); onScroll();

  const links = $("links");
  const navIO = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) $$("a", links).forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => navIO.observe(s));

  /* ================= MOBILE MENU ================= */
  $("menuBtn").addEventListener("click", () => { links.classList.toggle("open"); $("menuBtn").classList.toggle("open"); });
  links.addEventListener("click", (e) => { if (e.target.tagName === "A") { links.classList.remove("open"); $("menuBtn").classList.remove("open"); } });

  /* ================= THEME (circular reveal) ================= */
  $("themeBtn").addEventListener("click", (e) => {
    const root = document.documentElement;
    const isLight = root.dataset.theme ? root.dataset.theme === "light" : matchMedia("(prefers-color-scheme: light)").matches;
    const apply = () => { root.dataset.theme = isLight ? "dark" : "light"; try { localStorage.setItem("theme", root.dataset.theme); } catch (_) {} };
    if (!document.startViewTransition || reduced) return apply();
    const x = e.clientX, y = e.clientY, rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(.22,1,.36,1)", pseudoElement: "::view-transition-new(root)" });
    });
  });

  /* ================= POINTER FX (desktop only) ================= */
  if (finePointer && !reduced) {
    // Custom cursor
    const dot = $("cursorDot"), ring = $("cursorRing");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; body.classList.add("has-cursor"); dot.style.transform = `translate(${mx}px,${my}px)`; });
    document.addEventListener("mouseleave", () => body.classList.remove("has-cursor"));
    (function loop() { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
    document.addEventListener("mouseover", (e) => { if (e.target.closest("a, button, .chip, .project")) body.classList.add("cursor-hover"); });
    document.addEventListener("mouseout", (e) => { if (e.target.closest("a, button, .chip, .project")) body.classList.remove("cursor-hover"); });

    // Magnetic buttons
    $$(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
      el.style.transition = "transform .5s cubic-bezier(.22,1,.36,1), border-color .3s, color .3s, box-shadow .4s";
    });

    // 3D tilt
    $$(".tilt").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transition = "transform .1s linear";
        el.style.transform = `perspective(900px) rotateX(${-py * 8}deg) rotateY(${px * 10}deg) translateZ(0)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transition = ""; el.style.transform = ""; });
    });

    // Card spotlight
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".card"); if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px"); card.style.setProperty("--my", e.clientY - r.top + "px");
    });

  }

  /* ================= V4: LAYERED ENGINE ================= */
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  // --- Inertial smooth scroll (desktop wheel only) ---
  let target = scrollY, current = scrollY, driving = false;
  const inertia = finePointer && !reduced;
  if (inertia) {
    document.documentElement.classList.add("inertia");
    const maxY = () => document.documentElement.scrollHeight - innerHeight;
    addEventListener("wheel", (e) => {
      if (e.ctrlKey) return;
      e.preventDefault();
      const d = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      target = clamp(target + d, 0, maxY());
      driving = true;
    }, { passive: false });
    addEventListener("scroll", () => { if (!driving) { target = current = scrollY; } }, { passive: true });
    // anchor links glide with the same engine
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      const id = a.getAttribute("href"); const el = id === "#top" ? document.body : document.querySelector(id); if (!el) return;
      e.preventDefault(); target = clamp(el.getBoundingClientRect().top + scrollY - (id === "#top" ? 0 : 80), 0, maxY()); current = scrollY; driving = true;
    });
  }

  // --- Reel geometry ---
  const reel = $("reel"), reelCenter = $("reelCenter"), reelImg = $("reelImg"), reelA = $("reelA"), reelB = $("reelB"), reelGhost = $("reelGhost");
  const layers = $$(".reel-layer"), depth = [1.4, 0.8, 1.2, 1.0, 0.7, 0.9];
  let dirs = [];
  function measureLayers() {
    const box = layers[0]?.parentElement; if (!box) return;
    dirs = layers.map((l) => {
      const dx = l.offsetLeft + l.offsetWidth / 2 - box.clientWidth / 2, dy = l.offsetTop + l.offsetHeight / 2 - box.clientHeight / 2, m = Math.hypot(dx, dy) || 1;
      return [dx / m, dy / m]; });
  }
  measureLayers(); addEventListener("resize", measureLayers);

  const heroGhost = $("heroGhost"), prCards = $$(".pr-card"), marqueeTrack = $("marquee"), hoverImg = $("hoverImg");
  let prevY = scrollY, skew = 0;
  const heroLayers = $$("#h2Stage [data-depth], #heroScene [data-depth]"), nameWords = $$(".hero2 #heroName .word");
  let hmx = 0, hmy = 0, tmx = 0, tmy = 0; const pHead = $("pHead");
  if (finePointer) addEventListener("mousemove", (e) => { tmx = e.clientX / innerWidth - 0.5; tmy = e.clientY / innerHeight - 0.5; });

  (function frame() {
    if (inertia && driving) {
      current = lerp(current, target, 0.085);
      if (Math.abs(target - current) < 0.5) { current = target; driving = false; }
      scrollTo(0, current);
    }
    const y = scrollY, v = y - prevY; prevY = y;

    if (!reduced) {
      // velocity skew
      skew = lerp(skew, clamp(v * 0.12, -7, 7), 0.12);
      const sk = Math.abs(skew) < 0.01 ? "0deg" : skew.toFixed(2) + "deg";
      if (marqueeTrack) marqueeTrack.style.setProperty("--skew", sk);
      pcards.forEach((c) => c.style.setProperty("--skew", (-skew * 0.6).toFixed(2) + "deg"));

      // hero ghost layer
      if (heroGhost && y < innerHeight * 1.5) heroGhost.style.transform = `translateY(${y * 0.35}px)`;

      // hero depth layers: mouse + scroll, composed via the independent `translate` property
      if (y < innerHeight * 1.3) {
        hmx = lerp(hmx, tmx, 0.07); hmy = lerp(hmy, tmy, 0.07);
        heroLayers.forEach((l) => {
          const d = +l.dataset.depth || 0, sy = l.classList.contains("h2-me") ? y * 0.18 : l.classList.contains("fb") ? -y * d * 0.012 : y * 0.08;
          l.style.translate = `${hmx * d}px ${hmy * d + sy}px`;
        });
        if (pHead) { pHead.style.setProperty("--hx", hmx.toFixed(3)); pHead.style.setProperty("--hy", hmy.toFixed(3)); }
        nameWords.forEach((w, i) => { w.style.translate = `${(i ? 1 : -1) * y * 0.45 + hmx * -8}px ${hmy * -6}px`; });
      }

      // reel scene
      if (reel) {
        const k = secProgress(reel), e = easeOut(clamp(k / 0.6));
        const iy = (1 - e) * 30, ix = (1 - e) * 34, rad = (1 - e) * 22;
        reelCenter.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}% round ${rad}px)`;
        reelImg.style.transform = `scale(${1.35 - 0.35 * e})`;
        reelCenter.style.setProperty("--shade", clamp((k - 0.5) / 0.2));
        reelCenter.classList.toggle("colour", k > 0.7);
        layers.forEach((l, i) => {
          const d = depth[i] || 1, [dx, dy] = dirs[i] || [0, 0], push = easeOut(clamp(k / 0.65)) * 900 * d;
          l.style.transform = `translate3d(${dx * push}px, ${dy * push}px, 0) scale(${1 + k * d * 1.2})`;
          l.style.opacity = 1 - clamp((k - 0.35) / 0.25);
        });
        reelGhost.style.transform = `translate(${-k * 60}vw, -50%)`;
        reelA.style.opacity = 1 - clamp(k / 0.35);
        reelA.style.transform = `translateY(-50%) scale(${1 - k * 0.25})`;
        const b = clamp((k - 0.62) / 0.16);
        reelB.style.opacity = b; reelB.style.transform = `translateY(calc(-50% + ${(1 - b) * 60}px))`;
      }

      // principles: columns drift at different speeds, images counter-parallax
      prCards.forEach((c, i) => {
        const r = c.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return;
        const off = r.top + r.height / 2 - innerHeight / 2, sp = [0.08, -0.06, 0.13][i % 3];
        c.style.transform = `translateY(${off * sp}px)`;
        const img = c.querySelector(".pr-img img"); if (img) img.style.transform = `translateY(${off * -0.12}px) scale(${c.querySelector(".curtain.show") ? 1 : 1.35})`;
      });
    }
    requestAnimationFrame(frame);
  })();

  // --- Cursor-following image over experience ---
  if (finePointer && !reduced && hoverImg) {
    let hx = 0, hy = 0, tx = 0, ty = 0, on = false;
    const himg = hoverImg.firstElementChild;
    $$(".job[data-img]").forEach((j) => {
      j.addEventListener("mouseenter", () => { himg.src = j.dataset.img; hoverImg.classList.add("on"); on = true; });
      j.addEventListener("mouseleave", () => { hoverImg.classList.remove("on"); on = false; });
    });
    addEventListener("mousemove", (e) => { tx = e.clientX + 170; ty = e.clientY; });
    (function follow() {
      const dx = tx - hx; hx = lerp(hx, tx, 0.12); hy = lerp(hy, ty, 0.12);
      hoverImg.style.transform = `translate(${hx}px, ${hy}px) translate(-50%, -50%) rotate(${clamp(dx * 0.05, -12, 12)}deg) scale(${on ? 1 : 0.6})`;
      requestAnimationFrame(follow);
    })();
  }

  /* ================= V5: ROADMAP ================= */
  const rmSec = $("roadmap"), rmStage = $("rmStage"), rmSvg = $("rmSvg"), rmPath = $("rmPath"), rmBase = $("rmBase"), rmGlowP = $("rmGlowPath"), rmDot = $("rmDot");
  const rmNodes = $$(".rm-node"), rmWords = $$(".rm-w"), rmLoopSvg = $$(".rm-loop svg")[0], rmLoopWord = $("rmLoopWord");
  const loopWords = P.loop || ["code", "ship", "fix"];
  let rmLen = 0, rmAt = [];
  function rmLayout() {
    if (!rmSec) return;
    const W = rmStage.clientWidth, H = rmStage.clientHeight, n = rmNodes.length, mobile = innerWidth <= 820;
    const pts = rmNodes.map((_, i) => mobile
      ? [W * (i % 2 ? 0.74 : 0.26), H * (0.13 + (i * 0.78) / Math.max(1, n - 1))]
      : [W * (0.07 + (i * 0.86) / Math.max(1, n - 1)), H * (i % 2 ? 0.24 : 0.76)]);
    // Catmull-Rom → cubic bezier through all points (with lead-in / lead-out)
    const lead = mobile ? [pts[0][0], pts[0][1] - 40] : [-40, pts[0][1] + 60];
    const tail = mobile ? [pts[n - 1][0], pts[n - 1][1] + 40] : [W + 40, pts[n - 1][1] - 60];
    const P2 = [lead, ...pts, tail];
    let d = `M${P2[0][0]},${P2[0][1]}`;
    for (let i = 0; i < P2.length - 1; i++) {
      const p0 = P2[i - 1] || P2[i], p1 = P2[i], p2 = P2[i + 1], p3 = P2[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    rmSvg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    [rmBase, rmPath, rmGlowP].forEach((el) => el.setAttribute("d", d));
    rmLen = rmPath.getTotalLength();
    [rmPath, rmGlowP].forEach((el) => { el.style.strokeDasharray = rmLen; });
    // length along path at each milestone (nearest sample)
    const samples = 600; rmAt = pts.map(() => [Infinity, 0]);
    for (let s2 = 0; s2 <= samples; s2++) {
      const L = (rmLen * s2) / samples, q = rmPath.getPointAtLength(L);
      pts.forEach((pt, i) => { const dd = Math.hypot(q.x - pt[0], q.y - pt[1]); if (dd < rmAt[i][0]) rmAt[i] = [dd, L]; });
    }
    rmAt = rmAt.map((a) => a[1]);
    rmNodes.forEach((nd, i) => {
      nd.style.left = pts[i][0] + "px"; nd.style.top = pts[i][1] + "px";
      nd.classList.remove("up", "down", "left", "right");
      nd.classList.add(mobile ? (i % 2 ? "left" : "right") : (i % 2 ? "down" : "up"));
    });
    rmUpdate();
  }
  function rmUpdate() {
    if (!rmSec || !rmLen) return;
    const k = reduced ? 1 : secProgress(rmSec), drawn = rmLen * clamp(k / 0.9);
    [rmPath, rmGlowP].forEach((el) => { el.style.strokeDashoffset = rmLen - drawn; });
    const q = rmPath.getPointAtLength(Math.max(0.01, drawn));
    rmDot.setAttribute("transform", `translate(${q.x},${q.y})`);
    rmNodes.forEach((nd, i) => nd.classList.toggle("on", drawn >= rmAt[i] - 4));
    const wi = Math.floor(k * 15) % 3;
    rmWords.forEach((w, i) => w.classList.toggle("on", i === wi));
    if (rmLoopWord.textContent !== loopWords[wi]) rmLoopWord.textContent = loopWords[wi];
    if (rmLoopSvg) rmLoopSvg.style.transform = `rotate(${k * 540}deg)`;
  }
  if (rmSec) {
    rmLayout();
    addEventListener("resize", rmLayout);
    addEventListener("load", rmLayout);
    addEventListener("scroll", () => requestAnimationFrame(rmUpdate), { passive: true });
  }
  // ---------- Inside Zoca: bento ----------
  const ZW = P.zocaWork;
  if (ZW && $("work")) {
    $("workIntro").textContent = ZW.intro;
    $$(".bento [data-t]").forEach((card) => {
      const t = ZW.tracks[+card.dataset.t]; if (!t) return;
      const head = document.createElement("div");
      head.innerHTML = `<div class="bx-top"><span class="bx-tag">${t.tag}</span></div><h3>${t.title}</h3><ul class="bx-list">${t.points.map((p) => `<li>${p}</li>`).join("")}</ul>`;
      card.prepend(head);
    });
    // live edit queue
    const q = $("queue"), qc = $("qCount"); let qi = 0, done = 0, qTimer = null;
    const addItem = () => {
      const el = document.createElement("div"); el.className = "q-item";
      const biz = 1 + ((qi * 7) % 50);
      el.innerHTML = `<i class="q-st"></i><span>${ZW.queue[qi % ZW.queue.length]}</span><em>Business #${String(biz).padStart(2, "0")}</em>`;
      q.prepend(el); qi++;
      requestAnimationFrame(() => el.classList.add("in"));
      setTimeout(() => { el.classList.add("done"); done = Math.min(50, done + 1); qc.textContent = done + (done >= 50 ? "+" : ""); }, 900);
      while (q.children.length > 7) q.lastChild.remove();
    };
    // git log typing
    const gl = $("glBody"); let gi = 0, gTimer = null;
    const addCommit = () => {
      const hash = Math.random().toString(16).slice(2, 9);
      const c = ZW.commits[gi % ZW.commits.length]; gi++;
      const [type, ...rest] = c.split(":");
      const el = document.createElement("div"); el.className = "gl-line";
      el.innerHTML = `<b>${hash}</b> <span class="gl-${type.trim()}">${type}:</span>${rest.join(":")}`;
      gl.prepend(el); requestAnimationFrame(() => el.classList.add("in"));
      while (gl.children.length > 5) gl.lastChild.remove();
    };
    // 1,500 dots, one per website
    const cv = $("dots"), ctx = cv.getContext("2d"); let dotsLit = 0, dRaf = 0;
    const drawDots = () => {
      const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
      cv.width = r.width * dpr; cv.height = r.height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = 60, rows = 25, gx = r.width / cols, gy = r.height / rows, rad = Math.max(1.1, Math.min(gx, gy) * 0.28);
      ctx.clearRect(0, 0, r.width, r.height);
      for (let i = 0; i < 1500; i++) {
        const x = (i % cols + 0.5) * gx, y = (Math.floor(i / cols) + 0.5) * gy;
        const on = i < dotsLit, hue = 190 + (i % cols) * 1.6;
        ctx.fillStyle = on ? `hsla(${hue},80%,62%,${0.55 + ((i * 37) % 10) / 22})` : "rgba(150,150,170,0.14)";
        ctx.beginPath(); ctx.arc(x, y, rad, 0, 6.283); ctx.fill();
      }
    };
    const litDots = () => { dotsLit = Math.min(1500, dotsLit + 22); drawDots(); if (dotsLit < 1500) dRaf = requestAnimationFrame(litDots); };
    addEventListener("resize", drawDots);
    let started = false;
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting) {
        if (!started) { started = true; if (reduced) { dotsLit = 1500; drawDots(); } else litDots(); }
        if (!qTimer) { if (!q.children.length) for (let k = 0; k < 4; k++) addItem(); qTimer = setInterval(addItem, reduced ? 4000 : 1500); }
        if (!gTimer) { addCommit(); gTimer = setInterval(addCommit, reduced ? 4000 : 1900); }
      } else { clearInterval(qTimer); clearInterval(gTimer); qTimer = gTimer = null; }
    }, { threshold: 0.15 }).observe($("work"));
    drawDots();
  }
  // ---------- Case studies ----------
  if (P.cases && $("caseGrid")) {
    $("caseGrid").innerHTML = P.cases.map((c, i) => `
      <article class="case card reveal" style="--d:${i * 0.08}s">
        <div class="case-img" data-i="${i}"><img src="${esc(c.image)}" alt="" loading="lazy"><span class="case-n">0${i + 1}</span></div>
        <div class="case-txt">
          <span class="bx-tag">${esc(c.tag)}</span>
          <h3>${esc(c.title)}</h3>
          <p>${esc(c.summary)}</p>
          <div class="case-move"><span>The deciding move</span>${esc(c.decidingMove)}</div>
          <button class="case-open" data-i="${i}">Read the case study <b>→</b></button>
        </div>
      </article>`).join("");
    $$(".case").forEach((el) => io.observe(el));
    const dlg = $("caseDlg");
    const openCase = (i) => {
      const c = P.cases[i];
      $("cdImg").src = c.image; $("cdTag").textContent = c.tag; $("cdTitle").textContent = c.title;
      $("cdMove").textContent = c.decidingMove; $("cdContext").textContent = c.context;
      $("cdDid").innerHTML = c.did.map((d) => `<li>${esc(d)}</li>`).join("");
      $("cdResult").textContent = c.result; $("cdEvidence").textContent = c.evidence;
      dlg.showModal(); dlg.scrollTop = 0; document.documentElement.classList.add("dlg-open");
    };
    $("caseGrid").addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) openCase(+b.dataset.i); });
    $("cdClose").onclick = () => dlg.close();
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => document.documentElement.classList.remove("dlg-open"));
  }

})();
