/* MarginPlate contact form: inline validation, Cloudflare Turnstile, and submit to /api/contact. */
(function () {
  var form = document.getElementById('cform');
  if (!form) return;
  var $ = function (id) { return document.getElementById(id); };
  var send = $('cf-send'), formErr = $('cf-form-err');
  var widgetId = null, token = '';
  var LIMITS = { name: [2, 100], email: [3, 254], venue: [0, 120], message: [10, 5000] };
  var EMAIL_RE = /^[^\s@<>()"',;:]+@[^\s@<>()"',;:]+\.[a-z]{2,}$/i;

  function check(name) {
    var el = form.elements[name], v = el.value.trim(), lim = LIMITS[name], msg = '';
    if (name === 'name') msg = v.length < 2 ? 'Please tell us your name.' : v.length > lim[1] ? 'Please keep your name under 100 characters.' : '';
    if (name === 'email') msg = !v ? 'Please give an email address so we can reply.' : (v.length > lim[1] || !EMAIL_RE.test(v)) ? 'That email address doesn’t look right. Check for typos, e.g. name@example.co.uk.' : '';
    if (name === 'venue') msg = v.length > lim[1] ? 'Please keep this under 120 characters.' : '';
    if (name === 'message') msg = v.length < 10 ? 'Please write a little more (at least 10 characters).' : v.length > lim[1] ? 'Please keep your message under 5000 characters.' : '';
    show(name, msg);
    return !msg;
  }
  function show(name, msg) {
    var el = form.elements[name];
    $('cf-' + name + '-err').textContent = msg || '';
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  }

  ['name', 'email', 'venue', 'message'].forEach(function (n) {
    var el = form.elements[n];
    el.addEventListener('blur', function () { if (el.value.trim() || el.hasAttribute('aria-invalid')) check(n); });
    el.addEventListener('input', function () { if (el.hasAttribute('aria-invalid')) check(n); });
  });
  var msgEl = form.elements.message;
  msgEl.addEventListener('input', function () { $('cf-count').textContent = msgEl.value.length + ' / 5000'; });

  // Turnstile: the site key comes from the Worker, so nothing needs changing in the repo.
  function renderTurnstile(siteKey) {
    window.mpTurnstileReady = function () {
      widgetId = window.turnstile.render('#cf-turnstile', {
        sitekey: siteKey, action: 'contact', theme: 'auto',
        callback: function (t) { token = t; formErr.textContent = ''; },
        'expired-callback': function () { token = ''; },
        'error-callback': function () { token = ''; formErr.textContent = 'The spam check couldn’t load. Please reload the page and try again.'; }
      });
    };
    var s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=mpTurnstileReady';
    s.async = true; s.defer = true;
    document.head.appendChild(s);
  }
  var ready = fetch('/api/contact-config', { headers: { accept: 'application/json' } })
    .then(function (r) { return r.ok ? r.json() : {}; })
    .then(function (c) { if (c && c.siteKey) { renderTurnstile(c.siteKey); return true; } return false; })
    .catch(function () { return false; });
  ready.then(function (ok) {
    if (!ok) { formErr.textContent = 'The contact form isn’t switched on yet. Please check back soon.'; send.disabled = true; }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    formErr.textContent = '';
    var fields = ['name', 'email', 'venue', 'message'], firstBad = null;
    fields.forEach(function (n) { if (!check(n) && !firstBad) firstBad = form.elements[n]; });
    if (firstBad) { firstBad.focus(); return; }
    if (!token) { formErr.textContent = 'Please complete the “verify you are human” check above the button.'; return; }

    send.disabled = true; send.textContent = 'Sending…';
    var payload = { website: form.elements.website.value, turnstileToken: token };
    fields.forEach(function (n) { payload[n] = form.elements[n].value; });
    fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (res) {
        if (res.ok) {
          form.hidden = true; var d = $('cf-done'); d.hidden = false; d.focus();
          return;
        }
        if (res.errors) Object.keys(res.errors).forEach(function (n) { show(n, res.errors[n]); });
        formErr.textContent = res.error || (res.errors ? 'Please fix the highlighted fields.' : 'Sorry, something went wrong. Please try again.');
        fail();
      })
      .catch(function () { formErr.textContent = 'You seem to be offline. Please check your connection and try again.'; fail(); });
  });
  function fail() {
    send.disabled = false; send.textContent = 'Send message';
    token = ''; if (window.turnstile && widgetId !== null) window.turnstile.reset(widgetId);
  }
})();
