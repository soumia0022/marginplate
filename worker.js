// MarginPlate Worker: serves the static site and handles the contact form.
// Everything except /api/* is served straight from static assets (see wrangler.jsonc).
//
// Settings live in Cloudflare (Workers > marginplate > Settings > Variables and Secrets), never in this repo:
//   TURNSTILE_SITE_KEY    public Turnstile site key (shown to browsers)
//   TURNSTILE_SECRET_KEY  Turnstile secret key
//   RESEND_API_KEY        Resend API key used to send the email
//   CONTACT_TO            the inbox that receives messages (kept out of the page and the repo)

const LIMITS = { name: 100, email: 254, venue: 120, message: 5000 };
const EMAIL_RE = /^[^\s@<>()"',;:]+@[^\s@<>()"',;:]+\.[a-z]{2,}$/i;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    },
  });

export function validate(input) {
  const v = {
    name: String(input?.name ?? '').replace(/[\r\n\t]+/g, ' ').trim(),
    email: String(input?.email ?? '').trim(),
    venue: String(input?.venue ?? '').replace(/[\r\n\t]+/g, ' ').trim(),
    message: String(input?.message ?? '').replace(/\r\n/g, '\n').trim(),
  };
  const errors = {};
  if (v.name.length < 2) errors.name = 'Please tell us your name.';
  else if (v.name.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`;
  if (!v.email) errors.email = 'Please give an email address so we can reply.';
  else if (v.email.length > LIMITS.email || !EMAIL_RE.test(v.email)) errors.email = 'That email address doesn’t look right.';
  if (v.venue.length > LIMITS.venue) errors.venue = `Please keep this under ${LIMITS.venue} characters.`;
  if (v.message.length < 10) errors.message = 'Please write a little more (at least 10 characters).';
  else if (v.message.length > LIMITS.message) errors.message = `Please keep your message under ${LIMITS.message} characters.`;
  return { values: v, errors };
}

async function verifyTurnstile(token, secret, ip) {
  if (!token) return false;
  const form = new FormData();
  form.append('secret', secret);
  form.append('response', token);
  if (ip) form.append('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
  if (!r.ok) return false;
  const data = await r.json();
  return data.success === true;
}

async function handleContact(request, env) {
  if (request.method !== 'POST') return json({ ok: false, error: 'Method not allowed.' }, 405);
  if (!env.TURNSTILE_SECRET_KEY || !env.RESEND_API_KEY || !env.CONTACT_TO)
    return json({ ok: false, error: 'The contact form isn’t switched on yet. Please try again later.' }, 503);

  // Only accept posts from our own pages.
  const origin = request.headers.get('origin');
  if (origin) {
    let same = false;
    try { same = new URL(origin).host === new URL(request.url).host; } catch {}
    if (!same) return json({ ok: false, error: 'Request not allowed.' }, 403);
  }
  if (!(request.headers.get('content-type') || '').includes('application/json'))
    return json({ ok: false, error: 'Unsupported request.' }, 415);

  const raw = await request.text();
  if (raw.length > 20000) return json({ ok: false, error: 'Message too long.' }, 413);
  let body;
  try { body = JSON.parse(raw); } catch { return json({ ok: false, error: 'Unsupported request.' }, 400); }

  // Honeypot: real people never fill the hidden "website" field. Pretend it worked.
  if (String(body.website || '').trim()) return json({ ok: true });

  const { values, errors } = validate(body);
  if (Object.keys(errors).length) return json({ ok: false, errors }, 400);

  const human = await verifyTurnstile(body.turnstileToken, env.TURNSTILE_SECRET_KEY, request.headers.get('cf-connecting-ip'));
  if (!human) return json({ ok: false, error: 'We couldn’t confirm you’re not a bot. Please try the check again.' }, 403);

  const text = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Venue: ${values.venue || '(not given)'}`,
    '',
    values.message,
    '',
    '--',
    'Sent from the MarginPlate contact form. Reply to this email to answer them.',
  ].join('\n');

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM || 'MarginPlate contact form <onboarding@resend.dev>',
      to: [env.CONTACT_TO],
      reply_to: values.email,
      subject: `MarginPlate message from ${values.name}`.slice(0, 150),
      text,
    }),
  });
  if (!r.ok) {
    console.error('Resend error', r.status, await r.text());
    return json({ ok: false, error: 'Sorry, your message couldn’t be sent just now. Please try again in a few minutes.' }, 502);
  }
  return json({ ok: true });
}

// Google Search Console verification file (public/googlea6cb47d43dd5faad.html). Static assets would
// redirect *.html to the extensionless URL, and Google wants the file at its exact name with a 200,
// so the Worker serves it directly from the assets under the extensionless path.
const GOOGLE_VERIFY = '/googlea6cb47d43dd5faad.html';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;
    if (pathname === GOOGLE_VERIFY) {
      url.pathname = GOOGLE_VERIFY.slice(0, -'.html'.length);
      return env.ASSETS.fetch(new Request(url, request));
    }
    if (pathname === '/api/contact-config') return json({ siteKey: env.TURNSTILE_SITE_KEY || null });
    if (pathname === '/api/contact') return handleContact(request, env);
    if (pathname.startsWith('/api/')) return json({ ok: false, error: 'Not found.' }, 404);
    return env.ASSETS.fetch(request);
  },
};
