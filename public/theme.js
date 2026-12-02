// Theme before paint
(function () {
  try {
    var t = localStorage.getItem('glider-theme');
    if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    document.querySelector('meta[name="theme-color"]').setAttribute('content', t === 'light' ? '#f7f7f8' : '#1f1f1f');
  } catch (e) {}
})();
