// Applies the saved theme before the first paint so the page never flashes the wrong colours.
// A separate file, not inline, because the page's security policy allows only its own scripts.
// Same rules as src/common-theme/themes.ts: old 'light'/'dark' become the classic themes.
(function () {
  var root = document.documentElement;
  try {
    var look = JSON.parse(localStorage.getItem('timevault.v1.look') || '{}');
    var ids = ['classic-light', 'paper-white', 'mint-fresh', 'sky-blue', 'classic-dark', 'midnight-navy', 'plum-charcoal', 'forest-night'];
    var theme = look.theme === 'light' ? 'classic-light' : look.theme === 'dark' ? 'classic-dark' : look.theme;
    if (theme === 'system') theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'classic-dark' : 'classic-light';
    if (ids.indexOf(theme) < 0) theme = 'classic-light';
    root.dataset.palette = theme;
    root.dataset.theme = ids.indexOf(theme) >= 4 ? 'dark' : 'light';
  } catch (e) {
    root.dataset.palette = 'classic-light';
    root.dataset.theme = 'light';
  }
})();
