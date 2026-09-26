/* Tap-to-open nav dropdowns (touch devices have no hover). */
(function () {
  var items = document.querySelectorAll('.nav-item');
  if (!items.length) return;

  function closeAll(except) {
    items.forEach(function (item) {
      if (item !== except) item.classList.remove('open');
    });
  }

  items.forEach(function (item) {
    var link = item.querySelector('.nav-link');
    if (!link) return;
    link.setAttribute('tabindex', '0');
    link.setAttribute('role', 'button');
    link.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var open = item.classList.contains('open');
      closeAll(item);
      item.classList.toggle('open', !open);
    });
    link.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        link.click();
      }
    });
  });

  document.addEventListener('click', function () { closeAll(null); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll(null);
  });
})();
