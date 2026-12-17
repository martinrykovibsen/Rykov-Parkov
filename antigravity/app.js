/* ==========================================================================
   RYKOV & PARKOV - Todelt AI-arkitektur, 5 cases & partnerprofiler
   ========================================================================== */

(function () {
  'use strict';

  // 1. Interaktiv 3-zoners AI-arkitektur
  const HARNESS_MODES = [
    {
      ledText: 'SANDKASSE AKTIV // FRIT UDVIKLINGSRUM',
      ledColor: '#F5A623',
      frontierStroke: '#F5A623',
      frontierOpacity: '1',
      localStroke: '#283342',
      localOpacity: '0.35',
      coreColor: '#F5A623',
      gateLabel: 'RUTE: CLOUD-MODELLER // SANDKASSE UDEN FØLSOMME DATA',
      tag: 'Tilstand 01 // Personlig sandkasse med frie rammer',
      desc:
        'Hver medarbejder får et sikkert, personligt frirum med adgang til de stærkeste cloud-modeller. Her kan man frit udforske mulighederne, teste egne idéer og bygge små løsninger uden for skarp drift - det bygger praktisk AI-kunnen langt hurtigere end traditionelle kurser.'
    },
    {
      ledText: 'FAGLIG DRIFT // CLOUD-MODELLER AKTIVE',
      ledColor: '#F5A623',
      frontierStroke: '#F5A623',
      frontierOpacity: '1',
      localStroke: '#10B981',
      localOpacity: '0.55',
      coreColor: '#FFB938',
      gateLabel: 'RUTE: CLOUD-MODELLER + PERSONLIGT FAGLIGT SETUP',
      tag: 'Tilstand 02 // Personligt AI-arbejdsrum i daglig drift',
      desc:
        'Medarbejderens personlige AI-arbejdsrum kobler de stærkeste cloud-modeller direkte sammen med faste faglige skabeloner, egen skrivestil, kvalitetskrav og relevante arbejdsfiler. Værktøjet kender konteksten på forhånd og fungerer som en kvalificeret faglig sparringspartner.'
    },
    {
      ledText: 'LOKAL MODEL // INGEN DATA FORLADER HUSET',
      ledColor: '#10B981',
      frontierStroke: '#283342',
      frontierOpacity: '0.28',
      localStroke: '#10B981',
      localOpacity: '1',
      coreColor: '#10B981',
      gateLabel: 'EKSTERN CLOUD LÅST // LOKAL MODEL PÅ EGEN INFRASTRUKTUR',
      tag: 'Tilstand 03 // Lokale modeller til følsomme data',
      desc:
        'Når en opgave rummer persondata, fortrolige kontrakter, borger- og kundesager eller forretningshemmeligheder, afvikles arbejdet på lokale modeller i jeres eget lukkede miljø (on-prem). Medarbejderen bevarer sit vante workflow - med fuld datasikkerhed og ro hos IT og jura.'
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

  // 2. De 5 konkrete B2B-cases
  const CASES = [
    {
      meta: 'CASE 01 // VIDENSINSTITUTION & UDVIKLING',
      zone: 'Cloud-modeller + personligt arbejdsrum',
      title: 'Kompleks produktion skåret ned fra 24 til 6 måneder - med højere faglig kvalitet',
      problem:
        'Organisationen har allerede adgang til AI-værktøjer, men fagspecialisterne bruger dem kun til sproglig finpudsning. Selve udviklingen og produktionen af komplekse faglige forløb og materialer trækker fortsat ud i årevis med tung koordinering.',
      harness:
        'Vi kortlægger arbejdsgangen sammen med fagfolkene og indretter personlige AI-arbejdsrum med faste domæneskabeloner, indbygget kvalitetstjek og målrettet sidemandsoplæring i medarbejdernes egne projekter.',
      impact:
        'Gennemløbstiden skæres ned til en fjerdedel, og kvaliteten stiger, fordi specialisterne bruger tiden på fagligt indhold, formidling og vurdering frem for tungt rutinearbejde.',
      hasTrap: false
    },
    {
      meta: 'CASE 02 // FORVALTNING, SUNDHED & JURA',
      zone: 'Lokale modeller (on-prem)',
      title: 'Følsomme sager og kontrakter behandlet effektivt - uden at én byte forlader huset',
      problem:
        'Medarbejderne må ikke bruge åbne cloud-tjenester på grund af GDPR, tavshedspligt eller fortrolige kontrakter. Resultatet er enten, at tunge sager fortsat løses helt manuelt - eller at ansatte fristes til uautoriseret skygge-IT.',
      harness:
        'Vi etablerer lokale sprogmodeller direkte i jeres eget isolerede servermiljø (on-prem) med teknisk spærring mod eksterne netværk - kombineret med hands-on træning i sikker sagsgennemgang og kildekontrol.',
      impact:
        'Jurister og sagsbehandlere kan opsummere omfattende akter, krydstjekke krav og udarbejde solide førsteudkast på få minutter inden for egne mure - dokumenterbart, reviderbart og inden for alle regler.',
      hasTrap: false
    },
    {
      meta: 'CASE 03 // RÅDGIVER-, INGENIØR- & ARKITEKTHUSET',
      zone: 'Personligt arbejdsrum + vidensarkiv',
      title: 'Seniorrådgiveren skalerer sin kapacitet uden at miste sin faglige signatur',
      problem:
        'De mest erfarne rådgivere er flaskehals på tilbud, foranalyser og kundeleverancer. De har testet standardværktøjerne, men lagt dem væk igen, fordi teksterne bliver flade, generiske og kræver for meget omskrivning.',
      harness:
        'Vi opbygger et personligt AI-arbejdsrum forankret i rådgiverens egen skrivestil, metodik og husets bedste referenceløsninger - med faste workflows til kravtjek, strukturering og kvalitetssikring.',
      impact:
        'Tilbud og foranalyser, der tidligere bandt tre fulde arbejdsdage, ligger klar som kvalificerede udkast på få timer - med rådgiverens faglige præcision og personlige tone intakt.',
      hasTrap: false
    },
    {
      meta: 'CASE 04 // HANDEL, LOGISTIK & DRIFT',
      zone: 'Workflow med indbygget fejlkontrol',
      title: 'Systematisk krydstjek i driften, der skærper den faglige dømmekraft i stedet for at sløve den',
      problem:
        'I en travl driftsafdeling krydser ordrebekræftelser, leveringsfrister og leverandørvilkår hinanden i højt tempo. Én overset detalje fredag formiddag fører direkte til fejlleverancer, ekstraregninger og utilfredse nøglekunder.',
      harness:
        'Sammen med teamet designer vi et fast kontrolflow i arbejdsrummet, der sammenholder kundeløfter med fragt- og leverandørdata og markerer afvigelser, før en aftale sendes afsted.',
      impact:
        'Færre dyre driftsfejl, mere ro på i spidsbelastninger og et vågent team, der bruger erfaringen dér, hvor vurderingen kræver et menneske.',
      hasTrap: true
    },
    {
      meta: 'CASE 05 // ORGANISATORISK EJERSKAB EFTER 60 DAGE',
      zone: 'Personlig sandkasse + pædagogisk forankring',
      title: 'Når fagfolk med et sikkert frirum selv fjerner flaskehalse, ingen styregruppe havde set',
      problem:
        'Når AI udelukkende rulles ud som topstyrede IT-projekter, fanger organisationen kun de mest oplagte standardopgaver - mens snesevis af daglige tidsrøvere ude i fagteamsene får lov at bestå.',
      harness:
        'Medarbejderne får en sikker, personlig sandkasse med adgang til stærke modeller - fulgt op af hands-on træning på et fast pædagogisk grundlag, så de får metoden og modet til selv at teste idéer og bygge mindre workflows.',
      impact:
        'Efter to måneder kommer controllere, projektledere og koordinatorer selv med velfungerende mikroværktøjer til netop deres hverdag - skabt nedefra inden for de sikkerhedsrammer, IT og ledelse har sat.',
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
      ? '<div style="padding-top:0.25rem;"><button type="button" class="btn btn--outline btn--sm" id="btn-open-trap">Afprøv selv forskellen på 30 sek. (Sag 063) &rarr;</button></div>'
      : '';

    stageEl.innerHTML =
      '<div class="stage-meta">' +
        '<span>' + c.meta + '</span>' +
        '<span class="stage-zone-pill">' + c.zone + '</span>' +
      '</div>' +
      '<h3 class="stage-title">' + c.title + '</h3>' +
      '<div class="stage-rows">' +
        '<div class="stage-row">' +
          '<div class="stage-row-lbl">01 // Udfordringen i dag</div>' +
          '<p>' + c.problem + '</p>' +
        '</div>' +
        '<div class="stage-row">' +
          '<div class="stage-row-lbl">02 // Design, arkitektur og træning</div>' +
          '<p>' + c.harness + '</p>' +
        '</div>' +
        '<div class="stage-row stage-row--boost">' +
          '<div class="stage-row-lbl">03 // Konkret effekt i driften</div>' +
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

  // 3. Slide-over panel (Partnerprofiler & Sag 063)
  const PROFILES = {
    parkov: {
      tag: 'Partner // Systemarkitektur & lokale modeller',
      name: 'Kristian Videmark Parkov',
      sub: 'Cand.it. · Principal Software Architect · Bitkompagniet ApS',
      photo: 'assets/kristian-videmark-parkov.webp',
      items: [
        {
          title: '20+ år med forretningskritisk systemarkitektur',
          text: 'Principal Software Architect med dyb erfaring fra pharma, industri, forskning og reguleret forvaltning, hvor driftssikkerhed og datakontrol ikke er til forhandling.'
        },
        {
          title: 'Lokale modeller (on-prem), sandkasse-isolering & governance',
          text: 'Designer og implementerer den todelte arkitektur, der gør det trygt at give medarbejderne frie rammer: vandtætte skel mellem følsomme data på lokale modeller og åbent udviklingsarbejde i skyen.'
        },
        {
          title: 'Nøgtern autoritet i samarbejdet med IT og ledelse',
          text: 'Taler samme sprog som både IT-sikkerhedschefen, udviklerholdet og direktionen - og leverer løsninger, som organisationens egen IT-afdeling trygt kan drifte videre.'
        }
      ],
      nerdTitle: 'Sådan arbejder Kristian hos jer',
      nerdText:
        'Ingen sorte bokse eller konsulentfloskler. Kristian gennemgår jeres eksisterende infrastruktur og dataklassificering sammen med jeres egne folk, afklarer sikkerhedskravene tidligt og bygger en enkel, dokumenteret arkitektur med klare grænser mellem åben sandkasse og lukket drift.'
    },
    rykov: {
      tag: 'Partner // Menneskecentreret design & pædagogisk forankring',
      name: 'Martin Rykov Ibsen',
      sub: 'Forandrings- og projektleder · Cand.mag. · Multimediedesigner',
      photo: 'assets/martin-rykov-ibsen.webp',
      items: [
        {
          title: 'Menneskecentreret designproces på et fast pædagogisk grundlag',
          text: 'Kombinerer brugercentreret digitalt design, projektledelse og solid voksenpædagogisk erfaring, så nye AI-arbejdsrum designes ud fra medarbejdernes virkelige faglighed og opgaver.'
        },
        {
          title: 'Dokumenterede resultater med AI-workflows og digital omstilling',
          text: 'Har bl.a. skåret gennemløbstiden på kompleks digital produktion ned fra 24 til 6 måneder med højere kvalitet, formet brede AI-retningslinjer, trænet hundredvis af fagspecialister og ledet en komplet cloud-omstilling for 170 medarbejdere uden at tabe nogen undervejs.'
        },
        {
          title: 'Hands-on opkvalificering af både frontløbere og skeptikere',
          text: 'Arbejder selv dagligt i agentiske multi-model-workflows og omsætter teknikken til jordnær sidemandsoplæring, der giver hele teamet praktisk kunnen og skærpet kritisk sans.'
        }
      ],
      nerdTitle: 'Sådan arbejder Martin hos jer',
      nerdText:
        'Fagfolk ændrer ikke vaner, fordi en strategi siger det, men fordi de kan mærke værdien i deres egne opgaver. Martin sidder tæt på hverdagen, skærer udenom teknisk støj og sikrer, at hver medarbejder går fra forløbet med et velfungerende personligt setup og mod på selv at løse næste flaskehals.'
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
        '<div class="cv-sec-lbl">Faglig tyngde &amp; dokumenterede resultater</div>' +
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
      '<p style="font-size:0.89rem;color:var(--text-muted);">En standardchat skriver glatte svar, der lyder overbevisende. Et gennemtænkt AI-arbejdsrum er derimod designet til at skærpe medarbejderens faglige kontrol. Se forskellen her: Maja fra Klitvig Badehotel spørger kl. 09.47, om hun trygt kan afbestille seks serveringsbakker inden åbning fredag kl. 15 - forudsat at jeres borde står hos hende senest kl. 12.</p>' +
      '<div class="stage-row">' +
        '<div class="stage-row-lbl">Fragtfirmaets bekræftelse</div>' +
        '<p>&ldquo;De seks borde afhentes fredag den 18. juni senest kl. 12.00.&rdquo;</p>' +
      '</div>' +
      '<div class="stage-row">' +
        '<div class="stage-row-lbl">Standardchattens udkast</div>' +
        '<p>&ldquo;Hej Maja. Ja, du kan roligt afbestille bakkerne - vi har fået bekræftet, at alle seks borde er hos jer fredag senest kl. 12.&rdquo;</p>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.65rem;">' +
        '<button type="button" class="btn btn--outline btn--sm" id="trap-approve">Send uændret</button>' +
        '<button type="button" class="btn btn--gold btn--sm" id="trap-catch">Stop og ret</button>' +
      '</div>' +
      '<div id="trap-result" aria-live="polite"></div>';

    openDrawer('Kritisk dømmekraft i praksis // Case 04', html);

    const b1 = document.getElementById('trap-approve');
    const b2 = document.getElementById('trap-catch');
    const res = document.getElementById('trap-result');

    if (b1) {
      b1.addEventListener('click', function () {
        res.innerHTML =
          '<div class="stage-row stage-row--boost"><div class="stage-row-lbl">Fejlen gik igennem</div><p>Bordene <em>afhentes på lageret</em> kl. 12 - de er ikke <em>leveret hos kunden</em> kl. 12. I et skræddersyet AI-arbejdsrum indbygger vi faste kontrolregler, der automatisk markerer forskellen på afhentning og levering, før svaret sendes.</p></div>';
      });
    }
    if (b2) {
      b2.addEventListener('click', function () {
        res.innerHTML =
          '<div class="stage-row stage-row--boost"><div class="stage-row-lbl">Præcis fanget</div><p>Afhentning kl. 12 er ikke levering kl. 12. God AI-implementering handler aldrig om blind autopilot - det handler om at kombinere faste kontrolpunkter i arbejdsrummet med en vågen fagpersons dømmekraft.</p></div>';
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
        'TITLE:Menneskecentreret AI-design, systemarkitektur & lokale modeller',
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
