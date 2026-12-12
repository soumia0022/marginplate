import { useEffect, useRef, useState } from 'react';

/* Contact form: inline validation, Cloudflare Turnstile, and submit to /api/contact (worker.js).
   Messages and limits match the Worker's own checks. */
const FIELDS = ['name', 'email', 'venue', 'message'];
const LIMITS = { name: [2, 100], email: [3, 254], venue: [0, 120], message: [10, 5000] };
const EMAIL_RE = /^[^\s@<>()"',;:]+@[^\s@<>()"',;:]+\.[a-z]{2,}$/i;

function problem(name, raw) {
  const v = raw.trim(), lim = LIMITS[name];
  if (name === 'name') return v.length < 2 ? 'Please tell us your name.' : v.length > lim[1] ? 'Please keep your name under 100 characters.' : '';
  if (name === 'email') return !v ? 'Please give an email address so we can reply.' : (v.length > lim[1] || !EMAIL_RE.test(v)) ? 'That email address doesn’t look right. Check for typos, e.g. name@example.co.uk.' : '';
  if (name === 'venue') return v.length > lim[1] ? 'Please keep this under 120 characters.' : '';
  if (name === 'message') return v.length < 10 ? 'Please write a little more (at least 10 characters).' : v.length > lim[1] ? 'Please keep your message under 5000 characters.' : '';
  return '';
}

export default function ContactForm() {
  const form = useRef(null);
  const done = useRef(null);
  const token = useRef('');
  const widgetId = useRef(null);
  const started = useRef(false);
  const [errors, setErrors] = useState({});
  const [count, setCount] = useState(0);
  const [formErr, setFormErr] = useState('');
  const [off, setOff] = useState(false); // form not switched on (no Turnstile site key)
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const show = (name, msg) => setErrors((e) => ({ ...e, [name]: msg || '' }));
  const check = (name) => { const msg = problem(name, form.current.elements[name].value); show(name, msg); return !msg; };

  // Turnstile: the site key comes from the Worker, so nothing needs changing in the repo.
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const renderTurnstile = (siteKey) => {
      window.mpTurnstileReady = () => {
        widgetId.current = window.turnstile.render('#cf-turnstile', {
          sitekey: siteKey, action: 'contact', theme: 'auto',
          callback: (t) => { token.current = t; setFormErr(''); },
          'expired-callback': () => { token.current = ''; },
          'error-callback': () => { token.current = ''; setFormErr('The spam check couldn’t load. Please reload the page and try again.'); },
        });
      };
      const s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=mpTurnstileReady';
      s.async = true; s.defer = true;
      document.head.appendChild(s);
    };
    fetch('/api/contact-config', { headers: { accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : {}))
      .then((c) => { if (c && c.siteKey) { renderTurnstile(c.siteKey); return true; } return false; })
      .catch(() => false)
      .then((ok) => { if (!ok) { setFormErr('The contact form isn’t switched on yet. Please check back soon.'); setOff(true); } });
  }, []);

  useEffect(() => { if (sent && done.current) done.current.focus(); }, [sent]);

  const fail = () => {
    setSending(false);
    token.current = '';
    if (window.turnstile && widgetId.current !== null) window.turnstile.reset(widgetId.current);
  };

  const submit = (e) => {
    e.preventDefault();
    setFormErr('');
    const els = form.current.elements;
    let firstBad = null;
    FIELDS.forEach((n) => { if (!check(n) && !firstBad) firstBad = els[n]; });
    if (firstBad) { firstBad.focus(); return; }
    if (!token.current) { setFormErr('Please complete the “verify you are human” check above the button.'); return; }

    setSending(true);
    const payload = { website: els.website.value, turnstileToken: token.current };
    FIELDS.forEach((n) => { payload[n] = els[n].value; });
    fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
      .then((r) => r.json().catch(() => ({ ok: false })))
      .then((res) => {
        if (res.ok) { setSent(true); return; }
        if (res.errors) Object.keys(res.errors).forEach((n) => show(n, res.errors[n]));
        setFormErr(res.error || (res.errors ? 'Please fix the highlighted fields.' : 'Sorry, something went wrong. Please try again.'));
        fail();
      })
      .catch(() => { setFormErr('You seem to be offline. Please check your connection and try again.'); fail(); });
  };

  // Shared props for each checked field: validate on blur once there's something to check, then live.
  const field = (n) => ({
    'aria-invalid': errors[n] ? 'true' : undefined,
    onBlur: (e) => { if (e.target.value.trim() || errors[n]) check(n); },
    onInput: (e) => { if (errors[n]) check(n); if (n === 'message') setCount(e.target.value.length); },
  });

  return (
    <>
      <form className="cform" id="cform" noValidate hidden={sent} ref={form} onSubmit={submit}>
        <div className="cf-field">
          <label htmlFor="cf-name">Your name</label>
          <input id="cf-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={100} aria-describedby="cf-name-err" {...field('name')} />
          <p className="cf-err" id="cf-name-err">{errors.name}</p>
        </div>
        <div className="cf-field">
          <label htmlFor="cf-email">Email address <span>so we can reply</span></label>
          <input id="cf-email" name="email" type="email" autoComplete="email" inputMode="email" required maxLength={254} aria-describedby="cf-email-err" {...field('email')} />
          <p className="cf-err" id="cf-email-err">{errors.email}</p>
        </div>
        <div className="cf-field">
          <label htmlFor="cf-venue">Café or restaurant <span>optional</span></label>
          <input id="cf-venue" name="venue" type="text" autoComplete="organization" maxLength={120} aria-describedby="cf-venue-err" {...field('venue')} />
          <p className="cf-err" id="cf-venue-err">{errors.venue}</p>
        </div>
        <div className="cf-field">
          <label htmlFor="cf-message">Message</label>
          <textarea id="cf-message" name="message" rows={7} required minLength={10} maxLength={5000} aria-describedby="cf-message-err cf-count" {...field('message')}></textarea>
          <p className="cf-hint" id="cf-count">{count + ' / 5000'}</p>
          <p className="cf-err" id="cf-message-err">{errors.message}</p>
        </div>
        <div className="cf-hp" aria-hidden="true">
          <label htmlFor="cf-website">Leave this empty</label>
          <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <div id="cf-turnstile" className="cf-turnstile"></div>
        <p className="cf-err" id="cf-form-err" role="alert">{formErr}</p>
        {' '}
        <button type="submit" className="cf-send" id="cf-send" disabled={off || sending}>{sending ? 'Sending…' : 'Send message'}</button>
        {' '}
        <p className="cf-small">We use what you send only to reply. See our <a href="/privacy/">privacy policy</a>. Spam protection by Cloudflare Turnstile.</p>
      </form>
      <div className="cf-done" id="cf-done" hidden={!sent} tabIndex={-1} ref={done}>
        <h2>Thanks, your message is on its way</h2>
        <p>We'll reply by email, usually within two working days.</p>
      </div>
    </>
  );
}
