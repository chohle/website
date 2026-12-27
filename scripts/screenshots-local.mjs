// Screenshots of the chohle app for the website, one set per language.
//
// Runs against a throwaway chohle instance with demo data (never against a
// database someone works in: it invites users and writes letters). Captures at
// the width of a MacBook Pro's retina screen: 1512 x 945 at 2x, so every file is
// 3024 x 1890.
//
// 1. In the chohle repository: yarn build, then start a throwaway instance:
//      node .claude/skills/live-check/scripts/instance.mjs up
//    Restart its server with NUXT_ASSISTANT_ENABLED=true and
//    NUXT_PUBLIC_ASSISTANT_ENABLED=true to capture the assistant.
// 2. Here:
//      BASE_URL=<url> DB_FILE=<dir>/chohle.db CHOHLE_REPO=<path> node scripts/screenshots-local.mjs
//
// Env vars:
//   BASE_URL     the instance                    (required)
//   DB_FILE      its SQLite file, filled with demo-data.mjs   (required)
//   CHOHLE_REPO  chohle checkout, for playwright and better-sqlite3 (default ../chohle)
//   APP_USER / APP_PASS   login; the dashboard greets this name (default owner / live-check-pass-1)
//   LANGS        languages to capture            (default en,de,fr,it)
//   ONLY         shot names, comma separated
//   OUT_DIR      output folder                   (default ./public/screenshots)

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { SIGNATURE_SVG, seedHistory, seedLanguage, seedOnce, statement } from './demo-data.mjs';

const REPO = path.resolve(process.env.CHOHLE_REPO || '../chohle');
const require = createRequire(path.join(REPO, 'package.json'));
const { chromium } = require('playwright');
const Database = require('better-sqlite3');
const { buildReference } = await import(path.join(REPO, 'server/utils/qrReference.ts'));

const BASE = (process.env.BASE_URL || '').replace(/\/$/, '');
if (!BASE) throw new Error('BASE_URL is required');
const OUT = path.resolve(process.env.OUT_DIR || 'public/screenshots');
const LANGS = (process.env.LANGS || 'en,de,fr,it').split(',').map((s) => s.trim());
const ONLY = process.env.ONLY ? new Set(process.env.ONLY.split(',').map((s) => s.trim())) : null;
const APP_USER = process.env.APP_USER || 'owner';
const APP_PASS = process.env.APP_PASS || 'live-check-pass-1';
const DB_FILE = process.env.DB_FILE || '';
if (!DB_FILE) throw new Error('DB_FILE is required');
const W = 1512;
const H = 945;

// Settings tabs by position: appearance, general, mail, reminders, email,
// letters, signatures, mcp, team.
const SHOTS = [
  { name: 'dashboard', path: '/' },
  { name: 'search', path: '/', click: 'button.search', type: 'Studio' },
  { name: 'customers', path: '/customers' },
  { name: 'customer-detail', path: '/customers/4' },
  { name: 'quotes', path: '/quotes' },
  { name: 'quote-editor', path: '/quotes', open: '/quotes/' },
  { name: 'invoices', path: '/invoices' },
  { name: 'invoice-editor', path: '/invoices', open: '/invoices/', saveIdAs: 'inv' },
  { name: 'invoice-pdf', fromId: 'inv', suffix: '/print' },
  { name: 'pipeline', path: '/sales' },
  { name: 'project-detail', path: '/sales', click: '.deal-card', wait: 1500 },
  { name: 'expenses', path: '/expenses' },
  { name: 'income', path: '/income' },
  { name: 'payments', path: '/payments' },
  { name: 'categories', path: '/categories' },
  { name: 'articles', path: '/articles' },
  { name: 'banking', path: '/banking' },
  { name: 'tax-export', path: '/tax-export' },
  { name: 'triage', path: '/triage' },
  { name: 'reminders', path: '/reminders' },
  { name: 'conversations', path: '/conversations', click: '.conv-list__row', wait: 1200 },
  { name: 'letters', path: '/letters' },
  { name: 'letter-editor', letter: true },
  { name: 'reminder-letter', reminder: true },
  { name: 'activity', path: '/activity' },
  { name: 'history', path: '/audit' },
  { name: 'assistant', path: '/assistant', assistant: true },
  { name: 'settings', path: '/settings', tab: 1 },
  { name: 'email-setup', path: '/settings', tab: 2 },
  { name: 'letter-templates', path: '/settings', tab: 5 },
  { name: 'signatures', path: '/settings', tab: 6 },
  { name: 'mcp', path: '/settings', tab: 7 },
  { name: 'team', path: '/settings', tab: 8 },
  { name: 'profile', path: '/profile' },
];

// A short assistant conversation per language that ends on a pending approval,
// so the shot shows the proposal cards with Approve and Cancel.
const ASSISTANT = {
  en: {
    title: 'Add Müller Bau and invoice 8h consulting',
    ask: 'Add Müller Bau in Zürich as a customer and invoice them 8h consulting at 150.',
    reply: 'I prepared a new customer and a draft invoice. Review the proposed changes below and approve them.',
    customer: ['Müller Bau', 'Zürich, Switzerland', 'Document language: German'],
    invoice: ['Consulting: 8 h at CHF 150.00', 'MWST 8.1%', 'Total CHF 1297.20'],
  },
  de: {
    title: 'Müller Bau anlegen und 8 Std. Beratung verrechnen',
    ask: 'Füge Müller Bau in Zürich als Kunde hinzu und verrechne 8 Std. Beratung à 150.',
    reply: 'Ich habe einen neuen Kunden und eine Rechnung im Entwurf vorbereitet. Prüfe die vorgeschlagenen Änderungen unten und bestätige sie.',
    customer: ['Müller Bau', 'Zürich, Schweiz', 'Dokumentsprache: Deutsch'],
    invoice: ['Beratung: 8 Std. à CHF 150.00', 'MWST 8.1%', 'Total CHF 1297.20'],
  },
  fr: {
    title: 'Ajouter Müller Bau et facturer 8h de conseil',
    ask: 'Ajoute Müller Bau à Zurich comme client et facture-lui 8h de conseil à 150.',
    reply: "J'ai préparé un nouveau client et une facture en brouillon. Vérifiez les changements proposés ci-dessous et validez-les.",
    customer: ['Müller Bau', 'Zurich, Suisse', 'Langue du document : allemand'],
    invoice: ['Conseil : 8 h à CHF 150.00', 'TVA 8.1%', 'Total CHF 1297.20'],
  },
  it: {
    title: 'Aggiungi Müller Bau e fattura 8h di consulenza',
    ask: 'Aggiungi Müller Bau a Zurigo come cliente e fattura 8h di consulenza a 150.',
    reply: 'Ho preparato un nuovo cliente e una fattura in bozza. Controlla le modifiche proposte qui sotto e confermale.',
    customer: ['Müller Bau', 'Zurigo, Svizzera', 'Lingua del documento: tedesco'],
    invoice: ['Consulenza: 8 h a CHF 150.00', 'IVA 8.1%', 'Totale CHF 1297.20'],
  },
};

// The letter shown in the editor, written in the language being captured.
const LETTER = {
  en: { subject: 'Your maintenance contract for 2027', body: 'Dear Ms Bucher\n\nThank you for another year of working together. Your maintenance contract ends on 31 December. We would be glad to continue it on the same terms.\n\nPlease find the new contract enclosed. If we receive the signed copy by 15 January, the service continues without a gap.', closing: 'Kind regards' },
  de: { subject: 'Ihr Wartungsvertrag für 2027', body: 'Sehr geehrte Frau Bucher\n\nVielen Dank für ein weiteres Jahr der Zusammenarbeit. Ihr Wartungsvertrag läuft am 31. Dezember aus. Gerne führen wir ihn zu den gleichen Bedingungen weiter.\n\nIn der Beilage finden Sie den neuen Vertrag. Erhalten wir das unterschriebene Exemplar bis zum 15. Januar, läuft der Service ohne Unterbruch weiter.', closing: 'Freundliche Grüsse' },
  fr: { subject: 'Votre contrat de maintenance pour 2027', body: "Madame Bucher,\n\nMerci pour cette nouvelle année de collaboration. Votre contrat de maintenance prend fin le 31 décembre. Nous le poursuivrions volontiers aux mêmes conditions.\n\nVous trouverez le nouveau contrat en annexe. Si nous recevons l'exemplaire signé d'ici le 15 janvier, le service continue sans interruption.", closing: 'Meilleures salutations' },
  it: { subject: 'Il suo contratto di manutenzione per il 2027', body: 'Gentile signora Bucher,\n\nGrazie per un altro anno di collaborazione. Il suo contratto di manutenzione scade il 31 dicembre. Saremmo lieti di proseguirlo alle stesse condizioni.\n\nIn allegato trova il nuovo contratto. Se riceviamo la copia firmata entro il 15 gennaio, il servizio continua senza interruzioni.', closing: 'Cordiali saluti' },
};

const db = new Database(DB_FILE);
function seedAssistant(lang) {
  const c = ASSISTANT[lang] ?? ASSISTANT.en;
  const turns = [
    { role: 'user', content: c.ask },
    { role: 'assistant', content: c.reply, state: 'pending', proposals: [
      { kind: 'customer', mode: 'create', summary: c.customer, action: { type: 'propose_customer' } },
      { kind: 'invoice', mode: 'create', summary: c.invoice, action: { type: 'propose_invoice' } },
    ] },
  ];
  return db.prepare("INSERT INTO assistant_conversations (title, turns, created_at, updated_at, user_id) VALUES (?, ?, '2099-01-01 00:00:00', '2099-01-01 00:00:00', 1)").run(c.title, JSON.stringify(turns)).lastInsertRowid;
}
function unseedAssistant(id) {
  db.prepare('DELETE FROM assistant_conversations WHERE id = ?').run(id);
}

async function settle(page) {
  try { await page.waitForLoadState('networkidle', { timeout: 15000 }); } catch {}
  await page.waitForTimeout(900);
}
async function api(page, method, url, data) {
  const res = await page.request.fetch(BASE + url, { method, data, headers: { origin: BASE, 'x-requested-with': 'fetch' } });
  let body = null;
  try { body = await res.json(); } catch {}
  return { status: res.status(), body };
}

// A real 2x window, not an emulated one: the browser's PDF viewer (the letter
// preview) ignores an emulated pixel density and would render at half size.
const browser = await chromium.launch({
  channel: 'chromium',
  args: ['--force-device-scale-factor=2', `--window-size=${W},${H + 87}`, '--hide-scrollbars'],
});
fs.mkdirSync(OUT, { recursive: true });
const ctx = await browser.newContext({ viewport: null, locale: 'en-US' });
const page = await ctx.newPage();

await page.goto(`${BASE}/login`); await page.waitForLoadState('networkidle');
await page.locator('input').first().fill(APP_USER);
await page.locator('input[type=password]').fill(APP_PASS);
await page.locator('button[type=submit]').click();
await page.locator('.app-shell').waitFor();

// A team to show under Settings, once per instance.
{
  // An address that is already invited is refused, so a second run adds nobody.
  for (const u of [
    { name: 'Anna Keller', email: 'anna.keller@example.ch', role: 'member' },
    { name: 'Luca Bernasconi', email: 'luca.bernasconi@example.ch', role: 'member' },
    { name: 'Treuhand Meier AG', email: 'buchhaltung@treuhand-meier.example', role: 'accountant' },
  ]) await api(page, 'POST', '/api/team/users', u);
}
async function upload(url, name, mimeType, buffer) {
  const res = await page.request.post(BASE + url, { headers: { origin: BASE }, multipart: { file: { name, mimeType, buffer } } });
  if (!res.ok()) throw new Error(`${url}: HTTP ${res.status()} ${await res.text()}`);
}
const ids = seedOnce(db);
if (ids) {
  const { iban } = db.prepare('SELECT iban FROM sender WHERE id = 1').get();
  const refs = { mueller: buildReference(ids.mueller, iban), techHub: buildReference(ids.techHub, iban) };
  await upload('/api/bank/import', 'camt053-december.xml', 'application/xml', Buffer.from(statement(refs, iban)));

  const draw = await ctx.newPage();
  await draw.setContent(`<body style="margin:0;background:transparent">${SIGNATURE_SVG}`);
  await upload('/api/sender/signature', 'signature.png', 'image/png', await draw.locator('svg').screenshot({ omitBackground: true }));
  await draw.close();
  await api(page, 'POST', '/api/mcp/tokens', { name: 'Claude on my laptop', scope: 'read' });
  await api(page, 'POST', '/api/mcp/tokens', { name: 'Editor', scope: 'write' });
}
const overdue = db.prepare("SELECT id FROM invoices WHERE number = '2026-006'").get().id;
const customers = (await api(page, 'GET', '/api/customers')).body;
const customer = customers.find((c) => c.type === 'company') ?? customers[0];

for (const lang of LANGS) {
  console.log(`\n=== ${lang} ===`);
  const set = await api(page, 'PUT', '/api/locale', { locale: lang });
  if (set.status >= 400) console.error(`  ! couldn't switch to ${lang}: HTTP ${set.status}`);

  seedLanguage(db, lang);

  // One letter per language: the draft that the editor shot shows.
  const l = LETTER[lang] ?? LETTER.en;
  const made = (await api(page, 'POST', '/api/letters', { customerId: customer.id })).body;
  const cur = (await api(page, 'GET', `/api/letters/${made.id}`)).body;
  await api(page, 'PUT', `/api/letters/${made.id}`, { recipient: cur.recipient, language: lang, format: 'c5', windowSide: 'right', date: cur.letter_date, subject: l.subject, body: l.body, closing: l.closing, signature: true });
  const reminder = (await api(page, 'POST', `/api/invoices/${overdue}/remind/letter`)).body;

  const ids = {};
  for (const s of SHOTS) {
    if (ONLY && !ONLY.has(s.name)) continue;
    let seeded = null;
    try {
      if (s.assistant) seeded = seedAssistant(lang);
      if (s.name === 'history') seedHistory(db);
      const url = s.letter ? `${BASE}/letters/${made.id}` : s.reminder ? `${BASE}/letters/${reminder.id}` : s.fromId ? `${BASE}/invoices/${ids[s.fromId] || '1'}${s.suffix || ''}` : `${BASE}${s.path}`;
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await settle(page);
      if (s.open) {
        await page.locator(`main a[href^="${s.open}"], main tr[data-href^="${s.open}"], main tbody tr`).first().click({ timeout: 8000 });
        await page.waitForURL(new RegExp(`${s.open}\\d+`), { timeout: 8000 }).catch(() => {});
        await settle(page);
        if (s.saveIdAs) ids[s.saveIdAs] = page.url().match(/\/(\d+)(?:\/|$)/)?.[1] ?? '1';
      }
      if (s.tab != null) {
        await page.locator('.inner-nav .nav-item').nth(s.tab).click();
        await settle(page);
      }
      if (s.letter || s.reminder) await page.waitForTimeout(4000); // the PDF preview renders
      if (s.click) { await page.locator(s.click).first().click(); await page.waitForTimeout(s.wait ?? 600); }
      if (s.type) { await page.keyboard.type(s.type); await page.waitForTimeout(900); }
      // The address of an instance people can picture, not the one of this script.
      if (s.name === 'mcp') await page.locator('main').evaluate((main, own) => {
        const nodes = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
        while (nodes.nextNode()) nodes.currentNode.data = nodes.currentNode.data.replaceAll(own, 'https://chohle.example.ch');
        for (const f of main.querySelectorAll('input')) f.value = f.value.replaceAll(own, 'https://chohle.example.ch');
      }, BASE);
      await page.screenshot({ path: path.join(OUT, `${s.name}-${lang}.jpg`), type: 'jpeg', quality: 90 });
      console.log(`  ✓ ${s.name}`);
    } catch (e) {
      console.error(`  ✗ ${s.name}: ${e.message.split('\n')[0]}`);
    } finally {
      if (seeded) try { unseedAssistant(seeded); } catch (e) { console.error(`  ! cleanup: ${e.message}`); }
    }
  }
}

db.close();
await ctx.close();
await browser.close();
execFileSync(process.execPath, ['scripts/gen-manifest.mjs'], { stdio: 'inherit' });
console.log(`\nDone. Files written to ${OUT}`);
