// Hero stack: one feature chip at a time, popping up in a random corner.
(function () {
  var stage = document.querySelector('.stk');
  if (!stage) return;
  var chips = Array.prototype.slice.call(stage.querySelectorAll('.stk-chip'));
  var slots = ['slot-tl', 'slot-tr', 'slot-bl', 'slot-br'];
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { chips.forEach(function (c, i) { c.classList.add(slots[i % 4], 'show'); }); return; }
  var lastSlot = -1, lastChip = -1, current = null;
  function pick(n, not) { var i; do { i = Math.floor(Math.random() * n); } while (i === not && n > 1); return i; }
  function next() {
    if (current) current.classList.remove('show');
    setTimeout(function () {
      var ci = pick(chips.length, lastChip), si = pick(slots.length, lastSlot);
      lastChip = ci; lastSlot = si;
      var c = chips[ci];
      slots.forEach(function (s) { c.classList.remove(s); });
      c.classList.add(slots[si]);
      void c.offsetWidth;
      c.classList.add('show');
      current = c;
    }, current ? 600 : 0);
  }
  setTimeout(function () { next(); setInterval(function () { if (!document.hidden) next(); }, 3600); }, 900);
})();

// Pause the hero stack's animations while it is off-screen (keeps scrolling light).
(function () {
  var stage = document.querySelector('.stk');
  if (!stage || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (es) {
    stage.classList.toggle('stk-paused', !es[0].isIntersecting);
  }, { threshold: 0 }).observe(stage);
})();
