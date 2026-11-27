(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* 모바일 메뉴 */
  var burger = document.getElementById('burger');
  var gnb = document.getElementById('gnb');
  function closeMenu() {
    gnb.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', '메뉴 열기');
  }
  burger.addEventListener('click', function () {
    var open = gnb.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  });
  gnb.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* 슬라이드 배너 */
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var dotsBox = document.querySelector('.dots');
  var pp = document.getElementById('pp');
  var cur = 0, timer = null, playing = true;
  var dots = slides.map(function (_, i) {
    var b = document.createElement('button');
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', (i + 1) + '번 슬라이드');
    b.addEventListener('click', function () { go(i); restart(); });
    dotsBox.appendChild(b);
    return b;
  });
  function go(n) {
    cur = (n + slides.length) % slides.length;
    slides.forEach(function (s, i) { s.classList.toggle('active', i === cur); s.setAttribute('aria-hidden', i !== cur); });
    dots.forEach(function (d, i) { d.setAttribute('aria-selected', i === cur); });
  }
  function start() { stop(); if (playing) timer = setInterval(function () { go(cur + 1); }, 6000); }
  function stop() { clearInterval(timer); }
  function restart() { start(); }
  document.querySelector('.prev').addEventListener('click', function () { go(cur - 1); restart(); });
  document.querySelector('.next').addEventListener('click', function () { go(cur + 1); restart(); });
  pp.addEventListener('click', function () {
    playing = !playing;
    pp.textContent = playing ? '❚❚' : '▶';
    pp.setAttribute('aria-label', playing ? '자동 재생 일시정지' : '자동 재생 시작');
    start();
  });
  var hero = document.getElementById('home');
  hero.addEventListener('mouseenter', stop);
  hero.addEventListener('mouseleave', start);
  go(0); start();

  /* 스크롤 등장 애니메이션 */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = ((i % 3) * 0.1) + 's';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* 현재 섹션 메뉴 강조 + 맨 위로 버튼 */
  var totop = document.getElementById('totop');
  var links = Array.prototype.slice.call(document.querySelectorAll('.gnb>ul>li>a[href^="#"]'));
  var secs = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  function onScroll() {
    var y = window.pageYOffset + 140, id = 'home';
    secs.forEach(function (s) { if (s.offsetTop <= y) id = s.id; });
    links.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + id && !a.classList.contains('gnb-cta'));
    });
    totop.classList.toggle('show', window.pageYOffset > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  totop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* 문의 폼: 실제 전송은 브라우저의 기본 POST(formsubmit.co)에 맡기며,
     성공 메시지를 임의로 표시하지 않습니다. */
  var form = document.getElementById('contactForm');
  form.addEventListener('submit', function (e) {
    if (!form.checkValidity()) { e.preventDefault(); form.reportValidity(); }
  });
})();
