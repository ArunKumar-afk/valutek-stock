// Demo request form: friendly inline validation + paper-plane submit animation.
document.querySelectorAll('.demo-form').forEach(function (form) {
  var pill = form.querySelector('.send-pill');
  if (!pill) return;
  var busy = false;
  var FREE = /@(gmail|yahoo|outlook|hotmail|live|aol|icloud|proton(mail)?)\./i;

  var rules = {
    name: function (v) {
      if (!v) return 'Please tell us your name so we know who to greet.';
      if (v.length < 2) return 'That looks a bit short — could you add your full name?';
      if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(v)) return 'Names can only include letters, spaces, dots, hyphens and apostrophes.';
    },
    email: function (v) {
      if (!v) return 'We need your work email to send the demo details.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'That doesn\u2019t look like an email yet \u2014 try name@company.com.';
      if (FREE.test(v)) return 'Please use your work email (a company address) rather than a personal one.';
    },
    phone: function (v) {
      if (!v) return;
      if (!/^[+\d\s().-]+$/.test(v)) return 'Use digits only (you can include +, spaces or dashes).';
      var d = v.replace(/\D/g, '');
      if (d.length < 7 || d.length > 15) return 'Phone numbers have 7\u201315 digits \u2014 please double-check.';
    },
    org: function (v) { if (v.length > 80) return 'Keep it under 80 characters, please.'; }
  };

  var fields = Array.prototype.map.call(form.querySelectorAll('.field'), function (el) {
    return { el: el, key: el.dataset.field, input: el.querySelector('input'), msg: el.querySelector('.field-msg'), touched: false };
  });

  function validate(f, show) {
    var v = f.input.value.trim();
    var err = rules[f.key](v);
    if (show) {
      f.el.classList.toggle('invalid', !!err);
      f.el.classList.toggle('valid', !err && !!v);
      f.msg.textContent = err || '';
      f.input.setAttribute('aria-invalid', err ? 'true' : 'false');
    }
    return !err;
  }

  fields.forEach(function (f) {
    f.input.addEventListener('blur', function () { f.touched = true; validate(f, true); });
    f.input.addEventListener('input', function () {
      if (f.touched || f.el.classList.contains('invalid')) validate(f, true);
    });
  });

  function reset() {
    form.reset();
    fields.forEach(function (f) {
      f.touched = false;
      f.el.classList.remove('valid', 'invalid', 'shake');
      f.msg.textContent = '';
      f.input.removeAttribute('aria-invalid');
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    var bad = fields.filter(function (f) { f.touched = true; return !validate(f, true); });
    if (bad.length) {
      bad.forEach(function (f) {
        f.el.classList.remove('shake'); void f.el.offsetWidth; f.el.classList.add('shake');
      });
      bad[0].input.focus();
      return;
    }
    busy = true;
    pill.classList.add('sending');
    setTimeout(function () {
      pill.classList.add('sent');
      setTimeout(function () {
        pill.classList.remove('sent', 'sending');
        var m = document.getElementById('demoModal');
        if (m) m.classList.remove('active');
        reset();
        busy = false;
      }, 1900);
    }, 620);
  });

  // clear any leftover errors when the modal is reopened
  var modal = document.getElementById('demoModal');
  if (modal) modal.addEventListener('transitionend', function () { if (!modal.classList.contains('active') && !busy) reset(); });
});
