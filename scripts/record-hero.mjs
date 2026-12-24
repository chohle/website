// Records the video that plays behind the hero of the home page: a short walk
// through the app that ends where it starts, so it can loop.
//
// Every frame is a screenshot taken after the pointer has been put where that
// frame needs it, thirty to the second. The video therefore never stutters,
// however long the browser takes over a frame, and a page that loads is simply
// not filmed until it is there.
//
//   BASE_URL=http://127.0.0.1:61771 LANG_CODE=en OUT_DIR=/tmp/hero-en node scripts/record-hero.mjs
//   ffmpeg -framerate 30 -i /tmp/hero-en/f%05d.jpg -vf "scale=1920:-2:flags=lanczos" \
//     -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart -an public/video/hero-en.mp4
//
// Environment:
//   BASE_URL              a throwaway instance with demo data (required)
//   LANG_CODE             en, de, fr or it (default en)
//   OUT_DIR               where the frames go (required)
//   CHOHLE_REPO           the chohle checkout whose Playwright is used (default ../chohle)
//   APP_USER / APP_PASS   login (default owner / live-check-pass-1)
import { createRequire } from 'node:module';
import { mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE_URL;
const OUT = process.env.OUT_DIR;
if (!BASE || !OUT) { console.error('BASE_URL and OUT_DIR are required'); process.exit(1); }
const LANG = process.env.LANG_CODE || 'en';
const REPO = path.resolve(process.env.CHOHLE_REPO || '../chohle');
const APP_USER = process.env.APP_USER || 'owner';
const APP_PASS = process.env.APP_PASS || 'live-check-pass-1';
const FPS = 30;
const START = { x: 760, y: 520 };

const require = createRequire(path.join(REPO, 'package.json'));
const { chromium } = require('playwright');

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, locale: 'en-US' });

// The pointer: the browser's own one is not part of a screenshot.
await context.addInitScript(() => {
  const place = () => {
    if (document.getElementById('hero-pointer') || !document.body) return;
    const el = document.createElement('div');
    el.id = 'hero-pointer';
    el.innerHTML = '<svg width="30" height="30" viewBox="0 0 24 24"><path d="M5 3l14 7.5-6 1.8-2.2 6.2z" fill="#0a0a0a" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>';
    el.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;transform-origin:4px 2px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))';
    const [x, y] = (sessionStorage.getItem('hero-pointer') || '760,520').split(',').map(Number);
    el.style.translate = `${x - 4}px ${y - 2}px`;
    document.body.appendChild(el);
    addEventListener('mousemove', (e) => {
      el.style.translate = `${e.clientX - 4}px ${e.clientY - 2}px`;
      sessionStorage.setItem('hero-pointer', `${e.clientX},${e.clientY}`);
    }, true);
    addEventListener('mousedown', () => { el.style.scale = '0.8'; }, true);
    addEventListener('mouseup', () => { el.style.scale = '1'; }, true);
  };
  if (document.body) place(); else addEventListener('DOMContentLoaded', place);
});

const page = await context.newPage();
await page.goto(`${BASE}/login`); await page.waitForLoadState('networkidle');
await page.locator('input').first().fill(APP_USER);
await page.locator('input[type=password]').fill(APP_PASS);
await page.locator('button[type=submit]').click();
await page.waitForURL((u) => !u.pathname.startsWith('/login'));
await page.evaluate(async (locale) => {
  await fetch('/api/locale', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ locale }) });
}, LANG);
await page.goto(`${BASE}/`); await page.waitForLoadState('networkidle');

// The Projects group of the sidebar starts closed. Open it before filming, so
// that the sidebar looks the same in the first frame and the last.
if (!(await page.locator('aside a[href="/sales"]').count())) {
  await page.locator('.nav-group-trigger').first().click();
  await page.waitForTimeout(500);
}

let at = { ...START };
let count = 0;
await page.mouse.move(at.x, at.y);
await page.waitForTimeout(600);

const frame = () => page.screenshot({ path: path.join(OUT, `f${String(count++).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 90 });
async function hold(ms) { for (let i = Math.round((ms / 1000) * FPS); i > 0; i--) await frame(); }
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
async function glide(x, y, ms = 800) {
  const from = { ...at }, steps = Math.max(6, Math.round((ms / 1000) * FPS));
  for (let i = 1; i <= steps; i++) {
    const e = ease(i / steps);
    await page.mouse.move(from.x + (x - from.x) * e, from.y + (y - from.y) * e);
    await frame();
  }
  at = { x, y };
}
async function point(locator, ms) {
  const box = await locator.first().boundingBox();
  if (!box) throw new Error(`not on screen: ${locator}`);
  await glide(box.x + Math.min(box.width / 2, 90), box.y + box.height / 2, ms);
}
// Press, wait unfilmed until what the click leads to is there, then go on.
async function press(locator, ms, arrived) {
  await point(locator, ms);
  await hold(130);
  await page.mouse.down(); await hold(100);
  await page.mouse.up();
  if (arrived) await arrived();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(350);
  await page.mouse.move(at.x, at.y);
}
async function scroll(dy, ms = 900) {
  const steps = Math.round((ms / 1000) * FPS);
  let done = 0;
  for (let i = 1; i <= steps; i++) {
    const to = Math.round(dy * ease(i / steps));
    await page.mouse.wheel(0, to - done); done = to;
    await page.waitForTimeout(25);
    await frame();
  }
}
const side = (href) => page.locator(`aside a[href="${href}"], nav a[href="${href}"]`).first();

// --- The walk -------------------------------------------------------------------
await hold(1300);                                                   // dashboard

await press(side('/invoices'), 900, () => page.waitForURL('**/invoices'));
await hold(900);
await press(page.locator('main tbody tr'), 750, () => page.waitForURL(/\/invoices\/\d+/));
await hold(1000);
await scroll(340); await hold(900);

await press(side('/sales'), 950, () => page.waitForURL('**/sales'));
await hold(700);
const cards = page.locator('.deal-card');
await point(cards.nth(0), 650); await hold(350);
await point(cards.nth(Math.min(2, (await cards.count()) - 1)), 750); await hold(800);

await press(side('/conversations'), 950, () => page.waitForURL('**/conversations'));
await hold(600);
await press(page.locator('.conv-list__row'), 700);
await hold(1500);

await press(side('/'), 1000, () => page.waitForURL((u) => u.pathname === '/'));
await hold(500);
await glide(START.x, START.y, 900);                                 // back where it started
await hold(300);
// --------------------------------------------------------------------------------

await browser.close();
console.log(`${count} frames, ${(count / FPS).toFixed(1)} s, in ${OUT}`);
