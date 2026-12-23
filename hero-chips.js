// Hero stack: all four feature chips sit in the corners and drift gently.
(function () {
  var stage = document.querySelector('.stk');
  if (!stage) return;
  var chips = Array.prototype.slice.call(stage.querySelectorAll('.stk-chip'));
  var slots = ['slot-tl', 'slot-tr', 'slot-bl', 'slot-br'];
  chips.forEach(function (c, i) {
    c.classList.add(slots[i % 4]);
    c.style.setProperty('--d', (i * 0.9) + 's');
    c.style.setProperty('--t', (4.6 + i * 0.5) + 's');
    setTimeout(function () { c.classList.add('show'); }, 250 + i * 220);
  });

  // pause the stack's animations while it is off-screen (keeps scrolling light)
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      stage.classList.toggle('stk-paused', !es[0].isIntersecting);
    }, { threshold: 0 }).observe(stage);
  }
})();
