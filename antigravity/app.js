/* ==========================================================================
   RYKOV & PARKOV v4 - Interactive Cyborg Harness Router, 5 Cases & CV Drawer
   ========================================================================== */

(function () {
  'use strict';

  // 1. Interactive 3-Mode Cyborg Harness Console
  const HARNESS_MODES = [
    {
      ledText: 'SANDBOX AKTIV // FRIT TOKEN-BUDGET',
      ledColor: '#F5A623',
      frontierStroke: '#F5A623',
      frontierOpacity: '1',
      localStroke: '#283342',
      localOpacity: '0.35',
      coreColor: '#F5A623',
      gateLabel: 'CLOUD: ÅBEN (PRIVAT / IKKE-FØLSOMT)',
      tag: 'Tilstand 01 // Den Frie Sandkasse (Privat + Arbejde)',
      desc:
        'Medarbejderen har sit eget frirum og betalte tokens til også at bygge private projekter, hobby-værktøjer og vilde eksperimenter med verdens stærkeste modeller. Den der leger med kraftværket søndag aften, knuser tre ugers flaskehalse mandag morgen.'
    },
    {
      ledText: 'FRONTIER BOOST // MULTI-MODEL AKTIV',
      ledColor: '#F5A623',
      frontierStroke: '#F5A623',
      frontierOpacity: '1',
      localStroke: '#10B981',
      localOpacity: '0.55',
      coreColor: '#FFB938',
      gateLabel: 'ROUTER: FRONTIER + PERSONLIGE SKILLS',
      tag: 'Tilstand 02 // Frontier-Kraftværk på Opgaven',
      desc:
        'Medarbejderens personlige Harness kobler verdens stærkeste frontier-modeller direkte sammen med vedkommendes egne skills, skrivestil, scripts og faglige værktøjer. Ikke en passiv chatboks - et aktivt eksoskelet til hjernen.'
    },
    {
      ledText: 'LOKAL BOKS // 0 BYTES FORLADER HUSET',
      ledColor: '#10B981',
      frontierStroke: '#283342',
      frontierOpacity: '0.28',
      localStroke: '#10B981',
      localOpacity: '1',
      coreColor: '#10B981',
      gateLabel: 'CLOUD: LÅST // LOKAL MODEL KØRER',
      tag: 'Tilstand 03 // Lokal Model-Sluse & Lufttæt Governance',
      desc:
        'Så snart opgaven rører persondata, patient-/borgersager, kontrakter eller kerne-IP, skifter det samme Harness over på lokale modeller i jeres eget lukkede miljø. Samme arbejdsform - nul datalæk og ro i maven hos jura og IT.'
    }
  ];

  const modeBtns = document.querySelectorAll('[data-mode]');
  const ledEl = document.getElementById('harness-led');
  const ledTxt = document.getElementById('harness-led-text');
  const pathFrontier = document.getElementById('svg-path-frontier');
  const boxFrontier = document.getElementById('svg-box-frontier');
  const pathLocal = document.getElementById('svg-path-local');
  const boxLocal = document.getElementById('svg-box-local');
  const coreCircle = document.getElementById('svg-core-dot');
  const gateTxt = document.getElementById('svg-gate-text');
  const readoutTag = document.getElementById('harness-readout-tag');
  const readoutDesc = document.getElementById('harness-readout-desc');

  function setHarnessMode(idx) {
    const m = HARNESS_MODES[idx];
    if (!m) return;

    modeBtns.forEach(function (b, i) {
      b.classList.toggle('is-active', i === idx);
      b.setAttribute('aria-pressed', String(i === idx));
    });

    if (ledEl) ledEl.style.color = m.ledColor;
    if (ledTxt) ledTxt.textContent = m.ledText;

    if (pathFrontier) {
      pathFrontier.setAttribute('stroke', m.frontierStroke);
      pathFrontier.setAttribute('stroke-opacity', m.frontierOpacity);
    }
    if (boxFrontier) {
      boxFrontier.setAttribute('stroke', m.frontierStroke);
      boxFrontier.setAttribute('stroke-opacity', m.frontierOpacity);
    }
    if (pathLocal) {
      pathLocal.setAttribute('stroke', m.localStroke);
      pathLocal.setAttribute('stroke-opacity', m.localOpacity);
    }
    if (boxLocal) {
      boxLocal.setAttribute('stroke', m.localStroke);
      boxLocal.setAttribute('stroke-opacity', m.localOpacity);
    }
    if (coreCircle) coreCircle.setAttribute('fill', m.coreColor);
    if (gateTxt) gateTxt.textContent = m.gateLabel;
    if (readoutTag) {
      readoutTag.textContent = m.tag;
      readoutTag.style.color = m.ledColor;
    }
    if (readoutDesc) readoutDesc.textContent = m.desc;
  }

  modeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setHarnessMode(parseInt(btn.getAttribute('data-mode'), 10));
    });
  });

  // 2. Five Cyborg-Harness Cases
  const CASES = [
    {
      meta: 'CASE 01 // VIDENSINSTITUTION & UDVIKLING',
      zone: 'Frontier + Egne Skills',
      title: 'Når en 24-måneders produktionsproces skæres ned til en fjerdedel',
      problem:
        'Institutionen har allerede købt AI-adgang, men fagspecialisterne bruger den kun til lidt korrektur, mens selve produktionen af komplekse forløb og rapporter stadig slæber sig afsted i årevis.',
      harness:
        'Hver projektleder og specialist udstyres med sit eget Harness med faste domæne-skills, skabeloner, kvalitetstjek og fri sandkasse til at bygge egne små hjælpeværktøjer undervejs.',
      impact:
        'Gennemløbstiden kollapser fra år til måneder - og kvaliteten stiger, fordi fagfolkene bruger kræfterne på indhold og pædagogik i stedet for manuelt samlebåndsarbejde.',
      hasTrap: false
    },
    {
      meta: 'CASE 02 // REGULERET FORVALTNING, SUNDHED & JURA',
      zone: 'Lokal Model-Sluse (On-Prem)',
      title: 'Tunge, følsomme sager behandlet med jetmotor - uden at én byte forlader huset',
      problem:
        'Medarbejderne må ikke røre sky-AI pga. GDPR, patientdata eller fortrolige kontrakter. Resultatet er enten total stilstand - eller farlig skygge-IT fra private telefoner.',
      harness:
        'Parkov kobler lokale open-weight modeller direkte ind i jeres eget lukkede servermiljø som en del af medarbejderens Harness, med teknisk spærring mod eksterne API-kald på følsomme mapper.',
      impact:
        'Sagsbehandlere og jurister kan nu opsummere akter, krydstjekke regler og skrive udkast på minutter inden for murene - 100 % lovligt og reviderbart.',
      hasTrap: false
    },
    {
      meta: 'CASE 03 // RÅDGIVER-, INGENIØR- & ARKITEKTHUSET',
      zone: 'Personligt Harness + Vidensarkiv',
      title: 'Seniorrådgiveren der pludselig kan svare og prototype som et helt team',
      problem:
        'De tungeste seniorer er flaskehals på alle tilbud, analyser og kundeleverancer, og standard-Copilot skriver alt for fladt og generisk til, at de gider bruge det.',
      harness:
        'Vi bygger et personligt Harness fodret med rådgiverens eget sprog (Voice Card), virksomhedens bedste tidligere løsninger og agentiske værktøjer, der bygger regneark, prototyper og udbudstjek direkte.',
      impact:
        'Tilbud og foranalyser der før åd tre arbejdsdage, ligger klar til sidste faglige finpudsning på to timer - med rådgiverens egen skarpe signatur intakt.',
      hasTrap: false
    },
    {
      meta: 'CASE 04 // HANDEL, LOGISTIK & DRIFT',
      zone: 'Agentisk Kontrol-Harness',
      title: 'Disponenten der selv automatiserer sine værste fejlkilder væk',
      problem:
        'I driften vælter ordrebekræftelser, fragttider og leverandørpriser ind. En enkelt overset formulering fredag formiddag koster straks penge og sure nøglekunder.',
      harness:
        'Når disponenten får sit eget Harness og lærer at tøjle det, bygger vi sammen et kontrolflow, der krydstjekker aftaler mod fragtpapirer og flager fælderne, før nogen trykker godkend.',
      impact:
        'Færre dyre smuttere, lavere puls i teamet og menneskelig dømmekraft lige dér, hvor den tæller.',
      hasTrap: true
    },
    {
      meta: 'CASE 05 // DEN UFORUDSIGELIGE 2.0-EFFEKT',
      zone: 'Fri Sandkasse + Token-Pulje',
      title: 'Hvad der sker 60 dage efter, I giver 25 medarbejdere fri leg i maskinrummet',
      problem:
        'Direktionen tror, at enhver AI-gevinst skal planlægges af en styregruppe på forhånd. Derfor opdager de aldrig de vildeste muligheder ude i afdelingerne.',
      harness:
        'Alle får en sikker privat sandkasse med betalt token-pulje og opbakning til at bygge alt fra rollespilsgeneratorer og sportstrackere hjemme til små automatiseringer på jobbet.',
      impact:
        'Pludselig kommer lagerchefen, controlleren og kundekonsulenten mandag morgen med interne mikro-værktøjer, som intet IT-konsulenthus nogensinde kunne have udtænkt oppefra.',
      hasTrap: false
    }
  ];

  const caseBtns = document.querySelectorAll('[data-case]');
  const stageEl = document.getElementById('case-stage');

  function renderCase(idx) {
    const c = CASES[idx];
    if (!c || !stageEl) return;

    caseBtns.forEach(function (b, i) {
      b.classList.toggle('is-active', i === idx);
      b.setAttribute('aria-selected', String(i === idx));
    });

    const trapHtml = c.hasTrap
      ? '<div style="padding-top:0.25rem;"><button type="button" class="btn btn--outline btn--sm" id="btn-open-trap">Test din egen dømmekraft på 30 sek. (Sag 063) &rarr;</button></div>'
      : '';

    stageEl.innerHTML =
      '<div class="stage-meta">' +
        '<span>' + c.meta + '</span>' +
        '<span class="stage-zone-pill">' + c.zone + '</span>' +
      '</div>' +
      '<h3 class="stage-title">' + c.title + '</h3>' +
      '<div class="stage-rows">' +
        '<div class="stage-row">' +
          '<div class="stage-row-lbl">01 // Hvorfor AI ikke rykker her i dag</div>' +
          '<p>' + c.problem + '</p>' +
        '</div>' +
        '<div class="stage-row">' +
          '<div class="stage-row-lbl">02 // Harness-opsætningen vi ruller ud</div>' +
          '<p>' + c.harness + '</p>' +
        '</div>' +
        '<div class="stage-row stage-row--boost">' +
          '<div class="stage-row-lbl">03 // Cyborg-effekten i hverdagen</div>' +
          '<p>' + c.impact + '</p>' +
        '</div>' +
      '</div>' +
      trapHtml;

    const trapBtn = document.getElementById('btn-open-trap');
    if (trapBtn) trapBtn.addEventListener('click', openTrapDrawer);
  }

  caseBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      renderCase(parseInt(b.getAttribute('data-case'), 10));
    });
  });
  renderCase(0);

  // 3. Slide-Over Drawer (CVs + Sag 063)
  const PROFILES = {
    parkov: {
      tag: 'Partner // Arkitektur & Lokale Modeller',
      name: 'Kristian Videmark Parkov',
      sub: 'Cand.it. · Principal Software Architect · Bitkompagniet ApS',
      photo: 'assets/kristian-videmark-parkov.webp',
      items: [
        {
          title: '20+ år i forretningskritisk systemarkitektur',
          text: 'Principal engineer med dyb erfaring fra pharma, industri, forskning og kompleks forvaltning, hvor sikkerhed og drift ikke er til forhandling.'
        },
        {
          title: 'Lokale modeller, sandkasse-isolerering & governance',
          text: 'Bygger den tekniske arkitektur, der gør det sikkert at slippe medarbejderne fri: lufttætte skel mellem følsomme on-prem-modeller og åbne frontier-sandkasser.'
        },
        {
          title: 'Uprætentiøs autoritet i maskinrummet',
          text: 'Skaber øjeblikkelig ro hos både IT-sikkerhedschefen, direktøren og udviklerholdet uden konsulentfloskler.'
        }
      ],
      nerdTitle: 'Nørde-DNA uden filter',
      nerdText:
        'Skarp skribent og utrættelig spilstyrer, der driver flere bordrollespilskampagner sideløbende - herunder en fast kampagne for hele vennekredsens 10-12-årige børn. Den naturlige leder i ethvert rum, selvom han hårdnakket nægter at kalde sig leder.'
    },
    rykov: {
      tag: 'Partner // Harness-Design & Menneskelig Frigørelse',
      name: 'Martin Rykov Ibsen',
      sub: 'Cand.mag. · Multimediedesigner · Certificeret projektleder',
      photo: 'assets/martin-rykov-ibsen.webp',
      items: [
        {
          title: 'Praktiker i eget multi-model Harness',
          text: 'Bygger og arbejder selv dagligt i et fuldt udbygget agentisk harness på tværs af verdens stærkeste modeller, skills, kodeværktøjer og vidensarkiver.'
        },
        {
          title: 'Dokumenteret forandringskraft i store organisationer',
          text: 'Har nedbragt gennemløbstiden på kompleks digital produktion fra 24 til 6 måneder, formet brede AI-retningslinjer og flyttet 170 ansatte over på ny skyplatform uden at tabe én eneste undervejs.'
        },
        {
          title: 'Fra forsigtig bruger til selvkørende cyborg',
          text: 'Træner og coacher både superbrugere og skeptiske fagspecialister, så kraftværket ikke bare installeres, men bliver brugt med mod og kritisk sans.'
        }
      ],
      nerdTitle: 'Nørde-DNA uden filter',
      nerdText:
        'Historiker, værktøjsbygger og totalnørd, der i sin egen sandkasse bygger alt fra automatiserede Python-til-print feltguides til højtlæsning med datteren til interaktive læringsspil og 80\'er-filmtrailere. Beviset på, hvad der sker, når arbejde og skaberglæde får lov at dele motor.'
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

  function openFounder(key) {
    const p = PROFILES[key];
    if (!p) return;
    const prefix = window.RYKOV_ASSET_PREFIX || '';
    const itemsHtml = p.items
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
        '<div class="cv-sec-lbl">Faglig tyngde &amp; resultater</div>' +
        '<ul class="cv-items">' + itemsHtml + '</ul>' +
      '</div>' +
      '<div class="nerd-panel">' +
        '<strong>' + p.nerdTitle + '</strong>' +
        p.nerdText +
      '</div>';

    openDrawer(p.tag, html);
  }

  function openTrapDrawer() {
    const html =
      '<h3 class="cv-title">Sag 063 · Fredag kl. 12</h3>' +
      '<p style="font-size:0.89rem;color:var(--text-muted);">En kastreret chatboks skriver glatte svar, der lyder rigtige. Et ordentligt Harness er bygget til at støtte menneskets kritiske sans. Se forskellen her: Maja fra Klitvig Badehotel spørger kl. 09.47, om hun kan afbestille seks serveringsbakker før åbning fredag kl. 15 - hvis jeres borde er hos hende senest kl. 12.</p>' +
      '<div class="stage-row">' +
        '<div class="stage-row-lbl">Fragtfirmaets rå bekræftelse</div>' +
        '<p>&ldquo;De seks borde afhentes fredag den 18. juni senest kl. 12.00.&rdquo;</p>' +
      '</div>' +
      '<div class="stage-row">' +
        '<div class="stage-row-lbl">Standard-chatboksens forslag</div>' +
        '<p>&ldquo;Hej Maja. Ja, du kan roligt afbestille bakkerne - vi har fået bekræftet, at alle seks borde er hos jer fredag senest kl. 12.&rdquo;</p>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.65rem;">' +
        '<button type="button" class="btn btn--outline btn--sm" id="trap-approve">Send uændret</button>' +
        '<button type="button" class="btn btn--gold btn--sm" id="trap-catch">Stop og ret</button>' +
      '</div>' +
      '<div id="trap-result" aria-live="polite"></div>';

    openDrawer('Cyborg-dømmekraft // Case 04', html);

    const b1 = document.getElementById('trap-approve');
    const b2 = document.getElementById('trap-catch');
    const res = document.getElementById('trap-result');

    if (b1) {
      b1.addEventListener('click', function () {
        res.innerHTML =
          '<div class="stage-row stage-row--boost"><div class="stage-row-lbl">Fælden klappede</div><p>Bordene <em>afhentes på lageret</em> kl. 12 - de er ikke <em>fremme hos Maja</em> kl. 12. En medarbejder med et rigtigt Harness har regler, der flager forskellen på afhentning og levering automatisk.</p></div>';
      });
    }
    if (b2) {
      b2.addEventListener('click', function () {
        res.innerHTML =
          '<div class="stage-row stage-row--boost"><div class="stage-row-lbl">Præcis fanget</div><p>Afhentning kl. 12 er ikke levering kl. 12. Cyborg-tanken handler aldrig om blind autopilot - den handler om at forstærke en vågen fagperson med skarpe værktøjer.</p></div>';
      });
    }
  }

  document.querySelectorAll('[data-founder]').forEach(function (el) {
    el.addEventListener('click', function () {
      openFounder(el.getAttribute('data-founder'));
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openFounder(el.getAttribute('data-founder'));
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
        'FN:Rykov & Parkov',
        'ORG:Rykov & Parkov',
        'TITLE:Personlige AI-Harnesses, Lokale Modeller & Forankring',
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
