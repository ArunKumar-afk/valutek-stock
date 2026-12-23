// "How it works": scroll-driven build-up (cards -> arrows -> loop line -> laptop).
(function () {
  var steps = document.querySelector('.hw-steps');
  if (!steps || !window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);

  var cards = gsap.utils.toArray('.hw-card', steps);
  var loop = steps.querySelector('.hw-loop');
  var chev = steps.querySelector('.hw-chev');

  // initial state (uses `translate`/`scale` props so hover transforms keep working)
  gsap.set(cards, { opacity: 0, translate: '0px 56px' });
  gsap.set(steps, { '--draw': 0 });
  cards.forEach(function (c) { c.style.setProperty('--arr', 0); });
  gsap.set(chev, { opacity: 0 });

  var tl = gsap.timeline({
    scrollTrigger: { trigger: steps, start: 'top 82%', end: 'bottom 58%', scrub: true }
  });
  cards.forEach(function (c, i) {
    var t = i * 0.9;
    tl.to(c, { opacity: 1, translate: '0px 0px', duration: 0.8, ease: 'power3.out' }, t)
      .fromTo(c.querySelector('.hw-ico'), { translate: '0px 22px', scale: 0.4, opacity: 0 }, { translate: '0px 0px', scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(2)' }, t + 0.25)
      .fromTo(c.querySelector('.hw-num'), { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(3)' }, t + 0.15);
    if (i < cards.length - 1) tl.to(c, { '--arr': 1, duration: 0.5, ease: 'back.out(2.5)' }, t + 0.7);
  });
  tl.to(steps, { '--draw': 1, duration: 2.2, ease: 'none' }, 0.5)
    .to(chev, { opacity: 1, duration: 0.4 }, 2.2);

  // laptop rises into place, stepper fills, numbers count up
  var wrap = document.querySelector('.hw-device-wrap');
  if (!wrap) return;
  var lap = wrap.querySelector('.hw-lap'), pill = wrap.querySelector('.hw-pill');
  gsap.set(lap, { opacity: 0, translate: '0px 150px' });
  gsap.set(pill, { opacity: 0, translate: '-30px 0px' });
  var dots = wrap.querySelectorAll('.hw-track i');
  gsap.set(dots, { scale: 0 });
  var nums = wrap.querySelectorAll('.hw-kpis b'), vals = [];
  nums.forEach(function (b) { vals.push(parseInt(b.textContent, 10)); b.textContent = '0'; });
  var tl2 = gsap.timeline({ scrollTrigger: { trigger: wrap, start: 'top 90%', end: 'top 35%', scrub: true } });
  tl2.to(lap, { opacity: 1, translate: '0px 0px', duration: 1, ease: 'power3.out' }, 0)
     .to(pill, { opacity: 1, translate: '0px 0px', duration: 0.6, ease: 'power3.out' }, 0.5)
     .to(dots, { scale: 1, duration: 0.4, ease: 'back.out(2.5)', stagger: 0.18 }, 0.7)
     .to({ p: 0 }, { p: 1, duration: 0.9, ease: 'none', onUpdate: function () {
        var p = this.targets()[0].p; nums.forEach(function (b, i) { b.textContent = Math.round(vals[i] * p); });
     } }, 0.8);
})();
