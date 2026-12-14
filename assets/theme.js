// Açık/koyu tema düğmesi. Tercih localStorage'da tutulur; yoksa sistem ayarı geçerli.
document.querySelectorAll('.theme').forEach(function (button) {
  button.addEventListener('click', function () {
    var root = document.documentElement;
    var current = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = current === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
});
