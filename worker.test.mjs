// Run with: npm test   (Node 18+, no dependencies)
import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { validate } from './worker.js';

const ENV = {
  TURNSTILE_SITE_KEY: 'site-key', TURNSTILE_SECRET_KEY: 'secret', RESEND_API_KEY: 're_test', CONTACT_TO: 'owner@example.com',
  ASSETS: { fetch: async () => new Response('asset') },
};
const good = { name: 'Sam Baker', email: 'sam@cafe.co.uk', venue: 'Corner Café', message: 'Hello, love the checker!', turnstileToken: 'tok', website: '' };
const req = (body, headers = {}) => new Request('https://marginplate.example/api/contact', {
  method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://marginplate.example', ...headers }, body: JSON.stringify(body),
});

function mockFetch({ human = true, sendOk = true } = {}) {
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    if (String(url).includes('siteverify')) return Response.json({ success: human });
    if (String(url).includes('api.resend.com')) return sendOk ? Response.json({ id: '1' }) : new Response('nope', { status: 500 });
    throw new Error('unexpected fetch ' + url);
  };
  return calls;
}

test('validate catches bad input', () => {
  const { errors } = validate({ name: 'a', email: 'not-an-email', message: 'short' });
  assert.deepEqual(Object.keys(errors).sort(), ['email', 'message', 'name']);
  assert.deepEqual(validate(good).errors, {});
});

test('sends the email to CONTACT_TO with reply-to set to the visitor', async () => {
  const calls = mockFetch();
  const res = await worker.fetch(req(good), ENV);
  assert.equal(res.status, 200);
  const send = calls.find(c => c.url.includes('resend'));
  const body = JSON.parse(send.init.body);
  assert.deepEqual(body.to, ['owner@example.com']);
  assert.equal(body.reply_to, 'sam@cafe.co.uk');
  assert.match(body.text, /Corner Café/);
});

test('rejects a failed Turnstile check without sending', async () => {
  const calls = mockFetch({ human: false });
  const res = await worker.fetch(req(good), ENV);
  assert.equal(res.status, 403);
  assert.equal(calls.some(c => c.url.includes('resend')), false);
});

test('returns field errors for invalid input', async () => {
  mockFetch();
  const res = await worker.fetch(req({ ...good, email: 'bad' }), ENV);
  assert.equal(res.status, 400);
  assert.ok((await res.json()).errors.email);
});

test('honeypot submissions are dropped silently', async () => {
  const calls = mockFetch();
  const res = await worker.fetch(req({ ...good, website: 'http://spam' }), ENV);
  assert.equal(res.status, 200);
  assert.equal(calls.length, 0);
});

test('blocks other origins, GETs and missing config', async () => {
  mockFetch();
  assert.equal((await worker.fetch(req(good, { origin: 'https://evil.example' }), ENV)).status, 403);
  assert.equal((await worker.fetch(new Request('https://marginplate.example/api/contact'), ENV)).status, 405);
  assert.equal((await worker.fetch(req(good), { ...ENV, RESEND_API_KEY: '' })).status, 503);
});

test('config exposes only the public site key, never the inbox', async () => {
  const res = await worker.fetch(new Request('https://marginplate.example/api/contact-config'), ENV);
  const text = await res.text();
  assert.equal(JSON.parse(text).siteKey, 'site-key');
  assert.equal(text.includes('owner@example.com'), false);
});

test('send failure gives a friendly 502', async () => {
  mockFetch({ sendOk: false });
  const orig = console.error; console.error = () => {};
  const res = await worker.fetch(req(good), ENV);
  console.error = orig;
  assert.equal(res.status, 502);
});

test('other paths fall through to static assets', async () => {
  const res = await worker.fetch(new Request('https://marginplate.example/guides/'), ENV);
  assert.equal(await res.text(), 'asset');
});

test('Google verification file is served at its exact .html name via the assets', async () => {
  let asked = null;
  const env = { ASSETS: { fetch: async (req) => { asked = new URL(req.url).pathname; return new Response('google-site-verification: googlea6cb47d43dd5faad.html'); } } };
  const res = await worker.fetch(new Request('https://example.com/googlea6cb47d43dd5faad.html'), env);
  assert.equal(res.status, 200);
  assert.equal(asked, '/googlea6cb47d43dd5faad');
  assert.equal(await res.text(), 'google-site-verification: googlea6cb47d43dd5faad.html');
});
