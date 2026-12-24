// Cinematic footer ending: light->navy background shift, layered shutter reveal, staggered footer content.
(function () {
  var footer = document.querySelector('footer.footer');
  var cta = document.querySelector('.cta-section');
  if (!footer) return;

  // 0. Theme shifter: from the FAQ onwards the page flips to the dark navy theme (and back when scrolling up).
  var proven = document.querySelector('.benefits-section');
  var drift = proven ? Array.prototype.slice.call(document.querySelectorAll('.faq-section, .blog-section, .cta-section')) : [];
  if (drift.length) {
    var trigger = drift[0], dark = null, queued = false;
    drift.forEach(function (sec) { sec.classList.add('ts'); });
    var check = function () {
      queued = false;
      var want = trigger.getBoundingClientRect().top < window.innerHeight * 0.5;
      if (want === dark) return;
      dark = want;
      drift.forEach(function (sec) { sec.classList.toggle('theme-dark', want); });
    };
    var onScroll = check;
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    check();
  }

  if (!window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);

  var navy = getComputedStyle(footer).backgroundColor;
  var mm = gsap.matchMedia();

  // 1. Background transformation: light -> navy behind the CTA card, scrubbed to scroll.
  if (cta && !drift.length) {
    gsap.fromTo(cta, { '--cta-c': getComputedStyle(document.body).backgroundColor }, {
      '--cta-c': navy, ease: 'none',
      scrollTrigger: { trigger: cta, start: 'top 75%', end: 'bottom 60%', scrub: 0.6 }
    });
  }

  // 2. Shutter panels (two layers of vertical blades), built here so markup stays untouched.
  footer.classList.add('fr-ready');
  var content = footer.querySelectorAll('.footer-brand .logo, .footer-brand .footer-tagline, .footer-nav h4, .footer-nav a, .footer-social h4, .footer-social a, .footer-bottom p');

  mm.add({ wide: '(min-width: 768px)', narrow: '(max-width: 767px)' }, function (ctx) {
    gsap.set(content, { opacity: 0, y: 28 });

    // One scrubbed timeline spans the footer's whole scroll travel (footer top enters -> page bottom),
    // and completes with the footer still partly off-screen, so the footer is always fully open at the bottom.
    gsap.set(footer, { y: 70 });
    var tl = gsap.timeline({
      scrollTrigger: { trigger: footer, start: 'top bottom', end: function () { return '+=' + Math.round(footer.offsetHeight * 0.7); }, scrub: true, invalidateOnRefresh: true }
    });
    // footer rises over the CTA, then its content fades up in a light stagger
    tl.to(footer, { y: 0, ease: 'power2.out', duration: 1.2 }, 0)
      .to(content, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.05 }, 0.5);

    return function () {
      gsap.set(content, { clearProps: 'all' });
      gsap.set(footer, { clearProps: 'transform' });
    };
  });
})();
