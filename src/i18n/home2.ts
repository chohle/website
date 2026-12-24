import { defaultLang, type Lang } from "./config";

// Texts of the redesigned home page. Headings come in two parts: the second
// is set in a quieter grey.
export interface Home2 {
  hero: { label: string; a: string; b: string; sub: string };
  tour: { label: string; a: string; b: string; items: { title: string; body: string }[] };
  team: { label: string; a: string; b: string; body: string; cards: { title: string; body: string }[] };
  list: { label: string; a: string; b: string; rows: { title: string; body: string }[] };
}

const home2: Record<Lang, Home2> = {
  en: {
    hero: {
      label: "Open source, self-hosted, made for Switzerland",
      a: "Invoices, projects and mail.",
      b: "One place, on your own server.",
      sub: "chohle is the back office for Swiss freelancers and small companies: quotes, invoices with QR-bill, expenses, the bank and client mail. Free and open source.",
    },
    tour: {
      label: "How it works",
      a: "From the first quote",
      b: "to the paid invoice.",
      items: [
        { title: "Quotes and invoices", body: "Write a quote, convert it into an invoice with a QR-bill and send it by email. Set the due date on the draft and send it when the time comes." },
        { title: "Projects", body: "Every deal on a board, from first contact to won. The quotes, invoices and mail of a project sit together." },
        { title: "Mail", body: "Client mail lands next to the project it belongs to. Filter by customer, search, and answer from the same place." },
        { title: "Letters", body: "Some things still go by post. Write a letter from a template and get a PDF that fits a window envelope." },
        { title: "Books", body: "Expenses with receipts, bank reconciliation and a year-end export for your accountant." },
      ],
    },
    team: {
      label: "For companies",
      a: "Work alone.",
      b: "Or bring the team.",
      body: "One setting turns chohle into a workspace for a company. An admin invites people by email and decides what they may do.",
      cards: [
        { title: "Three roles", body: "Admins run everything. Members write quotes and invoices and never see the books. The accountant reads the books and changes nothing." },
        { title: "Safer sign-in", body: "Two-factor with an authenticator app, sign-in with Google or Microsoft, and a list of the devices you are signed in on." },
        { title: "History", body: "Who changed what, every sign-in and every refused attempt, kept for two years." },
      ],
    },
    list: {
      label: "Everything in it",
      a: "The whole back office.",
      b: "Nothing to bolt on.",
      rows: [
        { title: "Invoices", body: "QR-bill, MWST and PDF, in the customer's language" },
        { title: "Quotes", body: "An accepted quote becomes an invoice" },
        { title: "Expenses", body: "Receipts, categories and input VAT" },
        { title: "Bank", body: "Import statements and match payments" },
        { title: "Reminders", body: "Three levels, sent when you decide" },
        { title: "Letters", body: "Window envelopes, templates, PDF" },
        { title: "Team", body: "Admins, members and an accountant" },
        { title: "Assistant", body: "Ask your books in plain language, or connect your own over MCP" },
      ],
    },
  },
  de: {
    hero: {
      label: "Open Source, selbst gehostet, für die Schweiz gemacht",
      a: "Rechnungen, Projekte und Mail.",
      b: "An einem Ort, auf deinem Server.",
      sub: "chohle ist das Backoffice für Schweizer Selbstständige und kleine Firmen: Offerten, Rechnungen mit QR-Rechnung, Ausgaben, die Bank und Kundenmail. Kostenlos und Open Source.",
    },
    tour: {
      label: "So funktioniert es",
      a: "Von der ersten Offerte",
      b: "bis zur bezahlten Rechnung.",
      items: [
        { title: "Offerten und Rechnungen", body: "Schreibe eine Offerte, wandle sie in eine Rechnung mit QR-Rechnung um und sende sie per E-Mail. Setze das Fälligkeitsdatum im Entwurf und sende ihn, wenn es so weit ist." },
        { title: "Projekte", body: "Jeder Auftrag auf einem Board, vom ersten Kontakt bis zum Abschluss. Offerten, Rechnungen und Mails eines Projekts liegen beisammen." },
        { title: "Mail", body: "Kundenmails landen beim Projekt, zu dem sie gehören. Filtere nach Kunde, suche und antworte am selben Ort." },
        { title: "Briefe", body: "Manches geht noch per Post. Schreibe einen Brief aus einer Vorlage und erhalte ein PDF, das ins Fenstercouvert passt." },
        { title: "Buchhaltung", body: "Ausgaben mit Belegen, Bankabgleich und ein Jahresexport für deinen Treuhänder." },
      ],
    },
    team: {
      label: "Für Firmen",
      a: "Arbeite allein.",
      b: "Oder hol das Team dazu.",
      body: "Eine Einstellung macht aus chohle einen Arbeitsbereich für eine Firma. Ein Admin lädt Leute per E-Mail ein und bestimmt, was sie tun dürfen.",
      cards: [
        { title: "Drei Rollen", body: "Admins dürfen alles. Mitglieder schreiben Offerten und Rechnungen und sehen die Buchhaltung nie. Der Buchhalter liest die Buchhaltung und ändert nichts." },
        { title: "Sichere Anmeldung", body: "Zwei-Faktor mit einer Authenticator-App, Anmeldung mit Google oder Microsoft und eine Liste der Geräte, auf denen du angemeldet bist." },
        { title: "Verlauf", body: "Wer was geändert hat, jede Anmeldung und jeder abgelehnte Versuch, zwei Jahre lang." },
      ],
    },
    list: {
      label: "Alles drin",
      a: "Das ganze Backoffice.",
      b: "Nichts zum Dazukaufen.",
      rows: [
        { title: "Rechnungen", body: "QR-Rechnung, MWST und PDF, in der Sprache des Kunden" },
        { title: "Offerten", body: "Eine angenommene Offerte wird zur Rechnung" },
        { title: "Ausgaben", body: "Belege, Kategorien und Vorsteuer" },
        { title: "Bank", body: "Auszüge importieren und Zahlungen zuordnen" },
        { title: "Mahnungen", body: "Drei Stufen, gesendet, wenn du es willst" },
        { title: "Briefe", body: "Fenstercouverts, Vorlagen, PDF" },
        { title: "Team", body: "Admins, Mitglieder und ein Buchhalter" },
        { title: "Assistent", body: "Frage deine Buchhaltung in normaler Sprache oder verbinde deinen eigenen über MCP" },
      ],
    },
  },
  fr: {
    hero: {
      label: "Open source, auto-hébergé, conçu pour la Suisse",
      a: "Factures, projets et e-mails.",
      b: "Au même endroit, sur votre serveur.",
      sub: "chohle est le back-office des indépendants et des petites entreprises suisses : devis, factures avec QR-facture, dépenses, banque et e-mails clients. Gratuit et open source.",
    },
    tour: {
      label: "Comment ça marche",
      a: "Du premier devis",
      b: "à la facture payée.",
      items: [
        { title: "Devis et factures", body: "Rédigez un devis, convertissez-le en facture avec QR-facture et envoyez-la par e-mail. Fixez l'échéance sur le brouillon et envoyez-le le moment venu." },
        { title: "Projets", body: "Chaque affaire sur un tableau, du premier contact à la signature. Les devis, factures et e-mails d'un projet restent ensemble." },
        { title: "E-mails", body: "Les e-mails des clients arrivent à côté du projet concerné. Filtrez par client, cherchez et répondez au même endroit." },
        { title: "Lettres", body: "Certaines choses partent encore par la poste. Rédigez une lettre à partir d'un modèle et obtenez un PDF adapté à une enveloppe à fenêtre." },
        { title: "Comptabilité", body: "Dépenses avec justificatifs, rapprochement bancaire et un export de fin d'année pour votre fiduciaire." },
      ],
    },
    team: {
      label: "Pour les entreprises",
      a: "Travaillez seul.",
      b: "Ou avec votre équipe.",
      body: "Un seul réglage fait de chohle un espace de travail pour une entreprise. Un admin invite des personnes par e-mail et décide de ce qu'elles peuvent faire.",
      cards: [
        { title: "Trois rôles", body: "Les admins gèrent tout. Les membres rédigent devis et factures et ne voient jamais la comptabilité. Le comptable lit la comptabilité et ne modifie rien." },
        { title: "Connexion plus sûre", body: "Deux facteurs avec une application d'authentification, connexion avec Google ou Microsoft, et la liste des appareils sur lesquels vous êtes connecté." },
        { title: "Historique", body: "Qui a modifié quoi, chaque connexion et chaque tentative refusée, pendant deux ans." },
      ],
    },
    list: {
      label: "Tout est dedans",
      a: "Tout le back-office.",
      b: "Rien à ajouter.",
      rows: [
        { title: "Factures", body: "QR-facture, TVA et PDF, dans la langue du client" },
        { title: "Devis", body: "Un devis accepté devient une facture" },
        { title: "Dépenses", body: "Justificatifs, catégories et impôt préalable" },
        { title: "Banque", body: "Importer les relevés et attribuer les paiements" },
        { title: "Rappels", body: "Trois niveaux, envoyés quand vous le décidez" },
        { title: "Lettres", body: "Enveloppes à fenêtre, modèles, PDF" },
        { title: "Équipe", body: "Admins, membres et un comptable" },
        { title: "Assistant", body: "Interrogez votre comptabilité en langage courant, ou connectez le vôtre via MCP" },
      ],
    },
  },
  it: {
    hero: {
      label: "Open source, self-hosted, pensato per la Svizzera",
      a: "Fatture, progetti ed e-mail.",
      b: "In un solo posto, sul tuo server.",
      sub: "chohle è il back office per i liberi professionisti e le piccole aziende svizzere: preventivi, fatture con QR-fattura, uscite, banca ed e-mail dei clienti. Gratuito e open source.",
    },
    tour: {
      label: "Come funziona",
      a: "Dal primo preventivo",
      b: "alla fattura pagata.",
      items: [
        { title: "Preventivi e fatture", body: "Scrivi un preventivo, convertilo in una fattura con QR-fattura e inviala via e-mail. Imposta la scadenza sulla bozza e inviala quando è il momento." },
        { title: "Progetti", body: "Ogni trattativa su una bacheca, dal primo contatto alla chiusura. Preventivi, fatture ed e-mail di un progetto stanno insieme." },
        { title: "E-mail", body: "Le e-mail dei clienti arrivano accanto al progetto a cui appartengono. Filtra per cliente, cerca e rispondi dallo stesso posto." },
        { title: "Lettere", body: "Alcune cose viaggiano ancora per posta. Scrivi una lettera da un modello e ottieni un PDF adatto a una busta con finestra." },
        { title: "Contabilità", body: "Uscite con ricevute, riconciliazione bancaria e un export di fine anno per il tuo fiduciario." },
      ],
    },
    team: {
      label: "Per le aziende",
      a: "Lavora da solo.",
      b: "O porta il team.",
      body: "Una sola impostazione trasforma chohle in uno spazio di lavoro per un'azienda. Un admin invita le persone via e-mail e decide cosa possono fare.",
      cards: [
        { title: "Tre ruoli", body: "Gli admin gestiscono tutto. I membri scrivono preventivi e fatture e non vedono mai la contabilità. Il contabile legge la contabilità e non modifica nulla." },
        { title: "Accesso più sicuro", body: "Due fattori con un'app di autenticazione, accesso con Google o Microsoft e l'elenco dei dispositivi su cui hai effettuato l'accesso." },
        { title: "Cronologia", body: "Chi ha modificato cosa, ogni accesso e ogni tentativo rifiutato, per due anni." },
      ],
    },
    list: {
      label: "Dentro c'è tutto",
      a: "Tutto il back office.",
      b: "Niente da aggiungere.",
      rows: [
        { title: "Fatture", body: "QR-fattura, IVA e PDF, nella lingua del cliente" },
        { title: "Preventivi", body: "Un preventivo accettato diventa una fattura" },
        { title: "Uscite", body: "Ricevute, categorie e imposta precedente" },
        { title: "Banca", body: "Importa gli estratti e abbina i pagamenti" },
        { title: "Solleciti", body: "Tre livelli, inviati quando lo decidi tu" },
        { title: "Lettere", body: "Buste con finestra, modelli, PDF" },
        { title: "Team", body: "Admin, membri e un contabile" },
        { title: "Assistente", body: "Interroga la tua contabilità in linguaggio naturale, o collega il tuo tramite MCP" },
      ],
    },
  },
};

export function getHome2(lang: Lang): Home2 {
  return home2[lang] ?? home2[defaultLang];
}
