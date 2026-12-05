// Shared site header + language switcher.
// Include as <script src="assets/nav.js"></script> right after <body>: the nav is
// inserted synchronously in place of the script tag, so there is no flash.
// Pages define their strings as a global `T = { ko: {...}, ja: {...}, en: {...} }`
// and call initLang() at the end of their own script.
(function () {
  const GH_ICON = '<svg class="gh-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';

  const LINKS = [
    { href: 'web-browser.html', label: 'Web Browser' },
    { href: 'changelog.html', label: 'Changelog' },
    { href: 'search.html', label: 'FastFind' },
    { href: 'https://github.com/vjdeck/app', label: GH_ICON + 'GitHub', cls: 'nav-gh', external: true },
    { href: 'https://github.com/vjdeck/app/issues', label: 'Bug Report', external: true },
    { href: 'https://github.com/vjdeck/app/releases/latest/download/VJDeck.dmg', label: 'Download', cls: 'nav-dl' },
  ];
  const LANGS = ['ko', 'ja', 'en'];

  // GitHub Pages also serves pages without the .html extension.
  const page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
  const isHome = page === 'index';

  const links = LINKS.map(l => {
    const cls = [l.cls, l.href.replace(/\.html$/, '') === page ? 'current' : ''].filter(Boolean).join(' ');
    return '<a href="' + l.href + '"' +
      (cls ? ' class="' + cls + '"' : '') +
      (l.external ? ' target="_blank" rel="noopener"' : '') +
      '>' + l.label + '</a>';
  }).join('');

  const langs = LANGS.map(l =>
    '<button type="button" onclick="setLang(\'' + l + '\')" id="btn-' + l + '">' + l.toUpperCase() + '</button>'
  ).join('');

  document.currentScript.insertAdjacentHTML('beforebegin',
    '<nav><div class="nav-inner">' +
      '<a href="' + (isHome ? '#' : 'index.html') + '" class="nav-logo"><img src="images/icon.png" alt="">VJDeck</a>' +
      '<div class="nav-right">' +
        '<div class="nav-links">' + links + '</div>' +
        '<div class="lang-sw">' + langs + '</div>' +
      '</div>' +
    '</div></nav>');

  window.setLang = function (lang) {
    const dict = (typeof T !== 'undefined' && T[lang]) || {};
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = dict[el.getAttribute('data-i18n')];
      if (v) el.innerHTML = v;
    });
    document.querySelectorAll('.lang-sw button').forEach(b => b.classList.toggle('active', b.id === 'btn-' + lang));
    document.documentElement.lang = lang;
    try { localStorage.setItem('vjdeck-lang', lang); } catch (e) {}
  };

  window.initLang = function () {
    let saved = null;
    try { saved = localStorage.getItem('vjdeck-lang'); } catch (e) {}
    const browserLang = (navigator.language || '').slice(0, 2);
    setLang(LANGS.includes(saved) ? saved : (['ja', 'en'].includes(browserLang) ? browserLang : 'ko'));
  };
})();
