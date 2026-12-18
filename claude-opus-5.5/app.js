/* Rykov & Parkov - bud 03 (Claude Opus 5.5), version 2 */
(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NS = "http://www.w3.org/2000/svg";
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  /* ================= Brancher ================= */
  var BRANCHES = [
    {
      id: "haandvaerk", name: "Håndværk og byggeri", size: "Lille virksomhed",
      role: "Tømrermester med otte ansatte",
      workshop: "Viser, hvordan et tilbud bliver til: opmåling, billeder fra pladsen, materialeliste, pris og en mail til kunden - ofte sent om aftenen.",
      room: ["Skabeloner til tilbud og materialelister", "Firmaets prislister og tidligere tilbud som kilder", "Hans egen tone over for kunderne"],
      secret: "Kundernes økonomi og private oplysninger bliver i firmaets lukkede del.",
      frees: "Fri aftener og mere tid på pladsen med lærlingene.",
      layer: ["Egen tone over for kunder", "Skabelon til tilbud", "Prislister og gamle tilbud"],
      secretShort: "Kundernes økonomi"
    },
    {
      id: "bibliotek", name: "Biblioteker og kultur", size: "Offentlig institution",
      role: "Bibliotekar på et folkebibliotek",
      workshop: "Viser ugen: formidlingstekster, arrangementer, opslag på sociale medier, spørgsmål fra lånere og samarbejde med skolerne.",
      room: ["Skabeloner til arrangementer og opslag", "Bibliotekets formidlingsprofil og målgrupper", "En sandkasse til nye formidlingsidéer"],
      secret: "Oplysninger om lånere og deres lån bliver i bibliotekets egne systemer.",
      frees: "Lånerne og de arrangementer, der kræver et menneske.",
      layer: ["Egen formidlingsstemme", "Skabelon til arrangementer", "Målgrupper og profil"],
      secretShort: "Lånerdata"
    },
    {
      id: "kommune", name: "Kommunal forvaltning", size: "Offentlig institution",
      role: "Sagsbehandler i en kommune",
      workshop: "Viser, hvordan en sag løber: henvendelse, oplysning, partshøring og afgørelse - og hvor tiden går med at skrive det samme igen.",
      room: ["Skabeloner til breve i klart sprog", "Lovgrundlag og kommunens vejledninger som kilder", "En fælles skrivestil, som teamet har godkendt"],
      secret: "Personoplysninger og sagsdetaljer behandles kun af en lokal model på kommunens egen infrastruktur.",
      frees: "Borgeren i telefonen og de sager, der kræver et fagligt skøn.",
      layer: ["Klart sprog i breve", "Skabelon til afgørelser", "Lovgrundlag og vejledninger"],
      secretShort: "Borgersager"
    },
    {
      id: "skole", name: "Skoler og uddannelse", size: "Offentlig institution",
      role: "Lærer i udskolingen",
      workshop: "Viser planlægningen: forløb, opgaver på flere niveauer, feedback til eleverne og beskeder til forældrene.",
      room: ["Skabeloner til forløb og differentierede opgaver", "Fælles Mål og skolens egne materialer som kilder", "Teamets fælles bibliotek af gode forløb"],
      secret: "Elevdata, karakterer og elevplaner forlader aldrig skolens systemer.",
      frees: "Eleverne og sparring med kollegerne.",
      layer: ["Egen undervisningsstil", "Skabelon til forløb", "Fælles Mål og materialer"],
      secretShort: "Elevdata"
    },
    {
      id: "sundhed", name: "Sundhed og omsorg", size: "Region eller kommune",
      role: "Afdelingssygeplejerske på et hospital",
      workshop: "Viser det, der ligger uden om patienterne: introduktion af nye kolleger, instrukser, undervisning og opfølgning på hændelser.",
      room: ["Skabeloner til instrukser og introforløb", "Afdelingens retningslinjer som kilde", "En sandkasse til nye undervisningsidéer"],
      secret: "Interne hændelsesanalyser behandles kun af en lokal model. Patientoplysninger bliver i journalen og er ikke en del af arbejdsrummet.",
      frees: "Patienterne på gangen og oplæring af nye kolleger.",
      layer: ["Egen undervisningsstil", "Skabelon til instrukser", "Afdelingens retningslinjer"],
      secretShort: "Interne hændelser"
    },
    {
      id: "industri", name: "Industri og produktion", size: "Stor virksomhed",
      role: "Kvalitetsingeniør i en produktionsvirksomhed",
      workshop: "Viser, hvordan afvigelser, procedurer og audits bliver håndteret - og hvor mange systemer det kræver at komme i mål.",
      room: ["Skabeloner til afvigelsesrapporter og procedurer", "Gældende standarder og interne procedurer som kilder", "En personlig tjekliste til review"],
      secret: "Tegninger, opskrifter og anden kerneviden behandles kun på en lokal model i virksomhedens eget miljø.",
      frees: "Forbedringer i produktionen frem for dokumentation ved skrivebordet.",
      layer: ["Egen tjekliste til review", "Skabelon til afvigelser", "Standarder og procedurer"],
      secretShort: "Tegninger og kerneviden"
    },
    {
      id: "jura", name: "Rådgivning og jura", size: "Mellemstor virksomhed",
      role: "Advokatfuldmægtig i et advokatfirma",
      workshop: "Viser sagens gang: klientmøde, research, udkast, kvalitetssikring og tidsregistrering.",
      room: ["Firmaets standardklausuler og skabeloner", "Egne notater og domsreferater som kilder", "En fast struktur til notater og memoer"],
      secret: "Klientdata og fortrolige dokumenter behandles kun på en lokal model.",
      frees: "Selve rådgivningen og klienten.",
      layer: ["Fast struktur til notater", "Standardklausuler", "Domsreferater og notater"],
      secretShort: "Klientsager"
    },
    {
      id: "handel", name: "Handel og service", size: "Stor virksomhed",
      role: "Butikschef i en kæde",
      workshop: "Viser ugen: vagtplan, kampagner, varebestilling, kundehenvendelser og oplæring af nye medarbejdere.",
      room: ["Skabeloner til vagtplaner og kampagner", "Kædens koncepter og manualer som kilder", "Et introforløb til nye medarbejdere"],
      secret: "Medarbejder- og kundeoplysninger bliver i kædens egne systemer.",
      frees: "Butikken, kunderne og kollegerne.",
      layer: ["Egen tone over for teamet", "Skabelon til kampagner", "Kædens koncepter"],
      secretShort: "Medarbejderdata"
    },
    {
      id: "logistik", name: "Transport og logistik", size: "Mellemstor virksomhed",
      role: "Disponent i et vognmandsfirma",
      workshop: "Viser, hvordan ruter bliver planlagt, ændringer håndteret og chauffører og kunder informeret.",
      room: ["Skabeloner til beskeder ved forsinkelser", "Kundeaftaler og leveringsvilkår som kilder", "En tjekliste til ændringer i sidste øjeblik"],
      secret: "Kundekontrakter og chaufførernes persondata bliver i firmaets eget miljø.",
      frees: "De problemer, der kræver en erfaren disponent.",
      layer: ["Klare beskeder", "Skabelon til forsinkelser", "Kundeaftaler"],
      secretShort: "Kundekontrakter"
    },
    {
      id: "organisation", name: "Organisationer og foreninger", size: "Organisation",
      role: "Konsulent i en interesseorganisation",
      workshop: "Viser medlemsrådgivning, høringssvar, nyhedsbreve og forberedelse af møder.",
      room: ["Skabeloner til høringssvar og svar til medlemmer", "Organisationens politik og tidligere svar som kilder", "En fælles tone på tværs af teamet"],
      secret: "Medlemmernes sager og oplysninger behandles kun lokalt.",
      frees: "Medlemmerne og det politiske arbejde.",
      layer: ["Organisationens tone", "Skabelon til høringssvar", "Politik og tidligere svar"],
      secretShort: "Medlemssager"
    }
  ];
  var byId = {};
  BRANCHES.forEach(function (b) { byId[b.id] = b; });
  var current = BRANCHES[0];

  /* ================= Topbar, menu, reveal ================= */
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

  /* ================= 01 Forløbet ================= */
  var steps = $$(".proc__step");
  var panels = $$(".pp");
  function showStep(n) {
    steps.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-step") === String(n))); });
    panels.forEach(function (p) { p.classList.toggle("is-on", p.getAttribute("data-panel") === String(n)); });
  }
  steps.forEach(function (b) { b.addEventListener("click", function () { showStep(b.getAttribute("data-step")); }); });
  showStep(1);

  /* ================= 02 Brancher ================= */
  var strip = $("#strip-chips");
  var catList = $("#cat-list");
  var catCard = $("#cat-card");
  var hsSelect = $("#hs-branch");

  BRANCHES.forEach(function (b) {
    var chip = document.createElement("button");
    chip.type = "button"; chip.className = "chip2"; chip.textContent = b.name;
    chip.setAttribute("data-b", b.id);
    chip.addEventListener("click", function () {
      setBranch(b.id, true);
      var t = document.getElementById("brancher");
      if (t) t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
    strip.appendChild(chip);

    var tab = document.createElement("button");
    tab.type = "button"; tab.className = "cat__tab"; tab.setAttribute("role", "tab");
    tab.setAttribute("data-b", b.id); tab.setAttribute("aria-selected", "false"); tab.setAttribute("aria-controls", "cat-card");
    tab.innerHTML = "<span></span><small></small>";
    tab.firstChild.textContent = b.name; tab.lastChild.textContent = b.size;
    tab.addEventListener("click", function () { setBranch(b.id, true); });
    catList.appendChild(tab);

    var opt = document.createElement("option");
    opt.value = b.id; opt.textContent = b.role;
    hsSelect.appendChild(opt);
  });

  catList.addEventListener("keydown", function (e) {
    if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].indexOf(e.key) < 0) return;
    e.preventDefault();
    var i = BRANCHES.indexOf(current);
    var d = (e.key === "ArrowDown" || e.key === "ArrowRight") ? 1 : -1;
    var next = BRANCHES[(i + d + BRANCHES.length) % BRANCHES.length];
    setBranch(next.id, true);
    var t = $(".cat__tab[data-b='" + next.id + "']"); if (t) t.focus();
  });

  function fillCard(b) {
    $$("[data-c]", catCard).forEach(function (n) {
      var k = n.getAttribute("data-c");
      if (k === "room") {
        n.innerHTML = "";
        b.room.forEach(function (r) { var li = document.createElement("li"); li.textContent = r; n.appendChild(li); });
      } else {
        n.textContent = b[k];
      }
    });
  }

  function setBranch(id, animate) {
    current = byId[id] || BRANCHES[0];
    $$(".cat__tab").forEach(function (t) {
      var on = t.getAttribute("data-b") === current.id;
      t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
    });
    if (animate && !reduce) {
      catCard.classList.add("is-swap");
      setTimeout(function () { fillCard(current); catCard.classList.remove("is-swap"); }, 160);
    } else { fillCard(current); }
    hsSelect.value = current.id;
    applyBranchToHarness();
    buildGateItems();
    var mail = $("#contact-mail");
    if (mail) mail.setAttribute("href", "mailto:kontakt@rykovparkov.dk?subject=" + encodeURIComponent("Pilotgruppe hos os (" + current.name + ")"));
  }

  /* ================= 03 Arbejdsrummet ================= */
  var STEPS = [
    { t: "Fundamentet", d: "Alt samles ét sted i jeres eget miljø med en fast indgangsfil: Læs mig først. Den fortæller ethvert AI-værktøj, hvem du er, hvordan du arbejder, og hvor tingene ligger. Alle ændringer bliver logget, så intet forsvinder." },
    { t: "Din måde at arbejde på", d: "Fra workshoppen kommer det, der gør arbejdsrummet personligt: din måde at skrive på, skabeloner til dine faste opgaver og de kilder, dit fag bygger på." },
    { t: "Modellerne kobles på", d: "Flere AI-modeller kan læse fra det samme fundament. Skifter du værktøj, starter du ikke forfra, for konteksten følger med. Det fortrolige går kun til en lokal model." },
    { t: "På alle dine enheder", d: "Arbejdsrummet følger dig fra computeren til telefonen og tabletten. Det er det samme fundament, uanset hvor du arbejder fra." },
    { t: "Grænserne", d: "Den svære del: Hvad må følge med mellem privat og arbejde, og hvad må aldrig forlade huset? Fundamentet deles i rum med klare grænser. Prøv dem herunder." }
  ];

  var HL = {
    wide: {
      vb: [960, 560],
      person: { cx: 480, cy: 78, r: 40 },
      spine: "M480,118 V250",
      pills: [
        { x: 160, y: 166, w: 200, h: 36, line: "M470,116 C420,142 280,140 260,166", down: "M260,202 V250" },
        { x: 380, y: 166, w: 200, h: 36, line: null, down: null },
        { x: 600, y: 166, w: 200, h: 36, line: "M490,116 C540,142 680,140 700,166", down: "M700,202 V250" }
      ],
      found: { x: 200, y: 250, w: 740, h: 170, tx: 218, ty: 274 },
      files: [
        { x: 394, y: 310, w: 112, h: 62, t: "Læs mig først", m: "Start her" },
        { x: 518, y: 310, w: 112, h: 62, t: "Projekter", m: "Mapper" },
        { x: 642, y: 310, w: 104, h: 62, t: "Ændringslog", m: "Historik" }
      ],
      models: [
        { x: 210, y: 470, w: 160, h: 56, t: "Cloud-model", m: "Stærk og åben", line: "M290,470 V420" },
        { x: 490, y: 470, w: 160, h: 56, t: "Cloud-model", m: "Godkendt af jer", line: "M570,470 V420" },
        { x: 770, y: 470, w: 160, h: 56, t: "Lokal model", m: "Kører hos jer", line: "M850,470 V420" }
      ],
      devices: [
        { x: 20, y: 22, w: 140, h: 32, t: "Computer", line: "M160,38 C300,38 340,62 442,68" },
        { x: 20, y: 64, w: 140, h: 32, t: "Telefon", line: "M160,80 C300,80 340,80 440,80" },
        { x: 20, y: 106, w: 140, h: 32, t: "Tablet", line: "M160,122 C300,122 350,100 446,94" }
      ],
      walls: [{ x1: 380, y1: 286, x2: 380, y2: 420 }, { x1: 760, y1: 286, x2: 760, y2: 420 }, { x1: 185, y1: 250, x2: 185, y2: 420 }],
      locks: [[380, 344], [760, 344], [185, 300]],
      comps: [["Sandkasse", 218, 302], ["Arbejdsrum", 398, 302], ["Fortroligt", 778, 302]],
      sandbox: { x: 216, y: 316, w: 148, h: 62, t: ["Frie forsøg"], m: "Ingen følsomme data" },
      secret: { x: 776, y: 316, w: 148, h: 62, max: 17, sub: "Bliver i huset" },
      priv: { x: 20, y: 250, w: 150, h: 170, lx: 32, ly: 274, items: [[32, 318, "Egne noter"], [32, 342, "Familiens kalender"]] },
      gateText: [20, 446, "Kun din skrivestil følger med"],
      devPriv: "M90,138 V250",
      fileFont: 12.5
    },
    tall: {
      vb: [360, 850],
      person: { cx: 180, cy: 106, r: 32 },
      spine: "M180,138 V330",
      pills: [
        { x: 50, y: 168, w: 260, h: 32 },
        { x: 50, y: 210, w: 260, h: 32 },
        { x: 50, y: 252, w: 260, h: 32 }
      ],
      found: { x: 16, y: 330, w: 328, h: 280, tx: 28, ty: 352 },
      files: [
        { x: 120, y: 392, w: 120, h: 44, t: "Læs mig først", m: "Start her" },
        { x: 120, y: 444, w: 120, h: 44, t: "Projekter", m: "Mapper" },
        { x: 120, y: 496, w: 120, h: 44, t: "Ændringslog", m: "Historik" }
      ],
      models: [
        { x: 16, y: 640, w: 96, h: 48, t: "Cloud", m: "Åben", line: "M64,640 V610" },
        { x: 120, y: 640, w: 120, h: 48, t: "Cloud-model", m: "Godkendt", line: "M180,640 V610" },
        { x: 248, y: 640, w: 96, h: 48, t: "Lokal", m: "Hos jer", line: "M296,640 V610" }
      ],
      devices: [
        { x: 16, y: 14, w: 100, h: 34, t: "Computer", line: "M66,48 C66,70 150,80 157,84" },
        { x: 130, y: 14, w: 100, h: 34, t: "Telefon", line: "M180,48 V74" },
        { x: 244, y: 14, w: 100, h: 34, t: "Tablet", line: "M294,48 C294,70 210,80 203,84" }
      ],
      walls: [{ x1: 112, y1: 364, x2: 112, y2: 610 }, { x1: 248, y1: 364, x2: 248, y2: 610 }, { x1: 16, y1: 716, x2: 344, y2: 716 }],
      locks: [[112, 580], [248, 580], [180, 716]],
      comps: [["Sandkasse", 22, 380], ["Arbejdsrum", 120, 380], ["Fortroligt", 256, 380]],
      sandbox: { x: 20, y: 392, w: 86, h: 60, t: ["Frie", "forsøg"], m: null },
      secret: { x: 254, y: 392, w: 86, h: 74, max: 10, sub: "Lokalt" },
      priv: { x: 16, y: 736, w: 328, h: 100, lx: 28, ly: 758, items: [[28, 786, "Egne noter · Familiens kalender"]] },
      gateText: [28, 818, "Kun din skrivestil følger med"],
      devPriv: null,
      fileFont: 12
    }
  };

  var stage = $("#hs-stage");
  var hs = $("#hs");
  var hsRefs = {};
  var hsLayout = null;
  var hsStep = 1;
  var playing = false, playTimer = null;

  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    Object.keys(attrs || {}).forEach(function (k) { if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(n);
    return n;
  }
  function txt(parent, x, y, cls, content, extra) {
    var a = { x: x, y: y, "class": cls };
    if (extra) Object.keys(extra).forEach(function (k) { a[k] = extra[k]; });
    var t = el("text", a, parent);
    t.textContent = content;
    return t;
  }
  function wrap(str, max) {
    var words = String(str).split(" "), lines = [], cur = "";
    words.forEach(function (w) {
      if (!cur) cur = w;
      else if ((cur + " " + w).length <= max) cur += " " + w;
      else { lines.push(cur); cur = w; }
    });
    if (cur) lines.push(cur);
    return lines.slice(0, 3);
  }
  function grp(parent, s, cls) { return el("g", { "class": "h-el" + (cls ? " " + cls : ""), "data-s": s }, parent); }
  function lock(parent, x, y) {
    el("path", { d: "M" + (x - 4) + "," + (y - 4) + " v-4 a4,4 0 0 1 8,0 v4", fill: "none", stroke: "#0B0E19", "stroke-width": 1.8 }, parent);
    el("rect", { x: x - 7, y: y - 4, width: 14, height: 11, rx: 1.5, "class": "h-lock" }, parent);
  }

  function buildHarness(name) {
    var L = HL[name];
    hsLayout = name;
    hsRefs = { pills: [], secret: null };
    stage.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + L.vb[0] + " " + L.vb[1], "aria-hidden": "true", focusable: "false" }, stage);
    var defs = el("defs", {}, svg);
    var pat = el("pattern", { id: "h-grid", width: 24, height: 24, patternUnits: "userSpaceOnUse" }, defs);
    el("path", { d: "M24 0H0V24", fill: "none", stroke: "rgba(255,255,255,.12)", "stroke-width": 1 }, pat);

    // Trin 5: privat konto (tegnes først, så den ligger bagved)
    var gp = grp(svg, 5);
    el("rect", { x: L.priv.x, y: L.priv.y, width: L.priv.w, height: L.priv.h, rx: 4, "class": "h-priv" }, gp);
    txt(gp, L.priv.lx, L.priv.ly, "h-m", "Din private konto", { style: "fill:#0B0E19" });
    L.priv.items.forEach(function (it) { txt(gp, it[0], it[1], "h-t", it[2], { style: "font-size:12.5px;font-weight:500" }); });
    txt(gp, L.gateText[0], L.gateText[1], "h-gate-t", L.gateText[2]);
    if (L.devPriv) el("path", { d: L.devPriv, "class": "h-line" }, gp);

    // Trin 1: rygrad fra person til fundament
    var g1l = grp(svg, 1);
    el("path", { d: L.spine, "class": "h-line" }, g1l);

    // Trin 1: fundament
    var gf = grp(svg, 1);
    el("rect", { x: L.found.x, y: L.found.y, width: L.found.w, height: L.found.h, rx: 4, "class": "h-found" }, gf);
    el("rect", { x: L.found.x, y: L.found.y, width: L.found.w, height: L.found.h, rx: 4, fill: "url(#h-grid)" }, gf);
    txt(gf, L.found.tx, L.found.ty, "h-found-t", "Fælles fundament");
    L.files.forEach(function (f) {
      el("rect", { x: f.x, y: f.y, width: f.w, height: f.h, rx: 3, "class": "h-file" }, gf);
      el("path", { d: "M" + (f.x + f.w - 16) + "," + f.y + " v10 h10", fill: "none", stroke: "rgba(255,255,255,.7)", "stroke-width": 1 }, gf);
      txt(gf, f.x + 10, f.y + (f.h > 50 ? 26 : 19), "h-file-t", f.t, { style: "font-size:" + L.fileFont + "px" });
      txt(gf, f.x + 10, f.y + (f.h > 50 ? 46 : 35), "h-file-m", f.m);
    });

    // Trin 5: rum i fundamentet
    var g5 = grp(svg, 5);
    L.comps.forEach(function (c) { txt(g5, c[1], c[2], "h-comp-t", c[0]); });
    var sb = L.sandbox;
    el("rect", { x: sb.x, y: sb.y, width: sb.w, height: sb.h, rx: 3, "class": "h-file" }, g5);
    sb.t.forEach(function (line, i) { txt(g5, sb.x + 10, sb.y + 24 + i * 16, "h-file-t", line); });
    if (sb.m) txt(g5, sb.x + 10, sb.y + 46, "h-file-m", sb.m);
    var se = L.secret;
    el("rect", { x: se.x, y: se.y, width: se.w, height: se.h, rx: 3, "class": "h-secret" }, g5);
    hsRefs.secret = el("g", {}, g5);
    hsRefs.secretBox = se;
    L.walls.forEach(function (w) {
      el("line", { x1: w.x1, y1: w.y1, x2: w.x2, y2: w.y2, "class": "h-wall-bg" }, g5);
      el("line", { x1: w.x1, y1: w.y1, x2: w.x2, y2: w.y2, "class": "h-wall" }, g5);
    });
    L.locks.forEach(function (p) { lock(g5, p[0], p[1]); });

    // Trin 2: personligt lag
    var g2 = grp(svg, 2);
    L.pills.forEach(function (p) {
      if (p.line) el("path", { d: p.line, "class": "h-line" }, g2);
      if (p.down) el("path", { d: p.down, "class": "h-line" }, g2);
    });
    L.pills.forEach(function (p) {
      el("rect", { x: p.x, y: p.y, width: p.w, height: p.h, rx: p.h / 2, "class": "h-pill" }, g2);
      hsRefs.pills.push(txt(g2, p.x + p.w / 2, p.y + p.h / 2 + 4.5, "h-t", "", { "text-anchor": "middle", style: "font-size:13px" }));
    });

    // Trin 3: modeller
    var g3 = grp(svg, 3);
    L.models.forEach(function (m) {
      el("path", { d: m.line, "class": "h-line is-solid" }, g3);
      el("rect", { x: m.x, y: m.y, width: m.w, height: m.h, rx: 3, "class": "h-model" }, g3);
      txt(g3, m.x + 10, m.y + 22, "h-model-t", m.t);
      txt(g3, m.x + 10, m.y + 40, "h-model-m", m.m);
    });

    // Trin 4: enheder
    var g4 = grp(svg, 4);
    L.devices.forEach(function (d) {
      el("path", { d: d.line, "class": "h-line h-line--cobalt is-solid" }, g4);
      el("rect", { x: d.x, y: d.y, width: d.w, height: d.h, rx: 3, "class": "h-box" }, g4);
      txt(g4, d.x + d.w / 2, d.y + d.h / 2 + 4.5, "h-t", d.t, { "text-anchor": "middle", style: "font-size:13px" });
    });

    // Personen ligger øverst
    var gper = grp(svg, 1, "h-person");
    el("circle", { cx: L.person.cx, cy: L.person.cy, r: L.person.r, "class": "ring" }, gper);
    el("circle", { cx: L.person.cx, cy: L.person.cy, r: L.person.r - 9, fill: "none", stroke: "#0B0E19", "stroke-opacity": 0.15 }, gper);
    txt(gper, L.person.cx, L.person.cy + 4.5, "", "DIG", { "text-anchor": "middle" });

    applyBranchToHarness();
  }

  function applyBranchToHarness() {
    if (!hsRefs.pills || !hsRefs.pills.length) return;
    hsRefs.pills.forEach(function (t, i) { t.textContent = current.layer[i]; });
    var g = hsRefs.secret, se = hsRefs.secretBox;
    if (g) {
      while (g.firstChild) g.removeChild(g.firstChild);
      var lines = wrap(current.secretShort, se.max);
      lines.forEach(function (line, i) { txt(g, se.x + 10, se.y + 22 + i * 15, "h-secret-t", line); });
      txt(g, se.x + 10, se.y + se.h - 10, "h-file-m", se.sub, { style: "fill:#D2FF3C" });
    }
  }

  var dotsWrap = $("#hs-dots");
  STEPS.forEach(function (s, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "hs__dot"; b.textContent = String(i + 1);
    b.setAttribute("aria-label", "Trin " + (i + 1) + ": " + s.t);
    b.addEventListener("click", function () { stopPlay(); setHsStep(i + 1); });
    dotsWrap.appendChild(b);
  });

  function setHsStep(n) {
    hsStep = Math.max(1, Math.min(5, n));
    hs.setAttribute("data-step", hsStep);
    $$(".h-el", stage).forEach(function (g) {
      var s = Number(g.getAttribute("data-s"));
      g.classList.toggle("on", s <= hsStep);
      g.classList.toggle("is-new", s === hsStep);
    });
    $$(".hs__dot").forEach(function (d, i) {
      if (i + 1 === hsStep) d.setAttribute("aria-current", "step"); else d.removeAttribute("aria-current");
      d.classList.toggle("is-done", i + 1 < hsStep);
    });
    $("#hs-count").textContent = "Trin " + hsStep + " af 5";
    $("#hs-steptitle").textContent = STEPS[hsStep - 1].t;
    $("#hs-desc").textContent = STEPS[hsStep - 1].d;
    $("#hs-prev").disabled = hsStep === 1;
    $("#hs-next").disabled = hsStep === 5;
    stage.setAttribute("aria-label", "Diagram, trin " + hsStep + ": " + STEPS[hsStep - 1].t);
  }

  function stopPlay() {
    playing = false; clearTimeout(playTimer);
    $("#hs-play").textContent = "Afspil";
  }
  function play(fromStart) {
    if (fromStart) setHsStep(1);
    playing = true; $("#hs-play").textContent = "Pause";
    var tick = function () {
      if (!playing) return;
      if (hsStep >= 5) { stopPlay(); return; }
      playTimer = setTimeout(function () { setHsStep(hsStep + 1); tick(); }, 3400);
    };
    tick();
  }
  $("#hs-prev").addEventListener("click", function () { stopPlay(); setHsStep(hsStep - 1); });
  $("#hs-next").addEventListener("click", function () { stopPlay(); setHsStep(hsStep + 1); });
  $("#hs-play").addEventListener("click", function () {
    if (playing) stopPlay(); else play(hsStep >= 5);
  });
  hsSelect.addEventListener("change", function () { setBranch(hsSelect.value, false); });
  $("#cat-go").addEventListener("click", function () {
    var t = document.getElementById("arbejdsrummet");
    if (t) t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    stopPlay();
    setTimeout(function () { reduce ? setHsStep(5) : play(true); }, reduce ? 0 : 600);
  });

  function pickHarness() {
    var name = stage.clientWidth < 600 ? "tall" : "wide";
    if (name !== hsLayout) { buildHarness(name); setHsStep(hsStep); }
  }
  buildHarness(stage.clientWidth < 600 ? "tall" : "wide");
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(pickHarness, 150); });

  if ("IntersectionObserver" in window && !reduce) {
    var autoplayed = false;
    var hio = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting && !autoplayed) { autoplayed = true; play(true); }
    }, { threshold: 0.45 });
    hio.observe(hs);
  }

  /* ================= Grænsetest ================= */
  var gateItems = $("#gate-items");
  var lanes = $$(".lane");
  var gateSel = "secret";
  function gateData() {
    return [
      { id: "stil", label: "Din skrivestil", home: "arbejde", ok: ["privat", "sandkasse", "arbejde", "fortroligt"], why: "Den er din. Den følger dig fra privat til arbejde og ind i alle rum, fordi den ikke indeholder data." },
      { id: "ide", label: "En idé fra sandkassen", home: "sandkasse", ok: ["sandkasse", "arbejde"], why: "Når en idé holder, flytter den fra sandkassen ind i arbejdsrummet som en fast skabelon. Den følger ikke med hjem." },
      { id: "skabelon", label: "Teamets skabeloner", home: "arbejde", ok: ["sandkasse", "arbejde", "fortroligt"], why: "Deles med kollegerne og kan bruges af den lokale model. De bliver på jobbet, når du logger af." },
      { id: "secret", label: current.secretShort, home: "fortroligt", ok: ["fortroligt"], why: "Behandles kun af den lokale model i jeres eget miljø. Det krydser ingen grænser." },
      { id: "privat", label: "Dine private noter", home: "privat", ok: ["privat"], why: "Arbejdsrummet kan ikke læse dem, og arbejdsgiveren ser dem aldrig." }
    ];
  }
  function buildGateItems() {
    var data = gateData();
    gateItems.innerHTML = "";
    data.forEach(function (d) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip2"; b.textContent = d.label; b.setAttribute("data-g", d.id);
      b.addEventListener("click", function () { gateSel = d.id; renderGate(); });
      gateItems.appendChild(b);
    });
    renderGate();
  }
  function renderGate() {
    var data = gateData();
    var d = data.filter(function (x) { return x.id === gateSel; })[0] || data[0];
    $$(".chip2", gateItems).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-g") === d.id)); });
    lanes.forEach(function (l) {
      var k = l.getAttribute("data-lane");
      var ok = d.ok.indexOf(k) > -1;
      l.classList.toggle("is-ok", ok);
      l.classList.toggle("is-no", !ok);
      l.classList.toggle("is-home", k === d.home);
      $(".lane__st", l).textContent = ok ? "Må være her" : "Stoppes ved grænsen";
    });
    $("#gate-why").textContent = d.label + ": " + d.why;
  }

  /* ================= CV-paneler ================= */
  $$("[data-cv]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var dlg = document.getElementById(btn.getAttribute("data-cv"));
      if (dlg && typeof dlg.showModal === "function") dlg.showModal();
      else if (dlg) dlg.setAttribute("open", "");
    });
  });
  $$("dialog.cv").forEach(function (dlg) {
    $$("[data-close]", dlg).forEach(function (b) { b.addEventListener("click", function () { dlg.close(); }); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  });

  /* ================= Start ================= */
  setBranch("kommune", false);
  setHsStep(1);
})();
