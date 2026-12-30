// 3D laptop: the mockup turns toward the cursor, with a moving glare and shadow.
(function () {
  var wrap = document.querySelector('.hero-visual .visual-container:not(.stk)');
  var img = wrap && wrap.querySelector('.hero-image');
  if (!img) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover)').matches) return;
  wrap.classList.add('lt');
  var glare = document.createElement('div');
  glare.className = 'lt-glare';
  wrap.appendChild(glare);
  var tx = 0, ty = 0, cx = 0, cy = 0, raf = null, MAX = 16;
  function loop() {
    cx += (tx - cx) * 0.16; cy += (ty - cy) * 0.16;
    wrap.style.setProperty('--rx', (-cy * MAX).toFixed(2) + 'deg');
    wrap.style.setProperty('--ry', (cx * MAX).toFixed(2) + 'deg');
    wrap.style.setProperty('--sx', (-cx * 26).toFixed(1) + 'px');
    wrap.style.setProperty('--sy', (22 + cy * 14).toFixed(1) + 'px');
    wrap.style.setProperty('--gx', (50 + cx * 40).toFixed(1) + '%');
    wrap.style.setProperty('--gy', (40 + cy * 40).toFixed(1) + '%');
    if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(loop); else raf = null;
  }
  window.addEventListener('mousemove', function (e) {
    var r = wrap.getBoundingClientRect();
    // -1..1 relative to the laptop's centre, eased out past its edges so the whole page can steer it
    tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.28)));
    ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight * 0.3)));
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
  document.addEventListener('mouseleave', function () { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
})();
