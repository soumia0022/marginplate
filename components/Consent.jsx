import { useEffect, useRef, useState } from 'react';

/* Privacy banner and cookieless analytics.
   Analytics is Cloudflare Web Analytics. It sets no cookies and stores nothing on the device,
   and we still only load it if the visitor says yes.
   The token is public by design: it only lets a page send page-view counts. It is not a secret. */
const CF_ANALYTICS_TOKEN = '6ce02e8a0951406291e232451dcbbf4e';
const KEY = 'marginplate-privacy-choice'; // 'yes' | 'no'
const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
const set = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} };

function loadAnalytics() {
  if (!CF_ANALYTICS_TOKEN || document.getElementById('cf-beacon')) return;
  const s = document.createElement('script');
  s.id = 'cf-beacon'; s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: CF_ANALYTICS_TOKEN, spa: false }));
  document.head.appendChild(s);
}

export default function Consent() {
  const [open, setOpen] = useState(false);
  const focusNext = useRef(false);
  const box = useRef(null);

  useEffect(() => {
    const c = get();
    if (c === 'yes') loadAnalytics();
    else if (c !== 'no') setOpen(true);
    // "Privacy choices" in the footer forgets the answer and asks again.
    const onClick = (e) => {
      const b = e.target.closest && e.target.closest('[data-privacy-settings]');
      if (!b) return;
      e.preventDefault();
      try { localStorage.removeItem(KEY); } catch (err) {}
      focusNext.current = true;
      setOpen(true);
      const f = box.current && box.current.querySelector('button');
      if (f) { f.focus(); focusNext.current = false; }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (open && focusNext.current && box.current) {
      focusNext.current = false;
      box.current.querySelector('button').focus();
    }
  }, [open]);

  if (!open) return null;
  const answer = (v) => {
    set(v);
    if (v === 'yes') loadAnalytics();
    setOpen(false);
  };
  return (
    <section id="consent" className="consent" aria-label="Privacy choices" ref={box}>
      <h2>No tracking cookies here</h2>
      <p>Your menu is saved only in this browser. With your OK we also count page visits using Cloudflare Web Analytics, which sets no cookies and doesn’t identify you. <a href="/privacy/">Privacy policy</a></p>
      <div className="row">
        <button type="button" className="yes" data-v="yes" onClick={() => answer('yes')}>OK, count my visit</button>
        <button type="button" data-v="no" onClick={() => answer('no')}>No thanks</button>
      </div>
    </section>
  );
}
