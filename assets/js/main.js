/* ==========================================================================
   download.amsol.ca — AMS 6 Round-Swatch Themes, 6 Languages & Shared Prefs
   © 2026 Advanced Management Solutions — https://amsol.ca
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEMES = ['ocean', 'midnight', 'sunset', 'graphite', 'evergreen', 'orchid'];
  var LANGS = ['en', 'fr', 'es', 'de', 'it', 'ar'];
  var AMS_SITES = ['amsol.ca', 'www.amsol.ca', 'download.amsol.ca', 'kpi.amsol.ca', 'teamsynco.alaahady.com', 'magic-sudoku.alaahady.com'];
  var SHARED_COOKIE = 'ams-prefs';
  var LOCAL_KEY = 'ams-prefs-local';
  var YEAR_SEC = 60 * 60 * 24 * 365;

  var I18N = {
    en: {
      dir: 'ltr', themeLabel: 'THEME', navDownloads: 'Downloads', navPrivacy: 'Privacy',
      navTerms: 'Terms', navCookies: 'Cookies', navAccessibility: 'Accessibility', navDisclaimer: 'Disclaimer', navLicense: 'Apache 2.0 License',
      heroTitle: 'Official Software Downloads',
      heroSub: 'Professional Windows & Mobile software suites engineered by Advanced Management Solutions (AMSOL) — 100% local execution, fast, and zero telemetry.',
      licensePrefix: 'Open-source software licensed under',
      downloadSetup: 'Download Setup (Installer)', downloadPortable: 'Download Portable',
      recommended: 'Recommended', portableZip: 'Portable ZIP', notesAndFeatures: 'Installation notes & Features',
      securityTitle: 'Security & Cryptographic SHA-256 Verification',
      smartscreenNote: 'Because direct-download Windows builds are currently unsigned open-source packages, Windows SmartScreen may show an "unrecognised publisher" notification — verify the SHA-256 checksum below, then choose More info → Run anyway.',
      verifyIntro: 'You can independently verify that any downloaded package matches our official build by checking its SHA-256 cryptographic fingerprint:'
    },
    fr: {
      dir: 'ltr', themeLabel: 'THÈME', navDownloads: 'Téléchargements', navPrivacy: 'Confidentialité',
      navTerms: 'Conditions', navCookies: 'Témoins', navAccessibility: 'Accessibilité', navDisclaimer: 'Avis juridique', navLicense: 'Licence Apache 2.0',
      heroTitle: 'Téléchargements Officiels de Logiciels',
      heroSub: 'Suites logicielles professionnelles Windows et mobiles conçues par Advanced Management Solutions (AMSOL) — exécution 100 % locale, rapide et sans télémétrie.',
      licensePrefix: 'Logiciels open source sous licence',
      downloadSetup: 'Télécharger l’Installateur (Setup)', downloadPortable: 'Télécharger la Version Portable',
      recommended: 'Recommandé', portableZip: 'ZIP Portable', notesAndFeatures: 'Notes d’installation et fonctionnalités',
      securityTitle: 'Sécurité et Vérification Cryptographique SHA-256',
      smartscreenNote: 'Ces exécutables open source en téléchargement direct n’étant pas encore signés numériquement, Windows SmartScreen peut afficher un avertissement — vérifiez l’empreinte SHA-256 ci-dessous, puis cliquez sur Informations complémentaires → Exécuter quand même.',
      verifyIntro: 'Vous pouvez vérifier l’intégrité de chaque archive téléchargée à l’aide de son empreinte SHA-256 officielle :'
    },
    es: {
      dir: 'ltr', themeLabel: 'TEMA', navDownloads: 'Descargas', navPrivacy: 'Privacidad',
      navTerms: 'Términos', navCookies: 'Cookies', navAccessibility: 'Accesibilidad', navDisclaimer: 'Descargo', navLicense: 'Licencia Apache 2.0',
      heroTitle: 'Descargas Oficiales de Software',
      heroSub: 'Suites de software profesionales para Windows y dispositivos móviles desarrolladas por Advanced Management Solutions (AMSOL) — ejecución 100 % local y cero telemetría.',
      licensePrefix: 'Software de código abierto bajo licencia',
      downloadSetup: 'Descargar Instalador (Setup)', downloadPortable: 'Descargar Versión Portátil',
      recommended: 'Recomendado', portableZip: 'ZIP Portátil', notesAndFeatures: 'Notas de instalación y características',
      securityTitle: 'Seguridad y Verificación Criptográfica SHA-256',
      smartscreenNote: 'Dado que los ejecutables de descarga directa aún no están firmados digitalmente, Windows SmartScreen puede mostrar un aviso — verifique la huella SHA-256 abajo y seleccione Más información → Ejecutar de todas formas.',
      verifyIntro: 'Puede verificar de forma independiente que cualquier paquete descargado coincide con nuestra compilación oficial mediante su huella SHA-256:'
    },
    de: {
      dir: 'ltr', themeLabel: 'DESIGN', navDownloads: 'Downloads', navPrivacy: 'Datenschutz',
      navTerms: 'Bedingungen', navCookies: 'Cookies', navAccessibility: 'Barrierefreiheit', navDisclaimer: 'Haftungsausschluss', navLicense: 'Apache-2.0-Lizenz',
      heroTitle: 'Offizielle Software-Downloads',
      heroSub: 'Professionelle Windows- und Mobile-Softwarepakete von Advanced Management Solutions (AMSOL) — 100 % lokale Ausführung, schnell und ohne Telemetrie.',
      licensePrefix: 'Open-Source-Software lizenziert unter',
      downloadSetup: 'Setup-Installer herunterladen', downloadPortable: 'Portable Version herunterladen',
      recommended: 'Empfohlen', portableZip: 'Portables ZIP', notesAndFeatures: 'Installationshinweise & Funktionen',
      securityTitle: 'Sicherheit & Kryptografische SHA-256-Prüfung',
      smartscreenNote: 'Da Direktdownload-Pakete derzeit unsignierte Open-Source-Builds sind, zeigt Windows SmartScreen möglicherweise einen Hinweis — prüfen Sie die SHA-256-Prüfsumme unten und wählen Sie Weitere Informationen → Trotzdem ausführen.',
      verifyIntro: 'Sie können jedes heruntergeladene Paket anhand seines offiziellen SHA-256-Fingerabdrucks überprüfen:'
    },
    it: {
      dir: 'ltr', themeLabel: 'TEMA', navDownloads: 'Download', navPrivacy: 'Privacy',
      navTerms: 'Termini', navCookies: 'Cookie', navAccessibility: 'Accessibilità', navDisclaimer: 'Disclaimer', navLicense: 'Licenza Apache 2.0',
      heroTitle: 'Download Ufficiali del Software',
      heroSub: 'Suite software professionali per Windows e dispositivi mobili sviluppate da Advanced Management Solutions (AMSOL) — esecuzione 100% locale e zero telemetria.',
      licensePrefix: 'Software open source con licenza',
      downloadSetup: 'Scarica Installatore (Setup)', downloadPortable: 'Scarica Versione Portatile',
      recommended: 'Consigliato', portableZip: 'ZIP Portatile', notesAndFeatures: 'Note di installazione e funzionalità',
      securityTitle: 'Sicurezza e Verifica Crittografica SHA-256',
      smartscreenNote: 'Poiché i pacchetti a download diretto sono attualmente build open source non firmate, Windows SmartScreen potrebbe mostrare un avviso — verifica l’impronta SHA-256 qui sotto e scegli Ulteriori informazioni → Esegui comunque.',
      verifyIntro: 'Puoi verificare in modo indipendente che ogni pacchetto scaricato corrisponda alla nostra build ufficiale tramite la sua impronta SHA-256:'
    },
    ar: {
      dir: 'rtl', themeLabel: 'المظهر', navDownloads: 'التحميلات', navPrivacy: 'الخصوصية',
      navTerms: 'الشروط', navCookies: 'ملفات الارتباط', navAccessibility: 'إمكانية الوصول', navDisclaimer: 'إخلاء المسؤولية', navLicense: 'رخصة Apache 2.0',
      heroTitle: 'بوابة التحميل الرسمية للبرامج',
      heroSub: 'حزم برمجيات احترافية لأنظمة ويندوز والهواتف الذكية من شركة الحلول الإدارية المتقدمة (AMSOL) — تشغيل محلي 100%، سرعة فائقة، وخصوصية تامة بدون تتبع.',
      licensePrefix: 'برمجيات مفتوحة المصدر مرخصة بموجب',
      downloadSetup: 'تحميل برنامج التثبيت (Setup)', downloadPortable: 'تحميل النسخة المحمولة (Portable)',
      recommended: 'موصى به', portableZip: 'نسخة محمولة ZIP', notesAndFeatures: 'ملاحظات التثبيت والمميزات',
      securityTitle: 'الأمان والتحقق الرقمي عبر بصمة SHA-256',
      smartscreenNote: 'نظراً لأن الحزم المباشرة مفتوحة المصدر غير موقعة رقمياً حالياً، قد يعرض Windows SmartScreen تنبيهاً — تحقق من بصمة SHA-256 أدناه ثم اختر مزيد من المعلومات (More info) ثم التشغيل على أي حال (Run anyway).',
      verifyIntro: 'يمكنك التحقق من سلامة وموثوقية أي حزمة تم تنزيلها عبر مطابقة بصمة التشفير SHA-256 الرسمية:'
    }
  };

  function isTheme(v) { return THEMES.indexOf(String(v)) > -1; }
  function isLang(v) { return LANGS.indexOf(String(v)) > -1; }
  function parentDomain() {
    var h = location.hostname.toLowerCase();
    return (h === 'amsol.ca' || h.slice(-9) === '.amsol.ca') ? '.amsol.ca' : '';
  }
  function parseCookie(raw) {
    if (!raw) return null;
    var parts = raw.split('.');
    var at = Number(parts[2]);
    if (!isFinite(at) || at <= 0) return null;
    return { theme: isTheme(parts[0]) ? parts[0] : undefined, lang: isLang(parts[1]) ? parts[1] : undefined, at: at };
  }
  function readSharedCookie() {
    var m = document.cookie.match(/(?:^|; )ams-prefs=([^;]*)/);
    return m ? parseCookie(decodeURIComponent(m[1])) : null;
  }
  function writeSharedCookie(p) {
    var d = parentDomain();
    var sec = location.protocol === 'https:' ? '; secure' : '';
    var val = (p.theme || '') + '.' + (p.lang || '') + '.' + p.at;
    document.cookie = SHARED_COOKIE + '=' + encodeURIComponent(val) + '; path=/; max-age=' + YEAR_SEC + '; samesite=lax' + (d ? '; domain=' + d : '') + sec;
  }
  function readLocal() {
    try {
      var p = JSON.parse(localStorage.getItem(LOCAL_KEY) || 'null');
      return p && isFinite(p.at) ? { theme: isTheme(p.theme) ? p.theme : undefined, lang: isLang(p.lang) ? p.lang : undefined, at: p.at } : null;
    } catch (e) { return null; }
  }
  function takeHandoff() {
    try {
      var url = new URL(location.href);
      if (!url.searchParams.has('ams_at')) return null;
      var at = Number(url.searchParams.get('ams_at'));
      var p = {
        theme: isTheme(url.searchParams.get('ams_t')) ? url.searchParams.get('ams_t') : undefined,
        lang: isLang(url.searchParams.get('ams_l')) ? url.searchParams.get('ams_l') : undefined,
        at: Math.min(at, Date.now())
      };
      url.searchParams.delete('ams_t');
      url.searchParams.delete('ams_l');
      url.searchParams.delete('ams_at');
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
      return isFinite(at) && at > 0 ? p : null;
    } catch (e) { return null; }
  }
  function newest() {
    var list = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) list.push(arguments[i]);
    list.sort(function (a, b) { return b.at - a.at; });
    if (!list.length) return null;
    var theme, lang;
    for (var j = 0; j < list.length; j++) {
      if (!theme && list[j].theme) theme = list[j].theme;
      if (!lang && list[j].lang) lang = list[j].lang;
    }
    return { theme: theme, lang: lang, at: list[0].at };
  }
  function savePrefs(change) {
    var cur = newest(readLocal(), readSharedCookie());
    var next = { theme: change.theme || (cur && cur.theme) || 'ocean', lang: change.lang || (cur && cur.lang) || 'en', at: Date.now() };
    try { localStorage.setItem(LOCAL_KEY, JSON.stringify(next)); } catch (e) {}
    writeSharedCookie(next);
    return next;
  }

  var swatches = document.querySelectorAll('[data-set-theme]');
  var langSelects = document.querySelectorAll('.ams-lang-select');

  function applyTheme(theme, persist) {
    if (!isTheme(theme)) theme = 'ocean';
    root.setAttribute('data-theme', theme);
    Array.prototype.forEach.call(swatches, function (btn) {
      var active = btn.getAttribute('data-set-theme') === theme;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
      btn.setAttribute('tabindex', active ? '0' : '-1');
    });
    if (persist) savePrefs({ theme: theme });
  }

  function applyLanguage(lang, persist) {
    if (!isLang(lang)) lang = 'en';
    var dict = I18N[lang] || I18N.en;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', dict.dir);
    Array.prototype.forEach.call(langSelects, function (sel) {
      if (sel.value !== lang) sel.value = lang;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    if (persist) savePrefs({ lang: lang });
  }

  // Sync on load: handoff > shared cookie > local
  var best = newest(takeHandoff(), readSharedCookie(), readLocal());
  if (best) {
    try { localStorage.setItem(LOCAL_KEY, JSON.stringify(best)); } catch (e) {}
    writeSharedCookie(best);
  }
  applyTheme((best && best.theme) || 'ocean', false);
  applyLanguage((best && best.lang) || 'en', false);

  // Wire swatches + keyboard arrows (RTL-aware)
  Array.prototype.forEach.call(document.querySelectorAll('.theme-swatches-row'), function (group) {
    var btns = Array.prototype.slice.call(group.querySelectorAll('[data-set-theme]'));
    btns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        applyTheme(btn.getAttribute('data-set-theme'), true);
      });
      btn.addEventListener('keydown', function (e) {
        var rtl = root.dir === 'rtl';
        var step = e.key === 'ArrowRight' ? (rtl ? -1 : 1) : (e.key === 'ArrowLeft' ? (rtl ? 1 : -1) : 0);
        if (!step) return;
        e.preventDefault();
        var nextIdx = (idx + step + btns.length) % btns.length;
        applyTheme(btns[nextIdx].getAttribute('data-set-theme'), true);
        btns[nextIdx].focus();
      });
    });
  });

  Array.prototype.forEach.call(langSelects, function (sel) {
    sel.addEventListener('change', function (e) {
      applyLanguage(e.target.value, true);
    });
  });

  // Hand-off decoration on links to other AMS sites
  function decorateLink(e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    try {
      var url = new URL(a.href, location.href);
      if (url.host === location.host || AMS_SITES.indexOf(url.host.toLowerCase()) === -1) return;
      var p = newest(readLocal(), readSharedCookie());
      if (!p) return;
      if (p.theme) url.searchParams.set('ams_t', p.theme);
      if (p.lang) url.searchParams.set('ams_l', p.lang);
      url.searchParams.set('ams_at', String(p.at));
      a.href = url.toString();
    } catch (err) {}
  }
  document.addEventListener('click', decorateLink, true);
  document.addEventListener('auxclick', decorateLink, true);
})();
