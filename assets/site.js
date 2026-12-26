// Language switch. English is the default. Loaded in <head> so the right language shows from the first paint.
// Order: ?lang=de in the address, then the visitor's earlier choice, then English.
(() => {
  const root = document.documentElement;
  const known = (l) => (l === 'de' || l === 'en' ? l : null);
  const read = () => { try { return localStorage.getItem('lang'); } catch { return null; } };
  root.lang = known(new URLSearchParams(location.search).get('lang')) || known(read()) || 'en';

  document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('[data-set-lang]');
    const title = document.querySelector('title');
    const titles = { en: title.textContent, de: title.dataset.de };
    const show = () => {
      document.title = titles[root.lang];
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setLang === root.lang)));
    };
    buttons.forEach((b) => b.addEventListener('click', () => {
      root.lang = b.dataset.setLang;
      try { localStorage.setItem('lang', root.lang); } catch { /* works without storage, just not remembered */ }
      const url = new URL(location.href);
      if (url.searchParams.has('lang')) { url.searchParams.delete('lang'); history.replaceState(null, '', url); }
      show();
    }));
    show();
    // The browser may have looked for the #section before the language was final
    if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  });
})();
