// Butter-smooth scrolling: one Lenis instance, driven by the GSAP ticker when available.
(function () {
  if (window.__lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function start() {
    if (!window.Lenis || window.__lenis) return;
    var lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true, touchMultiplier: 1.4 });
    window.__lenis = lenis;
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
    }
    // in-page anchors glide too
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href') === '#') return;
      var el = document.querySelector(a.getAttribute('href'));
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -80 }); }
    });
    // freeze scrolling while the demo modal or mobile menu is open
    var locked = false;
    var lock = function () {
      var open = !!document.querySelector('.modal-overlay.active, .nav-links.active');
      if (open === locked) return;          // only act on a real change (start() resets the scroll animation)
      locked = open;
      open ? lenis.stop() : lenis.start();
    };
    new MutationObserver(lock).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
  }
  if (window.Lenis) start();
  else {
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/gh/studio-freight/lenis@1.0.19/bundled/lenis.min.js';
    s.onload = start; document.head.appendChild(s);
  }
})();
