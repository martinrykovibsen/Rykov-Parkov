/* ==========================================================================
   RYKOV & PARKOV - Interactive Jet-Engine Schematic, 5 Workflow Cases & CVs
   ========================================================================== */

(function () {
  'use strict';

  // 1. Constructivist Jet-Motor Instrument (3 Thrust States)
  const THRUST_STATES = [
    {
      frictionW: 255,
      craftX: 285,
      craftW: 155,
      finPoints: '268,42 285,42 285,178 268,178',
      vectorX2: 330,
      readout: 'Uden workflow: 65 % af ugen ædes af manuelt rugbrødsarbejde.',
      metric: '35 % kernefaglighed'
    },
    {
      frictionW: 112,
      craftX: 152,
      craftW: 288,
      finPoints: '122,42 152,24 152,196 122,178',
      vectorX2: 418,
      readout: '1. workflow i drift: Rutinebøvlet skæres væk omkring medarbejderen.',
      metric: '74 % kernefaglighed'
    },
    {
      frictionW: 54,
      craftX: 98,
      craftW: 342,
      finPoints: '64,42 98,14 98,206 64,178',
      vectorX2: 454,
      readout: 'Jetmotor på teamet: Samme mennesker - fuld kraft på det, de er bedst til.',
      metric: '88 % kernefaglighed'
    }
  ];

  const thrustBtns = document.querySelectorAll('[data-thrust]');
  const rectFriction = document.getElementById('svg-friction-bar');
  const rectCraft = document.getElementById('svg-craft-bar');
  const polyNozzle = document.getElementById('svg-jet-nozzle');
  const lineVector = document.getElementById('svg-thrust-line');
  const dotVector = document.getElementById('svg-thrust-head');
  const txtReadout = document.getElementById('thrust-caption');
  const txtMetric = document.getElementById('thrust-metric');

  function setThrust(idx) {
    const st = THRUST_STATES[idx];
    if (!st) return;

    thrustBtns.forEach(function (b, i) {
      b.classList.toggle('is-active', i === idx);
      b.setAttribute('aria-pressed', String(i === idx));
    });

    if (rectFriction) rectFriction.setAttribute('width', String(st.frictionW));
    if (rectCraft) {
      rectCraft.setAttribute('x', String(st.craftX));
      rectCraft.setAttribute('width', String(st.craftW));
    }
    if (polyNozzle) polyNozzle.setAttribute('points', st.finPoints);
    if (lineVector) lineVector.setAttribute('x2', String(st.vectorX2));
    if (dotVector) dotVector.setAttribute('cx', String(st.vectorX2));
    if (txtReadout) txtReadout.textContent = st.readout;
    if (txtMetric) txtMetric.textContent = st.metric;
  }

  thrustBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setThrust(parseInt(btn.getAttribute('data-thrust'), 10));
    });
  });

  // 2. Five Concrete Humanist AI Workflow Cases
  const CASES = [
    {
      num: 'CASE 01 // TILBUD & RÅDGIVNING',
      badge: 'Rådgivere · Ingeniører · Arkitekter',
      headline: 'Fra to dages klippe-klistre til to timers skarp faglig tilpasning',
      human:
        'Jeres dygtigste seniorer vinder opgaver på deres faglige blik og kundetæft - men brænder aftener af på at grave i 40 gamle PDF-tilbud, referencer og kravspecifikationer.',
      workflow:
        'Vi bygger et lukket tilbuds- og kravflow i jeres eget miljø, der trækker på jeres egne bedste referencer, krydstjekker kundens kravliste punkt for punkt og samler et skarpt førsteudkast i jeres faste format.',
      jet:
        'Rådgiveren bruger energien på løsningen, prisen og relationen frem for formatering. I kan svare hurtigere på udbud uden at gå på kompromis med kvaliteten.',
      hasTrap: false
    },
    {
      num: 'CASE 02 // ORDRE, FRAGT & DRIFT',
      badge: 'Produktion · Handel · Logistik',
      headline: 'Slut med dyre følgesmuttere mellem ordrebekræftelse, lager og fragt',
      human:
        'Disponenten eller projektkoordinatoren holder styr på ti bolde ad gangen. Når tempoet er højt fredag formiddag, koster én overset detalje i en leverandørmail hurtigt både penge og kundetillid.',
      workflow:
        'Et skræddersyet kontrol- og svarworkflow, der automatisk sammenholder kundeaftaler, fragtbekræftelser og fakturaer og markerer uoverensstemmelser, før nogen trykker send.',
      jet:
        'Medarbejderen beholder det fulde overblik og den personlige kundekontakt, men har en utrættelig makker, der fanger fodfejlene i tide.',
      hasTrap: true
    },
    {
      num: 'CASE 03 // VIDEN, KVALITET & SOP',
      badge: 'Kvalitet · Teknik · Regulerede brancher',
      headline: 'Øjeblikkeligt svar med præcis kilde i tunge manualer og procedurer',
      human:
        'Nøglemedarbejdere afbrydes konstant som levende opslagsværker, fordi nyere kolleger ikke kan finde rundt i hundredvis af interne retningslinjer, datablade og lovkrav.',
      workflow:
        'En sikker, intern vidensassistent koblet direkte på jeres godkendte dokumenter med streng adgangsstyring - hvert eneste svar linker direkte til originalafsnittet, så intet gætter i blinde.',
      jet:
        'Nye folk bliver selvkørende langt hurtigere, fejlraten falder, og jeres tungeste specialister får sammenhængende arbejdsro tilbage.',
      hasTrap: false
    },
    {
      num: 'CASE 04 // KUNDESERVICE & SUPPORT',
      badge: 'Teknisk support · Medlems- & kundeteams',
      headline: 'En AI-makker bag skærmen - ikke en dum chatbot foran kunden',
      human:
        'Jeres kundemedarbejdere kender nuancerne og menneskene i den anden ende, men bruger halvdelen af dagen på at lede i gamle sagstråde og skrive de samme tekniske forklaringer forfra.',
      workflow:
        'Vi bygger assistenten ind på medarbejderens side af bordet: Den opsummerer historikken, henter den rigtige tekniske løsning og klargør et svarudkast i virksomhedens egen tone.',
      jet:
        'Kunden møder stadig et rigtigt, kompetent menneske - men svartiden halveres, og selv komplekse sager løses i første hug.',
      hasTrap: false
    },
    {
      num: 'CASE 05 // FELTNOTER, MØDER & PROJEKT',
      badge: 'Projektledere · Tilsyn · Værkførere',
      headline: 'Fra mundtlige observationer på farten til færdigt referat og handling',
      human:
        'Folkene ude ved kunderne og på pladsen ser alt det vigtige, men dokumentationen hober sig op til sene aftentimer ved tastaturet.',
      workflow:
        'Et enkelt tale-til-struktur-workflow på telefon eller laptop, der omsætter rå indtalinger efter et møde eller tilsyn til skarpe referater, opgavepunkter og kundebreve i jeres skabelon.',
      jet:
        'Viden bliver fanget mens den er frisk, intet falder mellem to stole, og projektlederen får sine aftener tilbage.',
      hasTrap: false
    }
  ];

  const caseTabs = document.querySelectorAll('[data-case]');
  const dossierBox = document.getElementById('case-dossier');

  function renderCase(idx) {
    const c = CASES[idx];
    if (!c || !dossierBox) return;

    caseTabs.forEach(function (t, i) {
      t.classList.toggle('is-active', i === idx);
      t.setAttribute('aria-selected', String(i === idx));
    });

    const trapHtml = c.hasTrap
      ? '<div style="padding-top:0.35rem;"><button type="button" class="btn btn--ghost btn--sm" id="btn-case-trap">Prøv 30-sekunders testen: Sag 063 &rarr;</button></div>'
      : '';

    dossierBox.innerHTML =
      '<div class="dossier-top">' +
        '<span>' + c.num + '</span>' +
        '<span class="dossier-badge">' + c.badge + '</span>' +
      '</div>' +
      '<h3 class="dossier-headline">' + c.headline + '</h3>' +
      '<div class="dossier-steps">' +
        '<div class="dossier-step">' +
          '<div class="dossier-step-label">01 · Styrken der bremses i dag</div>' +
          '<p>' + c.human + '</p>' +
        '</div>' +
        '<div class="dossier-step">' +
          '<div class="dossier-step-label">02 · AI-workflowet vi bygger</div>' +
          '<p>' + c.workflow + '</p>' +
        '</div>' +
        '<div class="dossier-step dossier-step--jet">' +
          '<div class="dossier-step-label">03 · Jetmotor-effekten</div>' +
          '<p>' + c.jet + '</p>' +
        '</div>' +
      '</div>' +
      trapHtml;

    const trapBtn = document.getElementById('btn-case-trap');
    if (trapBtn) {
      trapBtn.addEventListener('click', openTrapModal);
    }
  }

  caseTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      renderCase(parseInt(tab.getAttribute('data-case'), 10));
    });
  });
  renderCase(0);

  // 3. Slide-Over Drawer (Partner CVs & Sag 063 Micro-Test)
  const PROFILES = {
    parkov: {
      tag: 'Partnerprofil & CV',
      name: 'Kristian Videmark Parkov',
      sub: 'Cand.it. · Principal Software Architect · Bitkompagniet ApS',
      photo: 'assets/kristian-videmark-parkov.webp',
      items: [
        {
          title: 'Forretningskritisk systemarkitektur (20+ år)',
          text: 'Hovedarkitekt og principal engineer på tunge, driftssikre løsninger på tværs af pharma, industri, forskning og kompleks administration.'
        },
        {
          title: 'Sikker AI i virksomhedens eget miljø',
          text: 'Bygger lukkede workflows, integrationer og datapipelines med styr på rettigheder, sikkerhed og vedligeholdelse - uden at binde kunden til unødige licenser.'
        },
        {
          title: 'Ro og overblik i maskinrummet',
          text: 'Kendt for at skære ind til kernen af komplekse tekniske knuder og tale et ligeværdigt, uprætentiøst sprog med både IT-afdeling, ledelse og medarbejdere.'
        }
      ],
      nerdTitle: 'Mennesket bag arkitekturen',
      nerdText:
        'Ud over at være teknisk sværvægter er Kristian skarp skribent og mangeårig spilstyrer på tværs af komplekse bordrollespilskampagner - inklusive et fast hold for vennekredsens 10-12-årige. Evnen til at skabe struktur, tryghed og fælles retning rundt om et bord tager han direkte med ind i kundeprojekterne.'
    },
    rykov: {
      tag: 'Partnerprofil & CV',
      name: 'Martin Rykov Ibsen',
      sub: 'Cand.mag. · Multimediedesigner · Certificeret projektleder',
      photo: 'assets/martin-rykov-ibsen.webp',
      items: [
        {
          title: 'AI-opkvalificering & praktiske arbejdsgange',
          text: 'Udvikling af AI-retningslinjer, hands-on workshops (10-200+ deltagere) og konkrete agentiske arbejdsflows for fagspecialister og vidensarbejdere.'
        },
        {
          title: 'Dokumenteret forandringskraft uden tabte kolleger',
          text: 'Har bl.a. nedbragt gennemløbstiden på kompleks digital produktion fra 24 til 6 måneder og ledet fuld cloud-omstilling for ca. 170 medarbejdere med nul frafald.'
        },
        {
          title: 'Brugercentreret design & formidling',
          text: 'Kombinerer humanistisk analyse med multimediedesign, projektstyring i fast dagsmodel og international projekterfaring (bl.a. med WHO og Danida).'
        }
      ],
      nerdTitle: 'Mennesket bag forankringen',
      nerdText:
        'Historiker, systembygger og formidlingsnørd, der bygger alt fra interaktive læringsapps og automatiserede Python-til-print-værktøjer til illustrerede feltguides til højtlæsning derhjemme. Drevet af grundtanken om, at teknologi skal frigøre menneskers skaberkraft - aldrig erstatte deres dømmekraft.'
    }
  };

  const backdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('side-drawer');
  const drawerTag = document.getElementById('drawer-tag');
  const drawerBody = document.getElementById('drawer-body');
  const btnClose = document.getElementById('btn-drawer-close');

  function openDrawer(tag, html) {
    if (!drawer || !backdrop || !drawerBody) return;
    drawerTag.textContent = tag;
    drawerBody.innerHTML = html;
    backdrop.classList.add('is-open');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
  }

  if (btnClose) btnClose.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  function showFounder(key) {
    const p = PROFILES[key];
    if (!p) return;
    const prefix = window.RYKOV_ASSET_PREFIX || '';
    const listHtml = p.items
      .map(function (it) {
        return '<li><strong>' + it.title + '</strong>' + it.text + '</li>';
      })
      .join('');

    const html =
      '<div class="cv-head">' +
        '<img class="cv-thumb" src="' + prefix + p.photo + '" alt="' + p.name + '" />' +
        '<div>' +
          '<h3 class="cv-title">' + p.name + '</h3>' +
          '<div class="cv-sub">' + p.sub + '</div>' +
        '</div>' +
      '</div>' +
      '<div>' +
        '<div class="cv-section-label">Erfaring &amp; Kernekompetencer</div>' +
        '<ul class="cv-items">' + listHtml + '</ul>' +
      '</div>' +
      '<div class="nerd-box">' +
        '<strong>' + p.nerdTitle + '</strong>' +
        p.nerdText +
      '</div>';

    openDrawer(p.tag, html);
  }

  function openTrapModal() {
    const html =
      '<h3 class="cv-title">Sag 063 · Fredag kl. 12</h3>' +
      '<p style="font-size:0.9rem;color:var(--ink-muted);">Hvorfor mennesket altid skal have hænderne på rattet: Maja fra Klitvig Badehotel spørger kl. 09.47, om hun trygt kan afbestille seks serveringsbakker før åbningen fredag kl. 15 - hvis jeres borde er hos hende senest kl. 12.</p>' +
      '<div class="dossier-step">' +
        '<div class="dossier-step-label">Fragtfirmaets bekræftelse i systemet</div>' +
        '<p>&ldquo;De seks borde afhentes fredag den 18. juni senest kl. 12.00.&rdquo;</p>' +
      '</div>' +
      '<div class="dossier-step">' +
        '<div class="dossier-step-label">Standard-AI uden workflow-sikring foreslår</div>' +
        '<p>&ldquo;Hej Maja. Ja, du kan roligt afbestille bakkerne - vi har fået bekræftet, at alle seks borde er hos jer fredag senest kl. 12.&rdquo;</p>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.65rem;">' +
        '<button type="button" class="btn btn--solid btn--sm" id="trap-send">Send uændret</button>' +
        '<button type="button" class="btn btn--vermilion btn--sm" id="trap-stop">Stop og ret</button>' +
      '</div>' +
      '<div id="trap-out" aria-live="polite"></div>';

    openDrawer('Praktisk dømmekraft · Case 02', html);

    const bSend = document.getElementById('trap-send');
    const bStop = document.getElementById('trap-stop');
    const out = document.getElementById('trap-out');

    if (bSend) {
      bSend.addEventListener('click', function () {
        out.innerHTML =
          '<div class="dossier-step dossier-step--jet"><div class="dossier-step-label">Fælden klappede</div><p>Bordene <em>afhentes på lageret</em> kl. 12 - de er ikke <em>leveret hos Maja</em> kl. 12. Derfor bygger vi workflows, der fremhæver netop forskellen på afhentning og levering for medarbejderen i stedet for at lade en sprogmodel gætte glat.</p></div>';
      });
    }
    if (bStop) {
      bStop.addEventListener('click', function () {
        out.innerHTML =
          '<div class="dossier-step dossier-step--jet"><div class="dossier-step-label">Præcis fanget</div><p>Fragtfirmaet bekræfter kun <em>afhentning</em> kl. 12 - ikke levering hos kunden. Et godt AI-workflow udskifter ikke disponentens erfaring; det flager afvigelsen, så disponenten træffer den rigtige beslutning på 10 sekunder.</p></div>';
      });
    }
  }

  document.querySelectorAll('[data-founder]').forEach(function (el) {
    el.addEventListener('click', function () {
      showFounder(el.getAttribute('data-founder'));
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showFounder(el.getAttribute('data-founder'));
      }
    });
  });

  // 4. vCard Download
  const vcfBtn = document.getElementById('btn-vcf');
  if (vcfBtn) {
    vcfBtn.addEventListener('click', function () {
      const vcf = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'N:Parkov & Rykov;;;;',
        'FN:Rykov & Parkov - AI Workflows',
        'ORG:Rykov & Parkov',
        'TITLE:Humanistiske AI-workflows & Systemarkitektur',
        'EMAIL;TYPE=INTERNET:kontakt@rykovparkov.dk',
        'URL:https://martinrykovibsen.github.io/Rykov-Parkov/',
        'END:VCARD'
      ].join('\r\n');
      const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Rykov_og_Parkov.vcf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }
})();
