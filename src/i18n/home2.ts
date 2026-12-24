import { defaultLang, type Lang } from "./config";

// Texts of the redesigned home page. Headings come in two parts: the second
// is set in a quieter grey.
export interface Home2 {
  hero: {
    label: string;
    a: string;
    b: string;
    sub: string;
    /** The small line above the headline: a tag and what is new. */
    /** The headline, line by line. "@swiss" and "@paper" are the two small tiles set between the words. */
    lines: string[][];
    note: string;
  };
  /** intro: the text beside the heading; all: the label of the link to the features page. */
  tour: { label: string; a: string; b: string; intro: string; all: string; items: { title: string; body: string }[] };
  /** What chohle connects to. items follow the order in Connections.astro. */
  connect: { label: string; a: string; b: string; sub: string; items: { title: string; body: string }[] };
  team: { label: string; a: string; b: string; body: string; cards: { title: string; body: string }[] };
  list: { label: string; a: string; b: string; rows: { title: string; body: string }[] };
  /** The three large words under the opening statement, in the order they happen. */
  flow: string[];
  /** The very large line that closes the page. */
  closing: { a: string; b: string };
}

const home2: Record<Lang, Home2> = {
  en: {
    flow: ["Quote", "Invoice", "Paid"],
    closing: { a: "Your books,", b: "your server." },
    hero: {
      lines: [["More", "@swiss", "chohle,"], ["less", "@paper", "paperwork"]],
      note: "chohle is Swiss German for money. Free and open source.",
      label: "Open source, self-hosted, made for Switzerland",
      a: "Invoices, projects and mail.",
      b: "One place, on your own server.",
      sub: "chohle is the back office for Swiss freelancers and small companies: quotes, invoices with QR-bill, expenses, the bank and client mail. Free and open source.",
    },
    tour: {
      intro: "Five parts of chohle, one after the other. There is more: reminders, bank reconciliation, the tax export, a team with roles and an assistant.",
      all: "All features",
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
    connect: {
      label: "Connections",
      a: "Works with what",
      b: "you already use.",
      sub: "Sign-in, mail, bank statements, letters and assistants. Every connection is optional and switched on by you.",
      items: [
        { title: "Sign in with Google", body: "People sign in with the Google account of your organisation instead of a password." },
        { title: "Gmail", body: "Connect a Google Workspace or personal Gmail mailbox with one click. Client mail lands next to its project." },
        { title: "Sign in with Microsoft", body: "The same with a Microsoft 365 account. Both are switched on in .env, nothing to set up in the app." },
        { title: "Outlook", body: "Connect a Microsoft 365 or personal Outlook mailbox the same way." },
        { title: "Any mailbox", body: "No Google or Microsoft account needed: IMAP and SMTP work with Proton Bridge, Fastmail, iCloud or your own server." },
        { title: "Your own assistant", body: "The MCP server lets Claude, an IDE or any MCP client read your books and draft records, with a token you create." },
        { title: "A local model", body: "The built-in assistant runs against a model you host: the bundled Ollama, LM Studio or any OpenAI-compatible endpoint." },
        { title: "Your bank", body: "Import a camt.053 statement or let a folder feed them in. Payments are matched to invoices by QR reference." },
        { title: "ePost", body: "Hand a finished letter to the letter service of Swiss Post, which prints and posts it. Work in progress." },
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
    flow: ["Offerte", "Rechnung", "Bezahlt"],
    closing: { a: "Deine Bücher,", b: "dein Server." },
    hero: {
      lines: [["Mehr", "@swiss", "chohle,"], ["weniger", "@paper", "Papierkram"]],
      note: "chohle ist Schweizerdeutsch für Geld. Kostenlos und Open Source.",
      label: "Open Source, selbst gehostet, für die Schweiz gemacht",
      a: "Rechnungen, Projekte und Mail.",
      b: "An einem Ort, auf deinem Server.",
      sub: "chohle ist das Backoffice für Schweizer Selbstständige und kleine Firmen: Offerten, Rechnungen mit QR-Rechnung, Ausgaben, die Bank und Kundenmail. Kostenlos und Open Source.",
    },
    tour: {
      intro: "Fünf Teile von chohle, einer nach dem anderen. Es gibt mehr: Mahnungen, Bankabgleich, Steuerexport, ein Team mit Rollen und einen Assistenten.",
      all: "Alle Funktionen",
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
    connect: {
      label: "Verbindungen",
      a: "Arbeitet mit dem,",
      b: "was du schon nutzt.",
      sub: "Anmeldung, Mail, Kontoauszüge, Briefe und Assistenten. Jede Verbindung ist freiwillig und wird von dir eingeschaltet.",
      items: [
        { title: "Mit Google anmelden", body: "Benutzer melden sich mit dem Google-Konto eurer Organisation an statt mit einem Passwort." },
        { title: "Gmail", body: "Verbinde ein Google-Workspace- oder privates Gmail-Postfach mit einem Klick. Kundenmails landen beim passenden Projekt." },
        { title: "Mit Microsoft anmelden", body: "Dasselbe mit einem Microsoft-365-Konto. Beides wird in der .env eingeschaltet, in der App ist nichts einzurichten." },
        { title: "Outlook", body: "Verbinde auf die gleiche Weise ein Postfach von Microsoft 365 oder ein privates Outlook-Konto." },
        { title: "Jedes Postfach", body: "Kein Google- oder Microsoft-Konto nötig: IMAP und SMTP funktionieren mit Proton Bridge, Fastmail, iCloud oder deinem eigenen Server." },
        { title: "Dein eigener Assistent", body: "Über den MCP-Server lesen Claude, eine IDE oder ein anderer MCP-Client deine Buchhaltung und entwerfen Einträge, mit einem Token, das du erstellst." },
        { title: "Ein lokales Modell", body: "Der eingebaute Assistent läuft mit einem Modell, das du selbst betreibst: dem mitgelieferten Ollama, LM Studio oder einem OpenAI-kompatiblen Endpunkt." },
        { title: "Deine Bank", body: "Importiere einen camt.053-Auszug oder lass sie über einen Ordner einlesen. Zahlungen werden über die QR-Referenz zugeordnet." },
        { title: "ePost", body: "Übergib einen fertigen Brief dem Briefdienst der Schweizerischen Post, der ihn druckt und verschickt. In Arbeit." },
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
    flow: ["Devis", "Facture", "Payé"],
    closing: { a: "Vos comptes,", b: "votre serveur." },
    hero: {
      lines: [["Plus de", "@swiss", "chohle,"], ["moins de", "@paper", "paperasse"]],
      note: "chohle veut dire « argent » en suisse allemand. Gratuit et open source.",
      label: "Open source, auto-hébergé, conçu pour la Suisse",
      a: "Factures, projets et e-mails.",
      b: "Au même endroit, sur votre serveur.",
      sub: "chohle est le back-office des indépendants et des petites entreprises suisses : devis, factures avec QR-facture, dépenses, banque et e-mails clients. Gratuit et open source.",
    },
    tour: {
      intro: "Cinq parties de chohle, l'une après l'autre. Il y en a d'autres : rappels, rapprochement bancaire, export fiscal, une équipe avec des rôles et un assistant.",
      all: "Toutes les fonctionnalités",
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
    connect: {
      label: "Connexions",
      a: "Fonctionne avec",
      b: "ce que vous utilisez déjà.",
      sub: "Connexion, e-mails, relevés bancaires, lettres et assistants. Chaque connexion est facultative et c’est vous qui l’activez.",
      items: [
        { title: "Se connecter avec Google", body: "Les utilisateurs se connectent avec le compte Google de votre organisation au lieu d’un mot de passe." },
        { title: "Gmail", body: "Reliez une boîte Google Workspace ou Gmail personnelle en un clic. Les e-mails des clients arrivent à côté de leur projet." },
        { title: "Se connecter avec Microsoft", body: "La même chose avec un compte Microsoft 365. Les deux s’activent dans le fichier .env, sans réglage dans l’application." },
        { title: "Outlook", body: "Reliez de la même façon une boîte Microsoft 365 ou un compte Outlook personnel." },
        { title: "N’importe quelle boîte", body: "Pas besoin de compte Google ou Microsoft : IMAP et SMTP fonctionnent avec Proton Bridge, Fastmail, iCloud ou votre propre serveur." },
        { title: "Votre propre assistant", body: "Avec le serveur MCP, Claude, un IDE ou tout client MCP lit votre comptabilité et prépare des enregistrements, avec un jeton que vous créez." },
        { title: "Un modèle local", body: "L’assistant intégré fonctionne avec un modèle que vous hébergez : l’Ollama fourni, LM Studio ou tout point d’accès compatible OpenAI." },
        { title: "Votre banque", body: "Importez un relevé camt.053 ou laissez un dossier les fournir. Les paiements sont associés aux factures par référence QR." },
        { title: "ePost", body: "Confiez une lettre terminée au service de courrier de la Poste suisse, qui l’imprime et l’envoie. En cours de développement." },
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
    flow: ["Preventivo", "Fattura", "Pagato"],
    closing: { a: "I tuoi conti,", b: "il tuo server." },
    hero: {
      lines: [["Più", "@swiss", "chohle,"], ["meno", "@paper", "scartoffie"]],
      note: "chohle significa «soldi» in svizzero tedesco. Gratuito e open source.",
      label: "Open source, self-hosted, pensato per la Svizzera",
      a: "Fatture, progetti ed e-mail.",
      b: "In un solo posto, sul tuo server.",
      sub: "chohle è il back office per i liberi professionisti e le piccole aziende svizzere: preventivi, fatture con QR-fattura, uscite, banca ed e-mail dei clienti. Gratuito e open source.",
    },
    tour: {
      intro: "Cinque parti di chohle, una dopo l'altra. C'è dell'altro: solleciti, riconciliazione bancaria, export fiscale, un team con ruoli e un assistente.",
      all: "Tutte le funzionalità",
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
    connect: {
      label: "Collegamenti",
      a: "Funziona con",
      b: "ciò che usi già.",
      sub: "Accesso, e-mail, estratti conto, lettere e assistenti. Ogni collegamento è facoltativo e lo attivi tu.",
      items: [
        { title: "Accedi con Google", body: "Gli utenti accedono con l’account Google della vostra organizzazione invece che con una password." },
        { title: "Gmail", body: "Collega una casella Google Workspace o Gmail personale con un clic. Le e-mail dei clienti arrivano accanto al loro progetto." },
        { title: "Accedi con Microsoft", body: "Lo stesso con un account Microsoft 365. Entrambi si attivano nel file .env, senza impostazioni nell’app." },
        { title: "Outlook", body: "Collega allo stesso modo una casella Microsoft 365 o un account Outlook personale." },
        { title: "Qualsiasi casella", body: "Non serve un account Google o Microsoft: IMAP e SMTP funzionano con Proton Bridge, Fastmail, iCloud o il tuo server." },
        { title: "Il tuo assistente", body: "Con il server MCP, Claude, un IDE o qualsiasi client MCP legge la tua contabilità e prepara le registrazioni, con un token creato da te." },
        { title: "Un modello locale", body: "L’assistente integrato funziona con un modello ospitato da te: l’Ollama incluso, LM Studio o qualsiasi endpoint compatibile con OpenAI." },
        { title: "La tua banca", body: "Importa un estratto camt.053 o lascia che una cartella li fornisca. I pagamenti vengono abbinati alle fatture tramite riferimento QR." },
        { title: "ePost", body: "Affida una lettera finita al servizio lettere della Posta svizzera, che la stampa e la spedisce. In lavorazione." },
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
