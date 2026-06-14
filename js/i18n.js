/* ============================================================
   CorpLean – i18n.js
   Sprachumschalter: Deutsch (Standard) ↔ Englisch
   Translations are embedded here for file:// compatibility;
   the canonical source files are assets/i18n/de.json / en.json.
   ============================================================ */

(function () {
  'use strict';

  /* ── Übersetzungsdaten ─────────────────────────────────── */
  const TRANSLATIONS = {
    de: {
      meta: {
        title: 'CorpLean – Professionelle Lernlösungen für die Industrie'
      },
      nav: {
        leistungen: 'Leistungen', vorteile: 'Vorteile',
        simulation: 'Simulation', kontakt: 'Kontakt',
        cta: 'Beratung anfragen',
        login: 'Anmelden',
        back_to_site: 'Zurück zur Website',
        aria_logo: 'CorpLean Startseite', aria_menu: 'Menü öffnen'
      },
      hero: {
        label: 'Webbasierte Lernlösungen · B2B · Industrie',
        heading: 'Individuelles Lernen, das Ihre Mitarbeiter wirklich weiterbringt.',
        text: 'CorpLean entwickelt maßgeschneiderte, webbasierte Lernkonzepte für Unternehmen im verarbeitenden und produzierenden Gewerbe – praxisnah, effizient und nachhaltig.',
        cta_primary: 'Beratung anfragen', cta_secondary: 'Leistungen entdecken',
        mockup_progress: 'Ihr Lernfortschritt: Modul 3 / 5',
        mockup_badge1: 'Modul abgeschlossen', mockup_badge2: '12 Min. verbleibend',
        mockup_sim_badge: 'Live-Simulation'
      },
      stats: {
        aria: 'Kennzahlen',
        partners: 'Unternehmenspartner', recommend: 'Weiterempfehlungsrate',
        employees: 'Trainierte Mitarbeiter',
        experience: 'Erfahrung in der Industrie', experience_suffix: ' Jahre'
      },
      leistungen: {
        label: 'Was wir für Sie tun', heading: 'Unsere Leistungen',
        intro: 'Von der ersten Analyse bis zum laufenden Betrieb – wir begleiten Sie auf dem gesamten Weg zu einer modernen Lernkultur in Ihrem Unternehmen.',
        card1_title: 'Maßgeschneiderte Lernpfade',
        card1_text: 'Wir entwickeln Lerninhalte, die exakt auf Ihre Prozesse, Produkte und Mitarbeiter abgestimmt sind. Keine Standardlösungen – echte Individualität, die greift.',
        card2_title: 'Webbasierte E-Learning-Module',
        card2_text: 'Jederzeit und von jedem Gerät zugänglich. Ihre Mitarbeiter lernen flexibel im eigenen Tempo – ob am Schreibtisch, in der Produktion oder unterwegs.',
        card3_title: 'Interaktive Simulationen',
        card3_text: 'Komplexe Abläufe verständlich machen: Mit praxisnahen Simulationen üben Ihre Mitarbeiter Situationen, bevor sie im Alltag auf sie treffen – sicher und ohne Risiko.',
        card4_title: 'Persönliche Begleitung',
        card4_text: 'Von der ersten Analyse über die Konzeption bis zur kontinuierlichen Weiterentwicklung: Wir sind Ihr verlässlicher Partner, der Ihr Unternehmen wirklich kennt.'
      },
      vorteile: {
        label: 'Überzeugende Gründe', heading: 'Warum CorpLean?',
        intro: 'Wir haben digitales Lernen für die Industrie von Grund auf gedacht – mit allem, was professionelle Unternehmen wirklich brauchen.',
        item1_title: '100 % maßgeschneidert',
        item1_text: 'Kein Einheitsprodukt – jede Lösung wird exklusiv für Ihr Unternehmen, Ihre Prozesse und Ihre Belegschaft entwickelt.',
        item2_title: 'DSGVO-konform',
        item2_text: 'Datenschutz ist bei uns kein Nachgedanke. Alle Lernplattformen werden vollständig DSGVO-konform konzipiert und betrieben.',
        item3_title: 'Skalierbar & flexibel',
        item3_text: 'Wächst mit Ihrem Unternehmen mit. Von 10 bis 10.000 Mitarbeitern – unsere Lösungen passen sich an Ihre Anforderungen an.',
        item4_title: 'Messbare Lernerfolge',
        item4_text: 'Transparentes Reporting und detaillierte Auswertungen zeigen Ihnen jederzeit, was wirklich hängenbleibt – und wo nachzusteuern ist.',
        item5_title: 'Geräteunabhängig',
        item5_text: 'Desktop, Tablet, Smartphone – Lernen funktioniert überall und zu jeder Zeit, ohne zusätzliche Software-Installation.',
        item6_title: 'Persönlicher Ansprechpartner',
        item6_text: 'Ein fester Kontakt, der Ihr Unternehmen, Ihre Ziele und Ihre Mitarbeiter kennt – für schnelle Lösungen und echte Partnerschaft.'
      },
      simulation: {
        label: 'Technologie-Highlight',
        heading: 'Das CorpLean<br>Simulationsprogramm',
        text: 'Erleben Sie industrielle Abläufe in einer sicheren, interaktiven Umgebung. Unser webbasiertes Simulationsprogramm ermöglicht praxisnahes Training ohne reale Risiken – direkt im Browser, ohne Installation.',
        feat1: 'Realitätsnahe Szenarien aus dem produzierenden Gewerbe',
        feat2: 'Sofortiges Feedback und adaptives Lernen',
        feat3: 'Integration in bestehende Lernpfade',
        feat4: 'Vollständig konfigurierbar für Ihre Prozesse',
        cta: 'Simulation entdecken',
        stat1: 'Erfolgsrate', stat2: 'Durchschn. Versuche', stat3: 'Szenarien'
      },
      kontakt: {
        label: 'Sprechen Sie uns an', heading: 'Lernen Sie uns kennen',
        text: 'Interessiert? Wir freuen uns auf Ihre Anfrage. Schildern Sie uns Ihre Situation – gemeinsam finden wir die passende Lernlösung für Ihr Unternehmen.',
        detail_email: 'E-Mail', detail_phone: 'Telefon',
        detail_location: 'Standort', detail_location_val: 'Deutschland'
      },
      form: {
        name_label: 'Name', name_req: 'Name *', name_placeholder: 'Max Mustermann',
        email_label: 'E-Mail-Adresse', email_req: 'E-Mail-Adresse *', email_placeholder: 'name@unternehmen.de',
        company_label: 'Unternehmen', company_placeholder: 'Musterfirma GmbH',
        phone_label: 'Telefon', phone_placeholder: '+49 (0) 000 / 000 000',
        topic_label: 'Thema', topic_default: 'Bitte wählen …',
        topic_options: [
          'E-Learning-Konzept für mein Unternehmen',
          'Simulationsprogramm – Demo-Anfrage',
          'Allgemeine Beratung',
          'Partnerschaft / Kooperation',
          'Sonstiges'
        ],
        message_label: 'Ihre Nachricht', message_req: 'Ihre Nachricht *',
        message_placeholder: 'Beschreiben Sie kurz Ihr Anliegen oder Ihre Anforderungen …',
        submit: 'Nachricht senden',
        note: '* Pflichtfelder. Ihre Daten werden vertraulich behandelt und nicht an Dritte weitergegeben.',
        success_heading: 'Vielen Dank für Ihre Anfrage!',
        success_text: 'Wir haben Ihre Nachricht erhalten und melden uns in der Regel innerhalb von 1–2 Werktagen bei Ihnen.'
      },
      footer: {
        brand_text: 'Individuelle, webbasierte Lernkonzepte für Unternehmen im verarbeitenden und produzierenden Gewerbe. Professionell, praxisnah, nachhaltig.',
        col1_heading: 'Navigation', col2_heading: 'Angebote', col3_heading: 'Rechtliches',
        col2_simulation: 'Simulationsprogramm', col2_elearning: 'E-Learning-Module',
        col2_lernpfade: 'Lernpfade', col2_beratung: 'Beratung anfragen',
        col3_impressum: 'Impressum', col3_datenschutz: 'Datenschutz', col3_kontakt: 'Kontakt',
        copyright: 'Alle Rechte vorbehalten.'
      },
      simpage: {
        badge: 'Demnächst verfügbar',
        heading: 'Das CorpLean<br>Simulationsprogramm',
        text: 'Industrielles Training neu gedacht: Unsere webbasierte Simulationsumgebung bildet reale Produktionsprozesse nach – interaktiv, fehlertolerant und direkt im Browser. Kein Risiko, maximaler Lerneffekt.',
        cta_demo: 'Demo anfragen', cta_more: 'Mehr erfahren',
        sim_active: 'Simulation aktiv', sim_loading: 'Szenario wird geladen …',
        kpi1: 'Erfolgsrate', kpi2: 'Ø Versuche', kpi3: 'Szenarien', kpi4: 'Ø Dauer',
        features_label: 'Was das Programm kann',
        features_heading: 'Training auf einem neuen Level',
        features_intro: 'Das CorpLean Simulationsprogramm vereint modernste Webtechnologie mit tiefem Branchenwissen – für Training, das wirklich vorbereitet.',
        f1_num: '01', f1_title: 'Realitätsnahe Szenarien',
        f1_text: 'Jedes Szenario basiert auf echten Abläufen aus der Industrie. Fehlerquellen, Entscheidungspunkte und Konsequenzen werden realistisch simuliert.',
        f2_num: '02', f2_title: 'Adaptives Feedback',
        f2_text: 'Sofortiges, verständliches Feedback nach jeder Aktion. Das Programm erkennt Lernmuster und passt Schwierigkeitsgrad und Hinweise dynamisch an.',
        f3_num: '03', f3_title: 'Nahtlose Integration',
        f3_text: 'Die Simulation lässt sich direkt in bestehende CorpLean-Lernpfade einbinden. Fortschritt und Ergebnisse fließen automatisch in Ihre Lernstatistiken ein.',
        f4_num: '04', f4_title: 'Individuell konfigurierbar',
        f4_text: 'Szenarien werden auf Ihre spezifischen Maschinen, Prozesse und Sicherheitsstandards zugeschnitten – keine generischen Lösungen von der Stange.',
        cta_heading: 'Interesse geweckt?',
        cta_text: 'Das Simulationsprogramm befindet sich in der finalen Entwicklungsphase. Melden Sie sich jetzt und gehören Sie zu den Ersten, die Zugang erhalten.',
        cta_demo2: 'Demo anfragen', cta_back: 'Zurück zur Startseite'
      },
      kontaktpage: {
        label: 'Wir freuen uns von Ihnen zu hören', heading: 'Kontakt aufnehmen',
        subheading: 'Persönliche Beratung, Demo-Anfragen oder allgemeine Fragen – wir sind für Sie da.',
        info_label: 'Direkt erreichen', info_heading: 'Sprechen Sie uns an',
        info_text: 'Kein langer Prozess, kein Callcenter – Sie erreichen uns direkt und erhalten eine persönliche Antwort, in der Regel innerhalb von 1–2 Werktagen.',
        hours_label: 'Erreichbarkeit', hours_value: 'Mo–Fr: 08:00 – 17:00 Uhr',
        address_label: 'Adresse', address_value: 'Musterstraße 1, 12345 Musterstadt',
        form_heading: 'Nachricht schreiben', map_placeholder: 'Kartenansicht (Platzhalter)'
      },
      login: {
        heading: 'Willkommen zurück',
        subtext: 'Melden Sie sich in Ihrem CorpLean-Konto an.',
        email_label: 'E-Mail-Adresse',
        email_placeholder: 'name@unternehmen.de',
        password_label: 'Passwort',
        password_placeholder: '••••••••',
        remember: 'Angemeldet bleiben',
        forgot: 'Passwort vergessen?',
        submit: 'Anmelden',
        no_account: 'Noch kein Konto?',
        contact_link: 'Kontakt aufnehmen',
        placeholder_note: 'Diese Seite ist noch ein Platzhalter – die Login-Funktion wird in Kürze verfügbar sein.'
      }
    },

    en: {
      meta: {
        title: 'CorpLean – Professional Learning Solutions for Industry'
      },
      nav: {
        leistungen: 'Services', vorteile: 'Benefits',
        simulation: 'Simulation', kontakt: 'Contact',
        cta: 'Request consultation',
        login: 'Log in',
        back_to_site: 'Back to website',
        aria_logo: 'CorpLean home page', aria_menu: 'Open menu'
      },
      hero: {
        label: 'Web-based Learning Solutions · B2B · Industry',
        heading: 'Individual learning that truly advances your workforce.',
        text: 'CorpLean develops tailored, web-based learning concepts for companies in the manufacturing and production sector – practical, efficient, and sustainable.',
        cta_primary: 'Request consultation', cta_secondary: 'Discover services',
        mockup_progress: 'Your progress: Module 3 / 5',
        mockup_badge1: 'Module completed', mockup_badge2: '12 min. remaining',
        mockup_sim_badge: 'Live Simulation'
      },
      stats: {
        aria: 'Key figures',
        partners: 'Corporate partners', recommend: 'Recommendation rate',
        employees: 'Trained employees',
        experience: 'Industry experience', experience_suffix: ' yrs'
      },
      leistungen: {
        label: 'What we do for you', heading: 'Our Services',
        intro: 'From the first analysis to ongoing operations – we guide you every step of the way toward a modern learning culture in your company.',
        card1_title: 'Tailored Learning Paths',
        card1_text: 'We develop learning content precisely aligned with your processes, products, and employees. No off-the-shelf solutions – genuine individuality that delivers real results.',
        card2_title: 'Web-based E-Learning Modules',
        card2_text: 'Accessible anytime, from any device. Your employees learn flexibly at their own pace – whether at their desk, on the production floor, or on the go.',
        card3_title: 'Interactive Simulations',
        card3_text: 'Making complex processes easy to understand: with realistic simulations, your employees practice real-world situations before encountering them – safely and without risk.',
        card4_title: 'Personal Support',
        card4_text: 'From initial analysis through concept development to continuous improvement: we are your reliable partner who truly knows your company.'
      },
      vorteile: {
        label: 'Compelling reasons', heading: 'Why CorpLean?',
        intro: 'We have rethought digital learning for industry from the ground up – with everything that professional companies truly need.',
        item1_title: '100% Tailored',
        item1_text: 'No one-size-fits-all product – every solution is developed exclusively for your company, your processes, and your workforce.',
        item2_title: 'GDPR Compliant',
        item2_text: 'Data protection is not an afterthought for us. All learning platforms are designed and operated in full compliance with GDPR.',
        item3_title: 'Scalable & Flexible',
        item3_text: 'Grows with your company. From 10 to 10,000 employees – our solutions adapt to your requirements.',
        item4_title: 'Measurable Outcomes',
        item4_text: 'Transparent reporting and detailed analytics show you at any time what knowledge is retained – and where to adjust.',
        item5_title: 'Device Independent',
        item5_text: 'Desktop, tablet, smartphone – learning works everywhere, at any time, without additional software installation.',
        item6_title: 'Dedicated Point of Contact',
        item6_text: 'A fixed contact who knows your company, your goals, and your employees – for quick solutions and true partnership.'
      },
      simulation: {
        label: 'Technology Highlight',
        heading: 'The CorpLean<br>Simulation Program',
        text: 'Experience industrial processes in a safe, interactive environment. Our web-based simulation program enables practical training without real-world risks – directly in the browser, without any installation.',
        feat1: 'Realistic scenarios from the manufacturing sector',
        feat2: 'Instant feedback and adaptive learning',
        feat3: 'Integration into existing learning paths',
        feat4: 'Fully configurable for your processes',
        cta: 'Discover the simulation',
        stat1: 'Success rate', stat2: 'Avg. attempts', stat3: 'Scenarios'
      },
      kontakt: {
        label: 'Get in touch', heading: 'Get to know us',
        text: 'Interested? We look forward to hearing from you. Tell us about your situation – together we\'ll find the right learning solution for your company.',
        detail_email: 'E-Mail', detail_phone: 'Phone',
        detail_location: 'Location', detail_location_val: 'Germany'
      },
      form: {
        name_label: 'Name', name_req: 'Name *', name_placeholder: 'John Smith',
        email_label: 'Email address', email_req: 'Email address *', email_placeholder: 'name@company.com',
        company_label: 'Company', company_placeholder: 'Example Corp Ltd.',
        phone_label: 'Phone', phone_placeholder: '+1 (000) 000-0000',
        topic_label: 'Topic', topic_default: 'Please select …',
        topic_options: [
          'E-learning concept for my company',
          'Simulation program – demo request',
          'General consultation',
          'Partnership / Cooperation',
          'Other'
        ],
        message_label: 'Your message', message_req: 'Your message *',
        message_placeholder: 'Briefly describe your request or requirements …',
        submit: 'Send message',
        note: '* Required fields. Your data is treated confidentially and will not be shared with third parties.',
        success_heading: 'Thank you for your enquiry!',
        success_text: 'We have received your message and will typically get back to you within 1–2 business days.'
      },
      footer: {
        brand_text: 'Individual, web-based learning concepts for companies in the manufacturing and production sector. Professional, practical, sustainable.',
        col1_heading: 'Navigation', col2_heading: 'Offerings', col3_heading: 'Legal',
        col2_simulation: 'Simulation Program', col2_elearning: 'E-Learning Modules',
        col2_lernpfade: 'Learning Paths', col2_beratung: 'Request consultation',
        col3_impressum: 'Legal Notice', col3_datenschutz: 'Privacy Policy', col3_kontakt: 'Contact',
        copyright: 'All rights reserved.'
      },
      simpage: {
        badge: 'Coming soon',
        heading: 'The CorpLean<br>Simulation Program',
        text: 'Industrial training reimagined: our web-based simulation environment replicates real production processes – interactive, fault-tolerant, and directly in the browser. No risk, maximum learning impact.',
        cta_demo: 'Request a demo', cta_more: 'Learn more',
        sim_active: 'Simulation active', sim_loading: 'Loading scenario …',
        kpi1: 'Success rate', kpi2: 'Avg. attempts', kpi3: 'Scenarios', kpi4: 'Avg. duration',
        features_label: 'What the program offers',
        features_heading: 'Training on a new level',
        features_intro: 'The CorpLean Simulation Program combines cutting-edge web technology with deep industry knowledge – for training that truly prepares.',
        f1_num: '01', f1_title: 'Realistic Scenarios',
        f1_text: 'Every scenario is based on real-world industrial workflows. Error sources, decision points, and consequences are simulated realistically.',
        f2_num: '02', f2_title: 'Adaptive Feedback',
        f2_text: 'Instant, clear feedback after every action. The program recognises learning patterns and dynamically adjusts difficulty and hints.',
        f3_num: '03', f3_title: 'Seamless Integration',
        f3_text: 'The simulation integrates directly into existing CorpLean learning paths. Progress and results flow automatically into your learning analytics.',
        f4_num: '04', f4_title: 'Individually Configurable',
        f4_text: 'Scenarios are tailored to your specific machines, processes, and safety standards – no generic off-the-shelf solutions.',
        cta_heading: 'Interested?',
        cta_text: 'The simulation program is in its final development phase. Get in touch now and be among the first to gain access.',
        cta_demo2: 'Request a demo', cta_back: 'Back to home page'
      },
      kontaktpage: {
        label: 'We look forward to hearing from you', heading: 'Get in touch',
        subheading: 'Personal consultation, demo requests, or general questions – we are here for you.',
        info_label: 'Reach us directly', info_heading: 'Get in touch',
        info_text: 'No long process, no call centre – reach us directly and receive a personal response, typically within 1–2 business days.',
        hours_label: 'Office hours', hours_value: 'Mon–Fri: 08:00 – 17:00',
        address_label: 'Address', address_value: 'Musterstraße 1, 12345 Musterstadt',
        form_heading: 'Send a message', map_placeholder: 'Map view (placeholder)'
      },
      login: {
        heading: 'Welcome back',
        subtext: 'Sign in to your CorpLean account.',
        email_label: 'Email address',
        email_placeholder: 'name@company.com',
        password_label: 'Password',
        password_placeholder: '••••••••',
        remember: 'Stay signed in',
        forgot: 'Forgot password?',
        submit: 'Sign in',
        no_account: 'No account yet?',
        contact_link: 'Get in touch',
        placeholder_note: 'This page is a placeholder – the login feature will be available soon.'
      }
    }
  };

  /* ── Hilfsfunktionen ───────────────────────────────────── */

  /** Löst einen Punkt-Pfad in einem Objekt auf, z. B. "nav.cta" */
  function resolve(obj, path) {
    return path.split('.').reduce((acc, key) => acc?.[key], obj);
  }

  /** Liest aktuelle Sprache aus localStorage (Standard: 'de') */
  function getSavedLang() {
    try { return localStorage.getItem('corplean-lang') || 'de'; }
    catch (_) { return 'de'; }
  }

  /* ── Übersetzungen auf die Seite anwenden ──────────────── */
  function applyTranslations(lang) {
    const t = TRANSLATIONS[lang];
    if (!t) return;

    /* Sanfter Übergangseffekt */
    document.body.classList.add('lang-switching');
    requestAnimationFrame(() => {
      _applyAll(t, lang);
      document.body.classList.remove('lang-switching');
    });
  }

  function _applyAll(t, lang) {
    /* textContent */
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const val = resolve(t, el.dataset.i18n);
      if (val !== undefined) el.textContent = val;
    });

    /* innerHTML (für <br> u. Ä. in Überschriften) */
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const val = resolve(t, el.dataset.i18nHtml);
      if (val !== undefined) el.innerHTML = val;
    });

    /* placeholder-Attribut */
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const val = resolve(t, el.dataset.i18nPlaceholder);
      if (val !== undefined) el.placeholder = val;
    });

    /* aria-label-Attribut */
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const val = resolve(t, el.dataset.i18nAria);
      if (val !== undefined) el.setAttribute('aria-label', val);
    });

    /* data-suffix für Statistik-Zähler (auch live aktualisieren) */
    document.querySelectorAll('[data-i18n-suffix]').forEach(el => {
      const val = resolve(t, el.dataset.i18nSuffix);
      if (val === undefined) return;
      el.dataset.suffix = val;
      /* Falls Zähler schon animiert wurde, Wert sofort aktualisieren */
      if (el.classList.contains('counter-done') && el.dataset.target) {
        const target = parseFloat(el.dataset.target);
        el.textContent = (Number.isInteger(target) ? target : target.toFixed(1)) + val;
      }
    });

    /* Select-Optionen dynamisch austauschen */
    document.querySelectorAll('select[data-i18n-options]').forEach(el => {
      const options = resolve(t, el.dataset.i18nOptions);
      if (!Array.isArray(options)) return;
      const defaultText = el.dataset.i18nDefault
        ? resolve(t, el.dataset.i18nDefault) : '';
      el.innerHTML = '';
      if (defaultText) {
        const opt = document.createElement('option');
        opt.value = ''; opt.textContent = defaultText;
        el.appendChild(opt);
      }
      options.forEach(text => {
        const opt = document.createElement('option');
        opt.textContent = text; el.appendChild(opt);
      });
    });

    /* Seitentitel */
    if (t.meta?.title) document.title = t.meta.title;

    /* <html lang=""> */
    document.documentElement.lang = lang;

    /* Sprachumschalter-Buttons: aktiven Zustand setzen */
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
      btn.setAttribute('aria-pressed', btn.dataset.lang === lang);
    });
  }

  /* ── Sprache speichern und wechseln ────────────────────── */
  function setLang(lang) {
    if (!TRANSLATIONS[lang]) return;
    try { localStorage.setItem('corplean-lang', lang); } catch (_) {}
    applyTranslations(lang);
  }

  /* ── Initialisierung bei DOM-Bereitschaft ──────────────── */
  function init() {
    const lang = getSavedLang();
    applyTranslations(lang);

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => setLang(btn.dataset.lang));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* Öffentliche API */
  window.CorpLeanI18n = { setLang, getSavedLang };

})();
