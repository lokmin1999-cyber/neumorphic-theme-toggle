(function () {
  var root = document.documentElement;
  var btn = document.getElementById('themeToggle');

  function apply(theme, save) {
    root.dataset.theme = theme;
    btn.setAttribute('aria-checked', String(theme === 'dark'));
    if (save) { try { localStorage.setItem('theme', theme); } catch (e) {} }
  }

  apply(root.dataset.theme, false);

  btn.addEventListener('click', function () {
    apply(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });

  /* Follow system changes until the user picks a theme manually */
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (err) {}
    if (!saved) apply(e.matches ? 'dark' : 'light', false);
  });
})();
