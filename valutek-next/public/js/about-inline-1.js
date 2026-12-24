window.__onReady( function () {
            var nav = document.querySelector('.navbar'), bar = document.getElementById('progress-bar');
            function onScroll() {
                var h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                if (bar && h > 0) bar.style.width = (window.scrollY / h * 100) + '%';
                if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
            }
            window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
            var t = document.getElementById('menu-toggle'), n = document.querySelector('.nav-links');
            if (t && n) {
                t.addEventListener('click', function () { n.classList.toggle('active'); t.classList.toggle('active'); document.body.style.overflow = n.classList.contains('active') ? 'hidden' : ''; });
                n.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { n.classList.remove('active'); t.classList.remove('active'); document.body.style.overflow = ''; }); });
            }
            var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .15 });
            document.querySelectorAll('.about-card, .about-stat').forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 0.08 + 's'; io.observe(el); });
        });
