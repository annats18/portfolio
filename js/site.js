(function () {
  var nodes = document.querySelectorAll('[data-ua]');
  nodes.forEach(function (e) { e.dataset.en = e.innerHTML; });
  var titleEn = document.title, titleUa = document.documentElement.dataset.titleUa || titleEn;

  function setLang(l) {
    document.documentElement.lang = l === 'ua' ? 'uk' : 'en';
    nodes.forEach(function (e) { e.innerHTML = e.dataset[l]; });
    document.title = l === 'ua' ? titleUa : titleEn;
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.l === l);
      b.setAttribute('aria-pressed', b.dataset.l === l);
    });
    document.querySelectorAll('[data-href-ua]').forEach(function (a) {
      if (!a.dataset.hrefEn) a.dataset.hrefEn = a.getAttribute('href');
      a.setAttribute('href', l === 'ua' ? a.dataset.hrefUa : a.dataset.hrefEn);
    });
    try { localStorage.setItem('lang', l); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  if (!saved) saved = /^(uk|ru)/i.test(navigator.language || '') ? 'ua' : 'en';
  setLang(saved === 'ua' ? 'ua' : 'en');

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.l); });
  });

  var bar = document.querySelector('.prog');
  if (bar) {
    var upd = function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
    };
    addEventListener('scroll', upd, { passive: true });
    addEventListener('resize', upd);
    upd();
  }

  // плавна поява блоків під час скролу
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!rm && 'IntersectionObserver' in window) {
    var sel = '.abh,.hero>.mono,.hero>p,.sh,.wk,.pmc,.sv,.svl,.xp,.abl,.abr,.gal li,.gal>.mono,.contact,.ch3>*,.mock,.sec3 .hd,.sec3 .md>.res,.qc';
    var els = [].slice.call(document.querySelectorAll(sel));
    document.documentElement.classList.add('anim');
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in'); io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach(function (e) {
      var sibs = [].filter.call(e.parentNode.children, function (c) { return c.matches(sel); });
      e.style.transitionDelay = Math.min(sibs.indexOf(e), 5) * 70 + 'ms';
      e.classList.add('rv'); io.observe(e);
    });
    var nm = document.querySelector('.name');
    if (nm) {
      nm.innerHTML = nm.textContent.split(' ').map(function (w, i) {
        return '<span class="nw"><span style="animation-delay:' + (120 + i * 110) + 'ms">' + w + '</span></span>';
      }).join(' ');
    }
  }
})();
