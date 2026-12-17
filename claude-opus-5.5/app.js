/* Rykov & Parkov - bud 03 (Claude Opus 5.5) */
(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NS = "http://www.w3.org/2000/svg";
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  /* ---------- Topbar og aktiv menu ---------- */
  var topbar = $(".topbar");
  function onScroll() { topbar.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var navLinks = $$(".topnav a");
  if ("IntersectionObserver" in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { navIO.observe(s); });
  }

  /* ---------- Hero og reveal ---------- */
  var hero = $(".hero");
  requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add("is-in"); }); });

  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- 01 Diagnosen: før og efter ---------- */
  var diag = $(".diag");
  if (diag) {
    var segBtns = $$(".seg__btn", diag);
    var panes = { before: $(".diag__pane--before", diag), after: $(".diag__pane--after", diag) };
    var setView = function (v) {
      diag.setAttribute("data-view", v);
      segBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-set") === v)); });
      Object.keys(panes).forEach(function (k) {
        var hidden = k !== v;
        panes[k].setAttribute("aria-hidden", String(hidden));
        if (hidden) panes[k].setAttribute("inert", ""); else panes[k].removeAttribute("inert");
      });
    };
    segBtns.forEach(function (b) { b.addEventListener("click", function () { setView(b.getAttribute("data-set")); }); });
    setView("before");
  }

  /* ---------- 02 Modellen: diagram og zoner ---------- */
  var ZONES = {
    1: {
      num: "01",
      title: "Personlig sandkasse",
      tag: "Cloud · åbent eller fiktivt materiale",
      text: "Et trygt frirum med adgang til de stærkeste cloud-modeller. Her afprøver medarbejderen idéer på egen hånd og opbygger den praktiske kunnen, som resten bygger på. Det, der virker, flytter vi ind i arbejdsrummet.",
      martin: "Giver frie rammer og øvelser, der tager udgangspunkt i medarbejderens egne opgaver.",
      kristian: "Afgrænser sandkassen, så følsomme data holdes ude."
    },
    2: {
      num: "02",
      title: "Personligt AI-arbejdsrum",
      tag: "Cloud · via jeres godkendte setup",
      text: "Faste faglige skabeloner, egen skrivestil, kvalitetskrav og relevante arbejdsfiler samlet om den enkelte medarbejder. Her bliver en god idé til en arbejdsgang i den daglige drift.",
      martin: "Designer arbejdsrummet sammen med medarbejderen ud fra de faktiske opgaver.",
      kristian: "Kobler arbejdsrummet på de rette kilder med styret adgang."
    },
    3: {
      num: "03",
      title: "Lokal model (on-prem)",
      tag: "Jeres egen infrastruktur · data forlader ikke huset",
      text: "Personoplysninger, borger- og kundesager, fortrolige kontrakter og kerneviden behandles af en lokal model i jeres eget lukkede miljø. Medarbejderen arbejder på samme måde - data bliver i huset.",
      martin: "Træner teamet i at bruge og kvalitetssikre løsningen hands-on.",
      kristian: "Bygger og sikrer den lokale model med adgangsstyring og sporbarhed."
    }
  };

  var LAYOUTS = {
    wide: {
      vb: [760, 440],
      person: { cx: 64, cy: 210, r: 30, lines: [[64, 266, "middle", "Medarbejder"], [64, 282, "middle", "+ opgave"]] },
      gates: [
        { id: "g1", x: 158, y: 183, w: 156, h: 54, label: "Følsomme data?" },
        { id: "g2", x: 345, y: 93, w: 150, h: 54, label: "Fast opgave?" }
      ],
      regions: [
        { cls: "dg-region dg-region--cloud", x: 544, y: 12, w: 212, h: 236, label: "Cloud", lx: 560, ly: 33 },
        { cls: "dg-region dg-region--infra", x: 544, y: 268, w: 212, h: 164, label: "Jeres egen infrastruktur", lx: 560, ly: 297, inner: true }
      ],
      zones: [
        { z: 1, x: 560, y: 44, w: 180, h: 84, t: ["Personlig", "sandkasse"] },
        { z: 2, x: 560, y: 148, w: 180, h: 84, t: ["Personligt", "AI-arbejdsrum"] },
        { z: 3, x: 560, y: 316, w: 180, h: 84, t: ["Lokal model", "(on-prem)"] }
      ],
      paths: {
        p0: "M94,210 H158",
        g1n: "M314,210 C342,210 322,120 345,120",
        g1y: "M236,237 V338 Q236,358 256,358 H560",
        g2n: "M495,120 C528,120 524,86 560,86",
        g2y: "M495,120 C528,120 524,190 560,190"
      },
      yn: {
        g1n: [341, 170, "start", "Nej"],
        g1y: [246, 300, "start", "Ja"],
        g2n: [512, 90, "middle", "Nej"],
        g2y: [512, 170, "middle", "Ja"]
      },
      zfont: 15.5
    },
    tall: {
      vb: [340, 484],
      person: { cx: 170, cy: 38, r: 22, lines: [[202, 34, "start", "Medarbejder"], [202, 49, "start", "+ opgave"]] },
      gates: [
        { id: "g1", x: 75, y: 105, w: 190, h: 50, label: "Følsomme data?" },
        { id: "g2", x: 32, y: 211, w: 170, h: 50, label: "Fast opgave?" }
      ],
      regions: [
        { cls: "dg-region dg-region--cloud", x: 8, y: 300, w: 218, h: 176, label: "Cloud", lx: 18, ly: 464 },
        { cls: "dg-region dg-region--infra", x: 230, y: 300, w: 104, h: 176, label: "On-prem", lx: 244, ly: 458, inner: true }
      ],
      zones: [
        { z: 1, x: 16, y: 332, w: 96, h: 80, t: ["Sandkasse"] },
        { z: 2, x: 122, y: 332, w: 96, h: 80, t: ["Arbejdsrum"] },
        { z: 3, x: 238, y: 332, w: 88, h: 80, t: ["Lokal model"] }
      ],
      paths: {
        p0: "M170,60 V105",
        g1n: "M150,155 C150,186 117,180 117,211",
        g1y: "M265,130 H270 Q282,130 282,142 V332",
        g2n: "M90,261 C90,300 64,296 64,332",
        g2y: "M144,261 C144,300 170,296 170,332"
      },
      yn: {
        g1n: [124, 188, "end", "Nej"],
        g1y: [290, 220, "start", "Ja"],
        g2n: [70, 296, "end", "Nej"],
        g2y: [164, 296, "start", "Ja"]
      },
      zfont: 13.5
    }
  };

  var diagramEl = $("#diagram");
  var card = $("#zone-card");
  var mail = $("#zone-mail");
  var chips = $$(".chip");
  var ynBtns = $$(".yn__btn");
  var state = { s: 0, r: 1, task: "rapport" };
  var currentLayout = null;
  var refs = {};
  var animId = null;

  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(n);
    return n;
  }
  function txt(parent, x, y, anchor, cls, content) {
    var t = el("text", { x: x, y: y, "text-anchor": anchor, "class": cls }, parent);
    t.textContent = content;
    return t;
  }

  function build(layoutName) {
    var L = LAYOUTS[layoutName];
    currentLayout = layoutName;
    refs = { paths: {}, yn: {}, gates: {}, zones: {} };
    diagramEl.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + L.vb[0] + " " + L.vb[1], "aria-hidden": "true", focusable: "false" }, diagramEl);

    L.regions.forEach(function (r) {
      el("rect", { x: r.x, y: r.y, width: r.w, height: r.h, rx: 3, "class": r.cls }, svg);
      if (r.inner) el("rect", { x: r.x + 6, y: r.y + 6, width: r.w - 12, height: r.h - 12, rx: 2, "class": "dg-region dg-region--infra2" }, svg);
      txt(svg, r.lx, r.ly, "start", "dg-rlabel", r.label);
    });

    Object.keys(L.paths).forEach(function (k) {
      refs.paths[k] = el("path", { d: L.paths[k], "class": "dg-path" }, svg);
    });
    Object.keys(L.yn).forEach(function (k) {
      var y = L.yn[k];
      refs.yn[k] = txt(svg, y[0], y[1], y[2], "dg-yn", y[3]);
    });

    var p = el("g", { "class": "dg-person" }, svg);
    el("circle", { cx: L.person.cx, cy: L.person.cy, r: L.person.r }, p);
    el("circle", { cx: L.person.cx, cy: L.person.cy, r: 5, "class": "core" }, p);
    L.person.lines.forEach(function (ln) { txt(svg, ln[0], ln[1], ln[2], "dg-ptext", ln[3]); });

    L.gates.forEach(function (g) {
      var gg = el("g", { "class": "dg-gate" }, svg);
      el("rect", { x: g.x, y: g.y, width: g.w, height: g.h, rx: 27 }, gg);
      txt(gg, g.x + g.w / 2, g.y + g.h / 2 + 4.5, "middle", "", g.label);
      refs.gates[g.id] = gg;
    });

    L.zones.forEach(function (z) {
      var zg = el("g", { "class": "dg-zone" }, svg);
      el("rect", { x: z.x, y: z.y, width: z.w, height: z.h, rx: 2 }, zg);
      txt(zg, z.x + 12, z.y + 22, "start", "zn", "ZONE 0" + z.z);
      z.t.forEach(function (line, i) {
        var t = txt(zg, z.x + 12, z.y + 46 + i * 20, "start", "zt", line);
        t.setAttribute("style", "font-size:" + L.zfont + "px");
      });
      refs.zones[z.z] = zg;
    });

    refs.packet = el("circle", { r: 7, "class": "dg-packet", cx: -50, cy: -50 }, svg);
  }

  function zoneOf(s, r) { return s ? 3 : (r ? 2 : 1); }
  function activeKeys(s, r) { return s ? ["p0", "g1y"] : ["p0", "g1n", r ? "g2y" : "g2n"]; }

  function animatePacket(keys) {
    if (animId) cancelAnimationFrame(animId);
    var segs = keys.map(function (k) { var p = refs.paths[k]; return { p: p, len: p.getTotalLength() }; });
    var total = segs.reduce(function (a, s) { return a + s.len; }, 0);
    var place = function (d) {
      var acc = 0;
      for (var i = 0; i < segs.length; i++) {
        if (d <= acc + segs[i].len || i === segs.length - 1) {
          var pt = segs[i].p.getPointAtLength(Math.min(segs[i].len, d - acc));
          refs.packet.setAttribute("cx", pt.x);
          refs.packet.setAttribute("cy", pt.y);
          return;
        }
        acc += segs[i].len;
      }
    };
    if (reduce) { place(total); return; }
    var dur = 1300, t0 = null;
    var step = function (ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur);
      var e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      place(e * total);
      if (k < 1) animId = requestAnimationFrame(step);
    };
    animId = requestAnimationFrame(step);
  }

  function taskName() {
    var c = chips.filter(function (b) { return b.getAttribute("data-task") === state.task; })[0];
    return c ? c.textContent.trim() : "";
  }

  function fillCard(z) {
    var d = ZONES[z];
    $$("[data-f]", card).forEach(function (n) { n.textContent = d[n.getAttribute("data-f")]; });
    var task = taskName();
    var subject = task ? "Opgave til Rykov & Parkov: " + task : "En opgave til zone " + d.num + " (" + d.title + ")";
    var body = "Hej Martin og Kristian\n\n" +
      (task ? "Vi har en opgave, der minder om \"" + task + "\".\n" : "Vi har en opgave, vi gerne vil tale med jer om.\n") +
      "I jeres model lander den i zone " + d.num + " (" + d.title + ").\n\nKort om opgaven:\n\n";
    mail.setAttribute("href", "mailto:kontakt@rykovparkov.dk?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body));
  }

  function render(animate) {
    var z = zoneOf(state.s, state.r);
    var keys = activeKeys(state.s, state.r);
    Object.keys(refs.paths).forEach(function (k) { refs.paths[k].classList.toggle("on", keys.indexOf(k) > -1); });
    Object.keys(refs.yn).forEach(function (k) { refs.yn[k].classList.toggle("on", keys.indexOf(k) > -1); });
    refs.gates.g1.classList.add("on");
    refs.gates.g2.classList.toggle("on", !state.s);
    Object.keys(refs.zones).forEach(function (k) { refs.zones[k].classList.toggle("on", Number(k) === z); });

    chips.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-task") === state.task)); });
    ynBtns.forEach(function (b) {
      var q = b.getAttribute("data-q");
      b.setAttribute("aria-pressed", String(Number(b.getAttribute("data-v")) === state[q]));
    });
    $$(".yn__btn[data-q='r']").forEach(function (b) { b.disabled = !!state.s; b.style.opacity = state.s ? 0.45 : ""; });

    diagramEl.setAttribute("aria-label", "Flowdiagram: opgaven lander i zone " + ZONES[z].num + ", " + ZONES[z].title + ".");

    if (animate && !reduce) {
      card.classList.add("is-swap");
      setTimeout(function () { fillCard(z); card.classList.remove("is-swap"); }, 180);
    } else {
      fillCard(z);
    }
    animatePacket(keys);
  }

  function pickLayout() {
    var name = diagramEl.clientWidth < 520 ? "tall" : "wide";
    if (name !== currentLayout) { build(name); render(false); }
  }

  if (diagramEl) {
    build(diagramEl.clientWidth < 520 ? "tall" : "wide");
    render(false);

    chips.forEach(function (b) {
      b.addEventListener("click", function () {
        state.task = b.getAttribute("data-task");
        state.s = Number(b.getAttribute("data-s"));
        state.r = Number(b.getAttribute("data-r"));
        render(true);
      });
    });
    ynBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        state[b.getAttribute("data-q")] = Number(b.getAttribute("data-v"));
        state.task = null;
        render(true);
      });
    });

    var rt;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(pickLayout, 120); });

    if ("IntersectionObserver" in window) {
      var played = false;
      var dio = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !played) { played = true; animatePacket(activeKeys(state.s, state.r)); }
      }, { threshold: 0.4 });
      dio.observe(diagramEl);
    }
  }

  /* ---------- CV-paneler ---------- */
  $$("[data-cv]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var d = document.getElementById(btn.getAttribute("data-cv"));
      if (d && typeof d.showModal === "function") d.showModal();
      else if (d) d.setAttribute("open", "");
    });
  });
  $$("dialog.cv").forEach(function (d) {
    $$("[data-close]", d).forEach(function (b) { b.addEventListener("click", function () { d.close(); }); });
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
  });
})();
