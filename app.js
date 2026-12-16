/* ==========================================================================
   RYKOV & PARKOV - Interactive Blueprint, Live Case & Briefing Engine
   ========================================================================== */

(function () {
  'use strict';

  // 1. Mobile Navigation Drawer
  const menuBtn = document.getElementById('btn-mobile-menu');
  const drawer = document.getElementById('mobile-drawer');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      const isOpen = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. 21-Day Workflow Blueprint Switcher
  const BLUEPRINTS = [
    {
      archLabel: '01 · Teknisk Arkitektur',
      archTitle: 'Lukket dokument- & protokolassistent',
      archText:
        'Indeksering af jeres egne SOP-manualer, kontrakter, tekniske specifikationer eller kvalitetsprocedurer i jeres eksisterende cloud-miljø (Azure / M365 eller isoleret Python-service) med kildehenvisning på hvert svar.',
      archTag: 'Ingen træning på kundedata · Fuld adgangsstyring',
      humanLabel: '02 · Forankring & Governance',
      humanTitle: 'Præcisionspraksis for fagspecialister',
      humanText:
        'Praktisk træning på teamets egne sager, klare verifikationsvaner for kildekontrol samt en kort, operationel AI-vejledning tilpasset afdelingens risikoprofil og EU AI Act art. 4.',
      effectLabel: '03 · Målbar Effekt & Grænse',
      effectTitle: 'Fra 40 minutters opslag til 90 sekunder',
      effectText:
        'Før/efter-måling på udvalgte opslags- og sagsgange. Vi fravælger bevidst ustrukturerede personfølsomme fritekstarkiver i et 21-dages sprint, så løsningen går sikkert i drift til aftalt tid.'
    },
    {
      archLabel: '01 · Teknisk Arkitektur',
      archTitle: 'Automatiseret rapport- & kravpipeline',
      archText:
        'Struktureret pipeline der omsætter rå mødereferater, tilsynsnoter, udbudsmateriale eller datatræk til kvalitetstjekkede førsteudkast i virksomhedens faste skabeloner med markering af mangler og afvigelser.',
      archTag: ' Deterministiske tjek + sprogmodel i fast skabelon',
      humanLabel: '02 · Forankring & Governance',
      humanTitle: 'Fagpersonen flyttes fra indtastning til vurdering',
      humanText:
        'Sidemandsoplæring med både superbrugere og skeptikere, så teamet ved præcis, hvor maskinen stopper, og hvor det faglige skøn tager over.',
      effectLabel: '03 · Målbar Effekt & Grænse',
      effectTitle: '50-70 % kortere vej til godkendt udkast',
      effectText:
        'Frigør tung specialisttid fra gentaget skrivebordsarbejde. Leveres uden binding til nye proprietære SaaS-licenser - I ejer selv koden og opsætningen efter aflevering.'
    },
    {
      archLabel: '01 · Teknisk Arkitektur',
      archTitle: 'Matematisk procesoptimering & regelmotor',
      archText:
        'Når flaskehalsen ikke kan løses med en sprogmodel alene: Detailspecifik algoritmisk optimering af ruter, kapacitet, batch-planlægning eller ressourceallokering kombineret med et forståeligt beslutningsinterface.',
      archTag: 'Algoritmisk præcision + menneskelig kontrolflade',
      humanLabel: '02 · Visuelt Studie & Forankring',
      humanTitle: 'Interaktiv simulering & visuel udrulning',
      humanText:
        'Vi omsætter komplekse optimeringsregler til korte film og interaktive beslutningscases bygget over jeres egne hverdagsfejl, så drift og ledelse forstår og bruger modellen fra dag ét.',
      effectLabel: '03 · Målbar Effekt & Grænse',
      effectTitle: 'Dokumenteret kapacitetsløft uden modstand på gulvet',
      effectText:
        'Starter med en afgrænset foranalyse på historiske driftsdata, før I beslutter fuld produktionsintegration og udrulningspakke.'
    }
  ];

  const bpContainer = document.getElementById('blueprint-body');
  const bpTabs = [
    document.getElementById('bp-tab-0'),
    document.getElementById('bp-tab-1'),
    document.getElementById('bp-tab-2')
  ];

  function renderBlueprint(index) {
    if (!bpContainer) return;
    const item = BLUEPRINTS[index];
    bpTabs.forEach(function (tab, i) {
      if (!tab) return;
      tab.classList.toggle('is-active', i === index);
      tab.setAttribute('aria-selected', String(i === index));
    });

    bpContainer.innerHTML =
      '<div>' +
        '<div class="bp-col-label">' + item.archLabel + '</div>' +
        '<h3 class="bp-col-title">' + item.archTitle + '</h3>' +
        '<p class="bp-col-text">' + item.archText + '</p>' +
        '<span class="bp-meta-tag">' + item.archTag + '</span>' +
      '</div>' +
      '<div>' +
        '<div class="bp-col-label">' + item.humanLabel + '</div>' +
        '<h3 class="bp-col-title">' + item.humanTitle + '</h3>' +
        '<p class="bp-col-text">' + item.humanText + '</p>' +
      '</div>' +
      '<div>' +
        '<div class="bp-col-label">' + item.effectLabel + '</div>' +
        '<h3 class="bp-col-title">' + item.effectTitle + '</h3>' +
        '<p class="bp-col-text">' + item.effectText + '</p>' +
      '</div>';
  }

  bpTabs.forEach(function (tab, idx) {
    if (tab) {
      tab.addEventListener('click', function () {
        renderBlueprint(idx);
      });
    }
  });
  renderBlueprint(0);

  // 3. Playable Executive Micro-Case (Sag 063: Fredag kl. 12)
  const btnSend = document.getElementById('sim-btn-send');
  const btnStop = document.getElementById('sim-btn-stop');
  const btnReset = document.getElementById('sim-btn-reset');
  const feedbackEl = document.getElementById('sim-feedback');

  function showSimResult(caught) {
    if (!feedbackEl) return;
    feedbackEl.classList.remove('sim-feedback--caught', 'sim-feedback--missed');
    feedbackEl.classList.add('is-visible');

    if (caught) {
      feedbackEl.classList.add('sim-feedback--caught');
      feedbackEl.innerHTML =
        '<strong>Korrekt bremset.</strong> Fragtfirmaet bekræfter kun, at bordene <em>afhentes på lageret</em> fredag senest kl. 12 - ikke at de er <em>leveret hos Klitvig Badehotel</em> kl. 12. AI-udkastet forveksler afhentning med levering, og Maja ville stå uden både borde og bakker til åbningen kl. 15. Præcis denne type domænespecifikke mikro-cases bygger vi til jeres teams, så kritisk dømmekraft sidder i hænderne.';
    } else {
      feedbackEl.classList.add('sim-feedback--missed');
      feedbackEl.innerHTML =
        '<strong>Fælden klappede.</strong> Læs fragtbekræftelsen igen: Bordene <em>afhentes</em> fredag senest kl. 12 - AI-udkastet lovede Maja, at de <em>er fremme hos hende</em> senest kl. 12. Sprogmodellen skrev velformuleret og selvsikkert, men kostede netop en nøglekunde åbningsdagen. Sådan træner vi 200 medarbejdere på 12 minutter i stedet for at sende en 40-siders AI-politik.';
    }
    if (btnReset) btnReset.hidden = false;
  }

  if (btnSend) {
    btnSend.addEventListener('click', function () {
      showSimResult(false);
    });
  }
  if (btnStop) {
    btnStop.addEventListener('click', function () {
      showSimResult(true);
    });
  }
  if (btnReset) {
    btnReset.addEventListener('click', function () {
      feedbackEl.classList.remove('is-visible', 'sim-feedback--caught', 'sim-feedback--missed');
      feedbackEl.innerHTML = '';
      btnReset.hidden = true;
    });
  }

  // 4. Interactive 20-Minute Briefing Builder
  const selTrack = document.getElementById('select-track');
  const selSize = document.getElementById('select-size');
  const selHorizon = document.getElementById('select-horizon');
  const previewEl = document.getElementById('brief-preview-text');
  const btnCopyBrief = document.getElementById('btn-copy-brief');
  const btnMailBrief = document.getElementById('btn-mailto-brief');
  const btnVcf = document.getElementById('btn-download-vcf');

  function updateBriefPreview() {
    if (!selTrack || !selSize || !selHorizon || !previewEl) return;
    const track = selTrack.value;
    const size = selSize.value;
    const horizon = selHorizon.value;

    const text =
      'EMNE: 20-minutters foranalyse - Rykov & Parkov\n\n' +
      '1. Primært spor: ' + track + '\n' +
      '2. Omfang: ' + size + '\n' +
      '3. Tidshorisont: ' + horizon + '\n' +
      '4. Agenda (20 min.): Konkret flaskehals, datagrænser i eget miljø og vurdering af om opgaven egner sig til et fastgrænset 21-dages forløb.';

    previewEl.textContent = text;
    if (btnMailBrief) {
      const subject = encodeURIComponent('Foranalyse (20 min.) - ' + track);
      const body = encodeURIComponent(text + '\n\nBedste hilsner\n[Navn / Virksomhed]');
      btnMailBrief.setAttribute('href', 'mailto:kontakt@rykovparkov.dk?subject=' + subject + '&body=' + body);
    }
  }

  [selTrack, selSize, selHorizon].forEach(function (el) {
    if (el) el.addEventListener('change', updateBriefPreview);
  });
  updateBriefPreview();

  if (btnCopyBrief) {
    btnCopyBrief.addEventListener('click', function () {
      if (!previewEl) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(previewEl.textContent);
      }
      const orig = btnCopyBrief.textContent;
      btnCopyBrief.textContent = 'Mødeoplæg kopieret';
      setTimeout(function () {
        btnCopyBrief.textContent = orig;
      }, 2000);
    });
  }

  if (btnVcf) {
    btnVcf.addEventListener('click', function () {
      const vcf = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'N:Parkov & Rykov;;;;',
        'FN:Rykov & Parkov - København',
        'ORG:Rykov & Parkov',
        'TITLE:Anvendt AI, Systemarkitektur & Kreativt Studie',
        'EMAIL;TYPE=INTERNET:kontakt@rykovparkov.dk',
        'URL:https://martinrykovibsen.github.io/Rykov-Parkov/',
        'NOTE:Martin Rykov Ibsen & Kristian Videmark Parkov - København.',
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
