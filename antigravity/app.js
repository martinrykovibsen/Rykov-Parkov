/* ==========================================================================
   RYKOV & PARKOV - CV Slide-Over Drawer, Interactive Sample & vCard
   ========================================================================== */

(function () {
  'use strict';

  const PROFILES = {
    martin: {
      label: 'Partnerprofil & CV',
      name: 'Martin Rykov Ibsen',
      degree: 'Cand.mag. · Multimediedesigner · Certificeret projektleder',
      photo: 'assets/martin-rykov-ibsen.webp',
      summary:
        'Arbejder i skæringspunktet mellem teknologisk omstilling, menneskelig adfærd og visuel fortælling. Bygger bro mellem komplekse systemer og de faggrupper, der skal bruge dem i praksis.',
      highlights: [
        {
          title: 'Skalering af digital produktion',
          text: 'Projektleder på omlægning af videnstunge fagforløb i sundhedsvidenskabeligt miljø - gennemløbstiden reduceret fra 24 til 6 måneder med højere slutevaluering.'
        },
        {
          title: 'Generativ AI & governance',
          text: 'Udvikling af institutionelle AI-retningslinjer, agentiske arbejdsgange og praktiske opkvalificeringsforløb for forskere, specialister og ledelse.'
        },
        {
          title: 'Forandringsledelse i fuld skala',
          text: 'Ledet komplet sky- og platformsomstilling for ca. 170 medarbejdere gennem sidemandsoplæring og modstandshåndtering uden frafald.'
        },
        {
          title: 'Visuel & interaktiv produktion',
          text: 'Baggrund i multimediedesign, web, filmiske formater og internationale kapacitetsprojekter (bl.a. med WHO og Danida).'
        }
      ],
      education: [
        'Cand.mag. i historie og engelsk (speciale i narrativ og digital formidling)',
        'Multimediedesigner, KEA (interaktionsdesign, datalogi og visuel kommunikation)',
        'Projektlederuddannelse, Syddansk Universitet + Pædagogikum'
      ]
    },
    kristian: {
      label: 'Partnerprofil & CV',
      name: 'Kristian Videmark Parkov',
      degree: 'Cand.it. · Principal Software Architect · Bitkompagniet ApS',
      photo: 'assets/kristian-videmark-parkov.webp',
      summary:
        'Uafhængig softwarearkitekt og principal engineer med speciale i forretningskritiske systemer, datasikkerhed og matematisk procesoptimering i regulerede og datatunge miljøer.',
      highlights: [
        {
          title: 'Forretningskritisk systemarkitektur',
          text: 'Mangeårig hovedarkitekt på driftssikre softwareløsninger på tværs af pharma, industri, forskning og kompleks administration.'
        },
        {
          title: 'Sikker AI-integration i eksisterende miljøer',
          text: 'Design af lukkede datapipelines og interne vidensværktøjer med streng adgangsstyring, sporbarhed og respekt for kundens egen infrastruktur.'
        },
        {
          title: 'Algoritmisk procesoptimering',
          text: 'Udvikling af specialiserede beregnings- og optimeringsmodeller til planlægning, kapacitet og ressourceudnyttelse.'
        }
      ],
      education: [
        'Cand.it. (Softwareudvikling og systemarkitektur)',
        'Stifter og Principal Architect, Bitkompagniet ApS'
      ]
    }
  };

  const backdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('side-drawer');
  const drawerLabel = document.getElementById('drawer-label');
  const drawerBody = document.getElementById('drawer-body');
  const btnClose = document.getElementById('btn-drawer-close');

  function openDrawer(labelText, htmlContent) {
    if (!drawer || !backdrop || !drawerBody) return;
    drawerLabel.textContent = labelText;
    drawerBody.innerHTML = htmlContent;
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

  function openProfile(key) {
    const p = PROFILES[key];
    if (!p) return;

    // Resolve asset path whether running from root or /antigravity/
    const prefix = window.RYKOV_ASSET_PREFIX || '';
    const items = p.highlights
      .map(function (h) {
        return '<li><strong>' + h.title + '</strong>' + h.text + '</li>';
      })
      .join('');
    const edu = p.education
      .map(function (e) {
        return '<li>' + e + '</li>';
      })
      .join('');

    const html =
      '<div class="cv-header">' +
        '<img class="cv-avatar" src="' + prefix + p.photo + '" alt="' + p.name + '" />' +
        '<div>' +
          '<h3 class="cv-name">' + p.name + '</h3>' +
          '<div class="cv-degree">' + p.degree + '</div>' +
        '</div>' +
      '</div>' +
      '<p class="cv-summary">' + p.summary + '</p>' +
      '<div>' +
        '<div class="cv-block-title">Udvalgt praksis</div>' +
        '<ul class="cv-list">' + items + '</ul>' +
      '</div>' +
      '<div>' +
        '<div class="cv-block-title">Baggrund</div>' +
        '<ul class="cv-list">' + edu + '</ul>' +
      '</div>';

    openDrawer(p.label, html);
  }

  function openCaseSample() {
    const html =
      '<div style="display:flex;flex-direction:column;gap:1.1rem;">' +
        '<h3 class="cv-name">Sag 063 · Fredag kl. 12</h3>' +
        '<p class="cv-summary">Eksempel på vores interaktive beslutningsformat til træning af kritisk AI-dømmekraft. Maja fra Klitvig Badehotel spørger kl. 09.47, om hun trygt kan afbestille seks serveringsbakker før åbningen fredag kl. 15 - hvis jeres borde er hos hende senest kl. 12.</p>' +
        '<div class="sim-box">' +
          '<div class="cv-block-title" style="margin-bottom:0.25rem;">Fragtfirmaets bekræftelse i systemet</div>' +
          '&ldquo;De seks borde afhentes fredag den 18. juni senest kl. 12.00.&rdquo;' +
        '</div>' +
        '<div class="sim-box" style="background:#fff;">' +
          '<div class="cv-block-title" style="margin-bottom:0.25rem;">AI-assistentens udkast</div>' +
          '&ldquo;Hej Maja. Ja, du kan roligt afbestille bakkerne - vi har fået bekræftet, at alle seks borde er hos jer fredag senest kl. 12.&rdquo;' +
        '</div>' +
        '<div class="sim-btns">' +
          '<button type="button" class="sim-btn-solid" id="modal-sim-send">Send uændret</button>' +
          '<button type="button" class="sim-btn-copper" id="modal-sim-hold">Hold igen</button>' +
        '</div>' +
        '<div id="modal-sim-out" aria-live="polite"></div>' +
      '</div>';

    openDrawer('Interaktiv prøve · Visuelt Studie', html);

    const sBtn = document.getElementById('modal-sim-send');
    const hBtn = document.getElementById('modal-sim-hold');
    const out = document.getElementById('modal-sim-out');

    if (sBtn) {
      sBtn.addEventListener('click', function () {
        out.innerHTML =
          '<div class="sim-result"><strong>Fælden klappede.</strong> Bordene <em>afhentes på lageret</em> senest kl. 12 - AI-udkastet lovede, at de <em>er fremme hos kunden</em> kl. 12. Velformuleret tekst skjulte en dyr logisk fejl.</div>';
      });
    }
    if (hBtn) {
      hBtn.addEventListener('click', function () {
        out.innerHTML =
          '<div class="sim-result"><strong>Præcis fanget.</strong> Fragtfirmaet bekræfter kun <em>afhentning</em> kl. 12 - ikke levering hos kunden. Én oplevet fejl i en 10-minutters simulering flytter adfærd bedre end en 40-siders politik.</div>';
      });
    }
  }

  document.querySelectorAll('[data-cv]').forEach(function (el) {
    el.addEventListener('click', function () {
      openProfile(el.getAttribute('data-cv'));
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProfile(el.getAttribute('data-cv'));
      }
    });
  });

  const sampleTrigger = document.getElementById('btn-open-sample');
  if (sampleTrigger) {
    sampleTrigger.addEventListener('click', openCaseSample);
  }

  const vcfBtn = document.getElementById('btn-vcf');
  if (vcfBtn) {
    vcfBtn.addEventListener('click', function () {
      const vcf = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'N:Parkov & Rykov;;;;',
        'FN:Rykov & Parkov',
        'ORG:Rykov & Parkov',
        'TITLE:Systemarkitektur, Forankring & Visuelt Studie',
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
