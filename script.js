/* (주)대진물류 홈페이지 스크립트 — 외부 라이브러리 없음 */
(function () {
  var doc = document.documentElement;
  doc.classList.remove('no-js');

  /* 머리글: 스크롤하면 바탕색과 얇은 선 */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* 휴대폰 메뉴 */
  var toggle = document.querySelector('.menu-toggle');
  if (toggle && header) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) toggle.click();
    });
  }

  /* 스크롤 등장 */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* 휴대폰 하단 바: 같은 전화 버튼이 화면에 보이는 동안에는 숨기기 (버튼이 겹쳐 보이지 않게) */
  var ctas = document.querySelectorAll('.hero-btns, .cta-band, .big-tel, .sb-cta');
  if (ctas.length && 'IntersectionObserver' in window) {
    var seen = new Set();
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) seen.add(en.target); else seen.delete(en.target); });
      doc.classList.toggle('cta-on-screen', seen.size > 0);
    }, { threshold: 0.2 });
    ctas.forEach(function (el) { cio.observe(el); });
  }

  /* 사진 띠: 실제로 불러온 사진이 3장 이상일 때만 보이기 */
  window.addEventListener('load', function () {
    document.querySelectorAll('.strip-sec').forEach(function (sec) {
      var ok = 0;
      sec.querySelectorAll('img').forEach(function (img) {
        if (img.complete && img.naturalWidth > 0) ok++;
        else { var f = img.closest('figure'); if (f) f.remove(); }
      });
      if (ok >= 3) sec.classList.remove('is-pending');
    });
  });
})();
