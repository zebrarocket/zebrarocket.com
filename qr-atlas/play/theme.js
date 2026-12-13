// Applies the saved theme before the first paint so the page never flashes the wrong colours.
(function () {
  var root = document.documentElement;
  try {
    var s = JSON.parse(localStorage.getItem('qratlas.v1.settings') || '{}');
    // Same rules as src/common-theme/themes.ts: old 'light'/'dark' become the classic themes.
    var ids = ['classic-light', 'paper-white', 'mint-fresh', 'sky-blue', 'classic-dark', 'midnight-navy', 'plum-charcoal', 'forest-night'];
    var theme = s.theme === 'light' ? 'classic-light' : s.theme === 'dark' ? 'classic-dark' : s.theme;
    if (theme === 'system') theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'classic-dark' : 'classic-light';
    if (ids.indexOf(theme) < 0) theme = 'classic-light';
    root.dataset.palette = theme;
    root.dataset.theme = ids.indexOf(theme) >= 4 ? 'dark' : 'light';
    root.dataset.motion = s.reduceMotion ? 'reduced' : 'full';
    root.dataset.text = s.bigText ? 'big' : 'normal';
    root.dataset.contrast = s.highContrast ? 'high' : 'normal';
  } catch (e) {
    root.dataset.palette = 'classic-light';
    root.dataset.theme = 'light';
  }
})();
