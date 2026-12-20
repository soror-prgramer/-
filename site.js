(function () {
  // Mobile menu toggle
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('nav.main');
  function setMenu(open) {
    if (!btn || !nav) return;
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
  }
  if (btn && nav) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      setMenu(!nav.classList.contains('open'));
    });
    // Close after choosing any page
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    // Close when tapping outside the menu
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !btn.contains(e.target)) setMenu(false);
    });
    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    // Reset when returning to desktop width
    window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) {
      if (m.matches) setMenu(false);
    });
  }

  // Arabic-friendly normalization for search
  function norm(s) {
    return (s || '')
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, '')
      .replace(/[إأآا]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .trim();
  }

  var index = window.SITE_INDEX || [];

  document.querySelectorAll('.search').forEach(function (wrap) {
    var input = wrap.querySelector('input');
    var list = wrap.querySelector('.results');
    if (!input || !list) return;

    input.addEventListener('input', function () {
      var q = norm(input.value);
      list.innerHTML = '';
      if (!q) { list.classList.remove('show'); return; }
      var hits = index.filter(function (it) {
        return norm(it.t + ' ' + it.k).indexOf(q) !== -1;
      }).slice(0, 8);

      if (!hits.length) {
        var none = document.createElement('li');
        none.className = 'none';
        none.textContent = 'لا توجد نتائج مطابقة، جرّب كلمة أخرى.';
        list.appendChild(none);
      } else {
        hits.forEach(function (h) {
          var li = document.createElement('li');
          var a = document.createElement('a');
          a.href = h.p;
          var strong = document.createElement('strong');
          strong.textContent = h.t;
          var small = document.createElement('small');
          small.textContent = h.g;
          a.appendChild(strong);
          a.appendChild(small);
          li.appendChild(a);
          list.appendChild(li);
        });
      }
      list.classList.add('show');
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = list.querySelector('a');
        if (first) { window.location.href = first.getAttribute('href'); }
      }
      if (e.key === 'Escape') { list.classList.remove('show'); }
    });

    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) list.classList.remove('show');
    });
  });
})();
