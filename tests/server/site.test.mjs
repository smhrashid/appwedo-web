import { request } from 'node:http';
import { beforeAll, describe, expect, test } from 'vitest';

const SITE = process.env.SITE_URL;
const MAIL = process.env.MAIL_URL;
const mailIsDown = process.env.MAIL_IS_DOWN === '1';

const VALID = {
  name: 'Test Visitor',
  phone: '+1 250 555 0199',
  email: 'visitor@example.com',
  subject: 'General inquiry',
  message: 'Hello, this is a test.\nSecond line.',
  company_website: '',
};

const get = (path) => fetch(new URL(path, SITE), { redirect: 'manual' });

/** Opens a form session, as the page does. */
async function openSession() {
  const response = await get('/api/csrf');
  const { csrf_token: token } = await response.json();
  const cookie = response.headers.getSetCookie()[0];
  return { token, cookie };
}

async function send(session, fields, token = session.token) {
  const response = await fetch(new URL('/api/contact', SITE), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token, Cookie: session.cookie.split(';')[0] },
    body: typeof fields === 'string' ? fields : JSON.stringify(fields),
  });
  return { status: response.status, body: await response.json() };
}

async function newestMail() {
  const { messages } = await (await fetch(new URL('/api/v1/messages', MAIL))).json();
  return messages[0] ? (await fetch(new URL(`/api/v1/message/${messages[0].ID}`, MAIL))).json() : null;
}

const mailCount = async () => (await (await fetch(new URL('/api/v1/messages', MAIL))).json()).total;

test.runIf(mailIsDown)('visitors are told when a message could not be sent', async () => {
  const { status, body } = await send(await openSession(), VALID);
  expect(status).toBe(502);
  expect(body).toMatchObject({ ok: false, message: expect.stringContaining('info@appwedo.com') });
});

describe.skipIf(mailIsDown)('page addresses', () => {
  test.each(['/', '/about', '/service/web-application', '/product?category=healthtech', '/asset/', '/asset/img', '/old-app/'])(
    '%s opens the app',
    async (path) => {
      let response = await get(path);
      if (response.status === 301) {
        response = await get(new URL(response.headers.get('location')).pathname);
      }
      expect(response.status).toBe(200);
      expect(await response.text()).toContain('id="root"');
    }
  );

  test('the page is always checked for a new version, and built files are kept', async () => {
    const page = await get('/');
    expect(page.headers.get('cache-control')).toBe('no-cache');
    const script = (await page.text()).match(/src="(\/assets\/[^"]+\.js)"/)[1];
    const response = await get(script);
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toContain('immutable');
  });

  test.each(['/assets/missing.js', '/asset/img/missing.png', '/wp-login.php'])('%s is not found', async (path) => {
    expect((await get(path)).status).toBe(404);
  });
});

describe.skipIf(mailIsDown)('private files', () => {
  test.each([
    '/.deploy/state.json',
    '/old-app/config.php',
    '/old-app/dump.sql',
    '/backup.zip',
    '/.env',
    '/.git/config',
    '/.htaccess',
    '/api/config.php',
  ])('%s cannot be read', async (path) => {
    const response = await get(path);
    const text = await response.text();
    expect(text).not.toContain('PRIVATE');
    expect(text).not.toContain('RewriteRule');
    expect(text).not.toContain('max_messages');
  });
});

describe.skipIf(mailIsDown)('a subdomain in a folder of the website', () => {
  const getFromSubdomain = (path) =>
    new Promise((resolve, reject) => {
      request(new URL(path, SITE), { headers: { Host: 'shop.example.test' } }, (response) => {
        let body = '';
        response.on('data', (chunk) => (body += chunk));
        response.on('end', () => resolve(body.trim()));
      })
        .on('error', reject)
        .end();
    });

  test('keeps its own start page and files', async () => {
    expect(await getFromSubdomain('/')).toBe('SUBDOMAIN');
    expect(await getFromSubdomain('/notes.txt')).toBe('NOTES');
  });
});

describe.skipIf(mailIsDown)('contact and quote forms', () => {
  let session;
  beforeAll(async () => {
    session = await openSession();
  });

  test('the session cookie is protected', () => {
    expect(session.token).toMatch(/^[0-9a-f]{64}$/);
    expect(session.cookie).toMatch(/HttpOnly/i);
    expect(session.cookie).toMatch(/SameSite=Lax/i);
  });

  test('a message arrives, and replies go to the visitor', async () => {
    expect((await send(session, VALID)).status).toBe(200);
    const mail = await newestMail();
    expect(mail.To[0].Address).toBe('info@appwedo.com');
    expect(mail.ReplyTo[0].Address).toBe('visitor@example.com');
    expect(mail.Text).toContain('Second line.');
  });

  test('Bangla text arrives unchanged', async () => {
    const fields = { ...VALID, name: 'রহিম উদ্দিন', message: 'আমাদের একটি মোবাইল অ্যাপ দরকার।' };
    expect((await send(session, fields)).status).toBe(200);
    const mail = await newestMail();
    expect(mail.Subject).toContain(fields.name);
    expect(mail.Text).toContain(fields.message);
  });

  test('extra email headers cannot be added', async () => {
    const injection = 'X\r\nBcc: other@example.com';
    expect((await send(session, { ...VALID, name: injection })).status).toBe(200);
    expect((await newestMail()).Bcc).toEqual([]);
    expect((await send(session, { ...VALID, email: `a@example.com\r\nBcc: other@example.com` })).status).toBe(422);
  });

  test('wrong, oversized and automated input is not emailed', async () => {
    const before = await mailCount();
    const wrong = await send(session, { ...VALID, name: '', email: 'bad', subject: '', message: 'short', phone: '1'.repeat(41) });
    expect(wrong.status).toBe(422);
    expect(Object.keys(wrong.body.errors).sort()).toEqual(['email', 'message', 'name', 'phone', 'subject']);
    expect((await send(session, { ...VALID, name: ['a'], message: {} })).status).toBe(422);
    expect((await send(session, 'not json')).status).toBe(400);
    expect((await send(session, 'x'.repeat(70_000))).status).toBe(413);
    expect((await send(session, { ...VALID, company_website: 'spam' })).status).toBe(200);
    expect(await mailCount()).toBe(before);
  });

  test('an expired session gets a new token that works', async () => {
    const fresh = await openSession();
    const expired = await send(fresh, VALID, 'expired');
    expect(expired.status).toBe(403);
    expect((await send(fresh, VALID, expired.body.csrf_token)).status).toBe(200);
  });

  test('only the right methods and addresses are accepted', async () => {
    expect((await get('/api/contact')).status).toBe(405);
    expect((await get('/api/other')).status).toBe(404);
  });

  // Last, because it uses up the limit.
  test('one visitor cannot flood the mailbox', async () => {
    const statuses = [];
    while (statuses.length < 11 && !statuses.includes(429)) {
      statuses.push((await send(session, VALID)).status);
    }
    expect(statuses.at(-1)).toBe(429);
  });
});
