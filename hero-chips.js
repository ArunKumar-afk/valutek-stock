// Hero stack: four feature chips sit at fixed corners, joined to the stack by connector lines.
(function () {
  var stage = document.querySelector('.stk');
  if (!stage) return;
  var slots = { 'c-agents': 'slot-tl', 'c-gov': 'slot-tr', 'c-data': 'slot-bl', 'c-wf': 'slot-br' };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var chips = Array.prototype.slice.call(stage.querySelectorAll('.stk-chip'));
  var order = ['c-agents', 'c-gov', 'c-data', 'c-wf'];
  chips.forEach(function (c, i) {
    Object.keys(slots).forEach(function (k) { if (c.classList.contains(k)) c.classList.add(slots[k]); });
    c.style.setProperty('--d', (i * 0.8) + 's');
    c.style.setProperty('--t', (4.8 + i * 0.4) + 's');
  });
  chips.sort(function (a, b) { return order.findIndex(function (k) { return a.classList.contains(k); }) - order.findIndex(function (k) { return b.classList.contains(k); }); });
  chips.forEach(function (c, i) { setTimeout(function () { c.classList.add('show'); }, (reduce ? 0 : 900) + i * 110); });
  setTimeout(function () { stage.classList.add('stk-linked'); }, reduce ? 0 : 1100);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { stage.classList.toggle('stk-paused', !es[0].isIntersecting); }, { threshold: 0 }).observe(stage);
  }
})();
