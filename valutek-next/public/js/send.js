// Demo request form: friendly inline validation + paper-plane submit animation.
// Leads are posted to the Google Apps Script web app below, which appends a row to the "Valutek" sheet.
// Paste your deployed web-app URL (ends with /exec) here:
var SHEET_URL = 'https://script.google.com/macros/s/AKfycbzRpIiiMrLKTWHWygC6oEeFssBSsw10mbYaC9Xl20C3y6JR-XGY_2xFsjjiAHHrTbv8/exec';
var SHEET_NAME = 'Valutek';

function sendToSheet(form, fields) {
  if (!SHEET_URL) { console.warn('send.js: SHEET_URL is empty - lead was not sent to the sheet.'); return; }
  var val = function (k) { var f = fields.filter(function (x) { return x.key === k; })[0]; return f ? f.input.value.trim() : ''; };
  var payload = {
    source: SHEET_NAME,
    name: val('name'),
    email: val('email'),
    phone: val('phone'),
    subject: val('org') + (location.pathname ? '  [page: ' + (location.pathname === '/' ? 'home' : location.pathname.replace(/^\//, '')) + ']' : ''),
    message: val('org') ? 'Organization: ' + val('org') : ''
  };
  try {
    // text/plain avoids a CORS preflight; Apps Script still receives the JSON in postData.contents
    fetch(SHEET_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload), keepalive: true });
  } catch (e) { console.warn('send.js: could not reach the sheet', e); }
}
document.querySelectorAll('.demo-form').forEach(function (form) {
  var pill = form.querySelector('.send-pill');
  if (!pill) return;
  var busy = false;

  var rules = {
    name: function (v) {
      if (!v) return 'Please tell us your name so we know who to greet.';
      if (v.length < 2) return 'That looks a bit short — could you add your full name?';
      if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(v)) return 'Names can only include letters, spaces, dots, hyphens and apostrophes.';
    },
    email: function (v) {
      if (!v) return 'We need your email to send the demo details.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'That doesn\u2019t look like an email yet \u2014 try name@example.com.';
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
    sendToSheet(form, fields);
    pill.classList.add('sending');
    setTimeout(function () {
      pill.classList.add('sent');
      var inModal = !!form.closest('#demoModal');
      if (!inModal) {
        // contact page: hold the round tick for a moment, then reset so another request can be sent
        var note = form.querySelector('.form-note');
        var noteText = note ? note.textContent : '';
        if (note) note.textContent = 'Thank you. We will be in touch shortly.';
        reset();
        setTimeout(function () {
          pill.classList.remove('sent', 'sending');
          if (note) note.textContent = noteText;
          busy = false;
        }, 3500);
        return;
      }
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
