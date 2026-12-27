// Fills a throwaway chohle instance (the live-check demo data) with what the
// screens on the website should show: overdue invoices, a bank statement, mail
// that waits, letters, templates and a history. Used by screenshots-local.mjs.
// All names and addresses are made up.

const DAY = 86_400_000;
const day = (offset) => new Date(Date.now() + offset * DAY).toISOString().slice(0, 10);
const at = (offset, time) => `${day(offset)} ${time}`;
const html = (text) => text.split('\n\n').map((p) => `<p>${p.replaceAll('\n', '<br>')}</p>`).join('');

/** What does not depend on the language. Runs once per instance. */
export function seedOnce(db) {
  if (db.prepare("SELECT 1 FROM invoices WHERE number = '2026-006'").get()) return null;
  db.prepare("UPDATE invoices SET paid_at = date(due_date, '-4 days') WHERE status = 'paid' AND paid_at IS NULL").run();

  const invoice = db.prepare(
    `INSERT INTO invoices (customer_id, project_id, number, title, status, issue_date, due_date) VALUES (?, ?, ?, ?, 'sent', ?, ?)`
  );
  const item = db.prepare(
    `INSERT INTO invoice_items (invoice_id, article_id, description, quantity, unit, unit_price_rappen, discount_percent, mwst_percent, position) VALUES (?, NULL, ?, ?, ?, ?, 0, 8.1, 0)`
  );
  const add = (customer, project, number, title, issued, due, what, quantity, unit, price) => {
    const id = Number(invoice.run(customer, project, number, title, day(issued), day(due)).lastInsertRowid);
    item.run(id, what, quantity, unit, price);
    return id;
  };
  const techHub = add(5, 1, '2026-006', 'Webshop concept', -42, -12, 'Workshop and concept', 16, 'Hours', 15000);
  const cafe = add(2, 7, '2026-007', 'Consulting Q4', -39, -25, 'Consulting', 9, 'Hours', 15000);
  add(6, 2, '2026-008', 'Logo & CI, deposit', -33, -3, 'Deposit', 1, 'Flat rate', 80000);
  const mueller = add(1, 5, '2026-009', 'Maintenance contract 2026 (Q4)', -24, 6, 'Maintenance', 1, 'Flat rate', 302500);
  db.prepare('INSERT INTO invoice_reminders (invoice_id, level, sent_at, subject, body) VALUES (?, 1, ?, ?, ?)').run(
    cafe, at(-17, '08:12:00'), 'Zahlungserinnerung Rechnung 2026-007', ''
  );

  const mail = db.prepare(
    `INSERT INTO project_emails (project_id, direction, from_address, to_address, subject, body_html, body_text, sent_at, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const say = (project, out, who, subject, text, when) =>
    mail.run(project, out ? 'outbound' : 'inbound', out ? 'hello@chohle.ch' : who, out ? who : null, subject, out ? html(text) : '', text, when, when);
  say(6, false, 'luca@studionord.ch', 'Website relaunch: texts for the start page', 'Hi\n\nThe texts for the start page are ready. Shall we go through them on Thursday?\n\nLuca', at(-3, '09:41:00'));
  say(6, true, 'luca@studionord.ch', 'Re: Website relaunch: texts for the start page', 'Hi Luca\n\nThursday at 10 works well. I will bring the first drafts of the pages.\n\nBest,\nchohle', at(-3, '11:05:00'));
  say(3, false, 'sandra@cafezentral.ch', 'Table booking for spring', 'Good morning\n\nCould the booking system go live before Easter? We open the terrace then.\n\nSandra Bucher', at(-5, '16:20:00'));
  return { techHub, cafe, mueller };
}

/** The bank statement: one payment that matches, two to confirm, one unknown. */
export function statement(ref, iban) {
  const entry = (amount, date, name, reference, id) => `<Ntry><Amt Ccy="CHF">${amount}</Amt><CdtDbtInd>CRDT</CdtDbtInd><BookgDt><Dt>${date}</Dt></BookgDt><ValDt><Dt>${date}</Dt></ValDt><AcctSvcrRef>${id}</AcctSvcrRef><NtryDtls><TxDtls><Refs><EndToEndId>${id}</EndToEndId></Refs>${reference ? `<RmtInf><Strd><CdtrRefInf><Ref>${reference}</Ref></CdtrRefInf></Strd></RmtInf>` : ''}<RltdPties><Dbtr><Nm>${name}</Nm></Dbtr></RltdPties></TxDtls></NtryDtls></Ntry>`;
  return `<?xml version="1.0" encoding="UTF-8"?><Document xmlns="urn:iso:std:iso:20022:tech:xsd:camt.053.001.04"><BkToCstmrStmt><GrpHdr><MsgId>M1</MsgId><CreDtTm>${day(0)}T03:00:00</CreDtTm></GrpHdr><Stmt><Id>S1</Id><Acct><Id><IBAN>${iban.replaceAll(' ', '')}</IBAN></Id><Ccy>CHF</Ccy></Acct><FrToDt><FrDtTm>${day(-26)}T00:00:00</FrDtTm><ToDtTm>${day(-1)}T23:59:59</ToDtTm></FrToDt>${[
    entry('3270.03', day(-2), 'Müller Bau AG', ref.mueller, 'A1'),
    entry('5837.40', day(-3), 'Studio Nord GmbH', '', 'A2'),
    entry('2500.00', day(-4), 'Tech Hub AG', ref.techHub, 'A3'),
    entry('180.00', day(-6), 'Verein Quartierfest', '', 'A4'),
  ].join('')}</Stmt></BkToCstmrStmt></Document>`;
}

/** A signature as a picture, drawn as strokes so that no real one is needed. */
export const SIGNATURE_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="520" height="170" viewBox="0 0 520 170" fill="none" stroke="#14213d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M92 48C70 22 26 52 24 96c-2 36 34 44 62 12 16-18 28-58 38-92-8 40-18 84-22 112 8-30 22-50 36-48 14 3 0 34 8 44 10 10 26-10 32-26 6-16 26-26 34-12 8 18-10 38-26 34-14-4-10-34 12-42 24-8 36 6 46 4-4 14-8 32 0 40 12 6 26-20 34-44l20-66c-10 40-22 78-22 100 2 16 18 8 28-8 8-12 14-26 26-28 14-2 12 16-2 22-10 4-18 4-22 2 2 18 20 20 38 10 26-14 52-22 96-26"/><path d="M60 150c120-20 260-26 400-18" stroke-width="3.5"/></svg>';

const TEXT = {
  en: {
    templates: [
      ['Contract renewal', 'Your contract for the new year', 'Dear {contact}\n\nYour contract ends on 31 December. We would be glad to continue it on the same terms.\n\nPlease return the signed copy by 15 January.', 'Kind regards'],
      ['Change of address', 'We are moving', 'Dear {contact}\n\nFrom 1 February you will find us at our new address.', 'Kind regards'],
      ['Thank you', 'Thank you for your trust', 'Dear {contact}\n\nThank you for another year of working together.', 'Kind regards'],
    ],
    letters: ['Thank you for your trust', 'Offer for the terrace menu', 'Handover of the documents'],
    reminder: ['Payment reminder, invoice {number}', '<p>Dear {customer}</p><p>You may have missed it: our invoice {number} of {issued} for CHF {amount} has been due since {due}.</p><p>Please transfer the amount in the next few days. If you have already paid, please ignore this letter.</p><p>Kind regards<br>{sender}</p>'],
    triage: [
      ['Question about your hosting', 'Hello\n\nWe are looking for someone to host our website in Switzerland. Do you offer that, and what does it cost per year?'],
      ['Re: Maintenance contract 2026', 'Hello\n\nThe signed contract is attached. Please send future invoices to this address.'],
      ['Minutes of the meeting', 'Hello\n\nHere are the minutes of Tuesday with the three open points.'],
    ],
    signature: 'Kind regards',
  },
  de: {
    templates: [
      ['Vertragsverlängerung', 'Ihr Vertrag für das neue Jahr', 'Guten Tag {contact}\n\nIhr Vertrag läuft am 31. Dezember aus. Gerne führen wir ihn zu den gleichen Bedingungen weiter.\n\nBitte senden Sie uns das unterschriebene Exemplar bis zum 15. Januar.', 'Freundliche Grüsse'],
      ['Adressänderung', 'Wir ziehen um', 'Guten Tag {contact}\n\nAb dem 1. Februar finden Sie uns an unserer neuen Adresse.', 'Freundliche Grüsse'],
      ['Dankesbrief', 'Danke für Ihr Vertrauen', 'Guten Tag {contact}\n\nVielen Dank für ein weiteres Jahr der Zusammenarbeit.', 'Freundliche Grüsse'],
    ],
    letters: ['Danke für Ihr Vertrauen', 'Offerte für die Terrassenkarte', 'Übergabe der Unterlagen'],
    reminder: ['Zahlungserinnerung Rechnung {number}', '<p>Guten Tag {customer}</p><p>Vermutlich ist es Ihnen entgangen: Unsere Rechnung {number} vom {issued} über CHF {amount} ist seit dem {due} fällig.</p><p>Bitte überweisen Sie den Betrag in den nächsten Tagen. Haben Sie bereits bezahlt, ist dieses Schreiben gegenstandslos.</p><p>Freundliche Grüsse<br>{sender}</p>'],
    triage: [
      ['Frage zu Ihrem Hosting', 'Guten Tag\n\nWir suchen jemanden, der unsere Website in der Schweiz hostet. Bieten Sie das an, und was kostet es pro Jahr?'],
      ['Re: Wartungsvertrag 2026', 'Guten Tag\n\nIm Anhang finden Sie den unterschriebenen Vertrag. Bitte senden Sie künftige Rechnungen an diese Adresse.'],
      ['Protokoll der Sitzung', 'Guten Tag\n\nHier ist das Protokoll vom Dienstag mit den drei offenen Punkten.'],
    ],
    signature: 'Freundliche Grüsse',
  },
  fr: {
    templates: [
      ['Renouvellement du contrat', 'Votre contrat pour la nouvelle année', 'Bonjour {contact},\n\nVotre contrat prend fin le 31 décembre. Nous le poursuivrions volontiers aux mêmes conditions.\n\nMerci de nous renvoyer l’exemplaire signé d’ici le 15 janvier.', 'Meilleures salutations'],
      ['Changement d’adresse', 'Nous déménageons', 'Bonjour {contact},\n\nDès le 1er février, vous nous trouverez à notre nouvelle adresse.', 'Meilleures salutations'],
      ['Remerciements', 'Merci de votre confiance', 'Bonjour {contact},\n\nMerci pour cette nouvelle année de collaboration.', 'Meilleures salutations'],
    ],
    letters: ['Merci de votre confiance', 'Devis pour la carte de la terrasse', 'Remise des documents'],
    reminder: ['Rappel de paiement, facture {number}', '<p>Bonjour {customer},</p><p>Cela vous a peut-être échappé : notre facture {number} du {issued} de CHF {amount} est échue depuis le {due}.</p><p>Merci de verser ce montant dans les prochains jours. Si vous avez déjà payé, veuillez ignorer cette lettre.</p><p>Meilleures salutations<br>{sender}</p>'],
    triage: [
      ['Question sur votre hébergement', 'Bonjour,\n\nNous cherchons quelqu’un pour héberger notre site en Suisse. Le proposez-vous, et combien cela coûte-t-il par an ?'],
      ['Re: Contrat de maintenance 2026', 'Bonjour,\n\nVous trouverez le contrat signé en annexe. Merci d’envoyer les prochaines factures à cette adresse.'],
      ['Procès-verbal de la séance', 'Bonjour,\n\nVoici le procès-verbal de mardi avec les trois points ouverts.'],
    ],
    signature: 'Meilleures salutations',
  },
  it: {
    templates: [
      ['Rinnovo del contratto', 'Il suo contratto per il nuovo anno', 'Buongiorno {contact},\n\nIl suo contratto scade il 31 dicembre. Saremmo lieti di proseguirlo alle stesse condizioni.\n\nLa preghiamo di inviarci la copia firmata entro il 15 gennaio.', 'Cordiali saluti'],
      ['Cambio di indirizzo', 'Ci trasferiamo', 'Buongiorno {contact},\n\ndal 1° febbraio ci troverà al nostro nuovo indirizzo.', 'Cordiali saluti'],
      ['Ringraziamento', 'Grazie per la fiducia', 'Buongiorno {contact},\n\ngrazie per un altro anno di collaborazione.', 'Cordiali saluti'],
    ],
    letters: ['Grazie per la fiducia', 'Offerta per il menu della terrazza', 'Consegna dei documenti'],
    reminder: ['Sollecito di pagamento, fattura {number}', '<p>Buongiorno {customer},</p><p>forse le è sfuggito: la nostra fattura {number} del {issued} di CHF {amount} è scaduta dal {due}.</p><p>La preghiamo di versare l’importo nei prossimi giorni. Se ha già pagato, ignori questa lettera.</p><p>Cordiali saluti<br>{sender}</p>'],
    triage: [
      ['Domanda sul vostro hosting', 'Buongiorno,\n\ncerchiamo qualcuno che ospiti il nostro sito in Svizzera. Lo offrite, e quanto costa all’anno?'],
      ['Re: Contratto di manutenzione 2026', 'Buongiorno,\n\nin allegato trova il contratto firmato. La preghiamo di inviare le prossime fatture a questo indirizzo.'],
      ['Verbale della riunione', 'Buongiorno,\n\necco il verbale di martedì con i tre punti aperti.'],
    ],
    signature: 'Cordiali saluti',
  },
};

/** What the screens show in the language being captured. Replaces the last one's. */
export function seedLanguage(db, lang) {
  const t = TEXT[lang] ?? TEXT.en;
  db.transaction(() => {
    for (const table of ['letters', 'letter_templates', 'inbound_triage', 'signatures', 'audit_log']) db.prepare(`DELETE FROM ${table}`).run();
    db.prepare('UPDATE sender SET reminder1_subject = ?, reminder1_body = ? WHERE id = 1').run(...t.reminder);
    db.prepare('UPDATE customers SET language = ? WHERE id = 5').run(lang);

    for (const row of t.templates) db.prepare('INSERT INTO letter_templates (name, subject, body, closing) VALUES (?, ?, ?, ?)').run(...row);
    db.prepare('INSERT INTO signatures (name, content_html, is_default) VALUES (?, ?, 1)').run('chohle GmbH', `<p>${t.signature}</p><p><strong>chohle GmbH</strong><br>Bahnhofstrasse 12, 6003 Luzern<br>+41 41 555 12 34 · chohle.ch</p>`);

    const letter = db.prepare(
      `INSERT INTO letters (customer_id, recipient, language, letter_date, subject, body, closing, status, finalized_at, created_by) VALUES (?, ?, ?, ?, ?, '', ?, 'final', ?, 1)`
    );
    [[4, -9], [2, -16], [1, -31]].forEach(([customer, ago], i) => letter.run(customer, '', lang, day(ago), t.letters[i], t.signature, at(ago, '14:02:00')));

    const waiting = db.prepare(
      `INSERT INTO inbound_triage (message_id, from_address, to_address, subject, body_text, sent_at, suggested_customer_id, suggested_project_id) VALUES (?, ?, 'hello@chohle.ch', ?, ?, ?, ?, ?)`
    );
    [['info@velowerkstatt.example', null, null, -1, '15:12:00'], ['buchhaltung@muellerbau.ch', 1, 5, -2, '10:34:00'], ['mira@techhub.ch', 5, null, -4, '08:55:00']].forEach(
      ([from, customer, project, ago, time], i) => waiting.run(`<demo-${lang}-${i}@example>`, from, t.triage[i][0], t.triage[i][1], at(ago, time), customer, project)
    );
  })();
}

/** A history with several people, in place of the requests of this script. */
export function seedHistory(db) {
  const anna = db.prepare("SELECT id FROM users WHERE name = 'Anna Keller'").get()?.id ?? null;
  const add = db.prepare('INSERT INTO audit_log (at, user_id, actor, action, target, status, ip) VALUES (?, ?, ?, ?, ?, ?, ?)');
  db.transaction(() => {
    db.prepare('DELETE FROM audit_log').run();
    const office = '192.0.2.14', home = '198.51.100.23';
    for (const [ago, time, who, action, target, status, ip] of [
      [-3, '07:58:12', 'chohle', 'auth.login', 'Safari on macOS', 200, office],
      [-3, '08:20:41', 'chohle', 'POST /api/bank/import', '/api/bank/import', 200, office],
      [-3, '09:02:10', 'Anna Keller', 'auth.login', 'Chrome on Windows', 200, home],
      [-3, '09:15:33', 'Anna Keller', 'POST /api/quotes', '/api/quotes/3', 200, home],
      [-3, '10:44:05', 'Anna Keller', 'POST /api/quotes/:id/send', '/api/quotes/3/send', 200, home],
      [-2, '08:06:27', 'chohle', 'PUT /api/sender', '/api/sender', 200, office],
      [-2, '08:31:50', 'chohle', 'POST /api/invoices/:id/remind', '/api/invoices/9/remind', 200, office],
      [-2, '13:27:19', 'Anna Keller', 'POST /api/customers', '/api/customers/6', 200, home],
      [-2, '13:40:02', 'Anna Keller', 'PUT /api/sender', '/api/sender', 403, home],
      [-1, '08:12:44', 'chohle', 'POST /api/letters/:id/finalize', '/api/letters/3/finalize', 200, office],
      [-1, '09:30:08', 'chohle', 'POST /api/auth/2fa/enable', '/api/auth/2fa/enable', 200, office],
      [-1, '10:05:56', 'Anna Keller', 'POST /api/invoices/:id/send', '/api/invoices/4/send', 200, home],
      [-1, '16:48:30', 'Anna Keller', 'PUT /api/projects/:id', '/api/projects/4', 200, home],
    ]) add.run(at(ago, time), who === 'chohle' ? 1 : anna, who, action, target, status, ip);
  })();
}
