// On every page: the menu on small screens, and the Settings page. Choices stay in this browser.
(() => {
  const $ = (s) => document.querySelector(s);
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { value ? localStorage.setItem(key, value) : localStorage.removeItem(key); } catch { /* storage blocked: the choice lasts for this page */ } },
  };

  // ---------- the app just looked at: the home page's orange button leads back to it ----------
  // Forgotten when the browser tab closes.
  const app = document.body.dataset.app;
  if (app) try { sessionStorage.setItem('zebra-rocket-last-app', app); } catch { /* storage blocked: the button stays as it is */ }

  // ---------- menu ----------
  const button = $('.menu-button'), nav = $('#menu');
  const menu = (open) => { button.setAttribute('aria-expanded', open); nav.classList.toggle('open', open); };
  button.addEventListener('click', () => menu(button.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) menu(false); });
  addEventListener('pointerdown', (e) => { if (!e.target.closest('.menu')) menu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); button.focus(); } });
  nav.addEventListener('focusout', (e) => { if (e.relatedTarget && !e.relatedTarget.closest('.menu')) menu(false); });

  // ---------- light or dark ----------
  const THEME = 'zebra-rocket-theme', OPENING = 'zebra-rocket-opening', FAVOURITES = 'zebra-rocket-favourites';
  const look = () => {
    const t = store.get(THEME);
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
    else delete document.documentElement.dataset.theme;
  };
  addEventListener('storage', look); // changed in another tab

  // ---------- settings page ----------
  if (!$('.settings')) return;
  const saved = store.get(THEME) || '';
  for (const r of document.querySelectorAll('[name=theme]')) {
    r.checked = r.value === saved;
    r.addEventListener('change', () => {
      store.set(THEME, r.value);
      if (r.value) document.documentElement.dataset.theme = r.value;
      else delete document.documentElement.dataset.theme;
    });
  }
  const opening = $('#opening');
  opening.checked = store.get(OPENING) !== 'off';
  opening.addEventListener('change', () => store.set(OPENING, opening.checked ? '' : 'off'));

  // Clearing can be undone until the page is left.
  const clear = $('#fav-clear');
  let undo = null;
  const count = () => {
    let n = 0;
    try { n = JSON.parse(store.get(FAVOURITES)).length || 0; } catch { /* none yet */ }
    $('#fav-count').textContent = undo ? 'Your favourites are cleared.' : n ? `You have ${n} ${n === 1 ? 'favourite' : 'favourites'}.` : 'You have no favourites yet. Tap the star on an app to add one.';
    clear.textContent = undo ? 'Put them back' : 'Clear my favourites';
    clear.disabled = !undo && !n;
  };
  clear.addEventListener('click', () => {
    if (undo) { store.set(FAVOURITES, undo); undo = null; } else { undo = store.get(FAVOURITES); store.set(FAVOURITES, ''); }
    count();
  });
  count();
})();
