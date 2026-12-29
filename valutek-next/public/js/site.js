// Shared page behaviour: scroll progress, sticky nav, mobile menu, reveal-on-scroll, FAQ accordion, contact form.
window.__onReady(function () {
  var nav = document.querySelector('.navbar'), bar = document.getElementById('progress-bar');
  function onScroll() {
    var h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (bar && h > 0) bar.style.width = (window.scrollY / h * 100) + '%';
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var t = document.getElementById('menu-toggle'), n = document.querySelector('.nav-links');
  if (t && n) {
    var close = function () { n.classList.remove('active'); t.classList.remove('active'); document.body.style.overflow = ''; };
    t.addEventListener('click', function () {
      n.classList.toggle('active'); t.classList.toggle('active');
      document.body.style.overflow = n.classList.contains('active') ? 'hidden' : '';
    });
    n.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
  }

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 0.07 + 's'; io.observe(el); });

  var fio = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); fio.unobserve(e.target); } });
  }, { threshold: .1 });
  document.querySelectorAll('.faq-item').forEach(function (el, i) { el.style.transitionDelay = (i * 0.08) + 's'; fio.observe(el); });

  var faq = document.querySelectorAll('.faq-item');
  faq.forEach(function (item) {
    var tr = item.querySelector('.faq-trigger');
    if (!tr) return;
    tr.addEventListener('click', function () {
      faq.forEach(function (i) { if (i !== item) i.classList.remove('open'); });
      item.classList.toggle('open');
    });
  });

  // Parallax for hero background shapes (home)
  var s1 = document.querySelector('.shape-1'), s2 = document.querySelector('.shape-2');
  if (s1 && s2) window.addEventListener('mousemove', function (e) {
    var x = (e.clientX / window.innerWidth - .5) * 30, y = (e.clientY / window.innerHeight - .5) * 30;
    s1.style.transform = 'translate(' + x + 'px,' + y + 'px)'; s2.style.transform = 'translate(' + (-x) + 'px,' + (-y) + 'px)';
  });

  // Contact page form: validate, then post to the same lead sheet used by the demo form
  var form = document.getElementById('contactForm');
  if (form) {
    var status = form.querySelector('.vt-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = {}; new FormData(form).forEach(function (v, k) { d[k] = String(v).trim(); });
      var err = '';
      if (!d.name) err = 'Please enter your name.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email || '')) err = 'Please enter a valid work email.';
      else if (d.phone && (d.phone.replace(/\D/g, '').length < 7 || d.phone.replace(/\D/g, '').length > 15)) err = 'Phone numbers have 7-15 digits.';
      else if (!form.consent.checked) err = 'Please tick the consent box so we can contact you.';
      status.className = 'vt-status ' + (err ? 'err' : 'ok');
      if (err) { status.textContent = err; return; }
      try {
        fetch(SHEET_URL, {
          method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, keepalive: true,
          body: JSON.stringify({
            source: SHEET_NAME, name: d.name, email: d.email, phone: d.phone || '',
            subject: (d.institution || '') + (d.role ? ' | ' + d.role : '') + '  [page: contact | interest: ' + (d.interest || '') + ']',
            message: d.message || ''
          })
        });
      } catch (x) {}
      form.reset();
      status.textContent = 'Thank you. We will be in touch shortly.';
    });
  }
});
