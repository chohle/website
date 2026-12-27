import { defaultLang, type Lang } from "./config";

export interface PricingContent {
  meta: { title: string; description: string };
  hero: { headline: string; sub: string };
  free: { name: string; who: string; price: string; note: string; install: string; team: string; points: string[] };
  cloud: { name: string; who: string; price: string; note: string; cta: string; text: string[] };
  all: { label: string; groups: { title: string; items: string[] }[] };
  email: string;
  faqsTitle: string;
  faqsIntro: string;
  faqs: { q: string; a: string }[];
}

const pricing: Partial<Record<Lang, PricingContent>> = {
  en: {
    meta: {
      title: "chohle: Pricing",
      description: "chohle is free and open source. Self-host it today. A managed Cloud is a someday-maybe, not a promise.",
    },
    hero: {
      headline: "Honest, open pricing.",
      sub: "Self-host chohle for free, forever. A managed Cloud might come one day, but right now this is a solo project built for self-hosting.",
    },
    free: {
      name: "Self-hosted",
      who: "For freelancers and companies. The same chohle, everything included.",
      price: "CHF 0",
      note: "open source, forever",
      install: "Install chohle",
      team: "Set up a team",
      points: [
        "Invoices with Swiss QR-bill",
        "Quotes and a sales pipeline",
        "Expenses and bank reconciliation",
        "Reminders by email or letter",
        "Client mail next to the project",
        "VAT and the year-end tax export",
        "Company mode with roles",
        "As many people as you like",
      ],
    },
    cloud: {
      name: "Cloud",
      who: "Hosted by me, so you need no server.",
      price: "Maybe",
      note: "one day, not a promise",
      cta: "Email me about it",
      text: [
        "Honestly, I'm not sure chohle Cloud will ever happen. To be fair, this is a solo project I build for fun, for my own use and for a friend's company.",
        "chohle is secure for what I made it for: running on your own computer, or on a server inside your company that can only be reached from your own network.",
        "Hosting other people's data is a different job, and I'd want to do it properly, through a GmbH. So treat Cloud as a someday-maybe, not a promise.",
      ],
    },
    all: {
      label: "See everything that is included",
      groups: [
        {
          title: "Sales",
          items: [
            "Invoices with Swiss QR-bill",
            "Quotes that turn into invoices",
            "Customers and an article catalog",
            "Projects and a sales pipeline",
            "Payment reminders in levels, by email or letter",
          ],
        },
        {
          title: "Books",
          items: [
            "Expenses with receipts",
            "Income, one-off and recurring",
            "Bank reconciliation from camt.053",
            "VAT and the year-end tax export",
            "Dashboard with income and expenses",
          ],
        },
        {
          title: "Mail and assistant",
          items: [
            "Client mail from IMAP, Gmail or Outlook",
            "Letters as PDF for a window envelope",
            "Assistant and MCP server for your own AI",
            "English, German, French and Italian",
          ],
        },
        {
          title: "Team and security",
          items: [
            "Company mode with admin, member and accountant",
            "Two-factor and sign-in with Google or Microsoft",
            "History of who changed what",
            "Automatic backups",
            "All exports, your data in one SQLite file",
          ],
        },
      ],
    },
    email: "emanuell@ademi.me",
    faqsTitle: "No surprises.",
    faqsIntro: "The honest answers to what people ask before they commit.",
    faqs: [
      { q: "Is chohle really free?", a: "Yes. Self-hosting is free and always will be, the whole thing is open source (MIT). No trial, no seat limits, no upsell." },
      { q: "What's the catch with self-hosting?", a: "You run chohle on your own server and handle the occasional update. It's a solo project, so expect a rough edge here and there." },
      { q: "Will there ever be a hosted Cloud?", a: "Maybe, but I can't promise it. chohle is a solo, for-fun project right now and it's built for self-hosting. A managed Cloud would need a proper company (a GmbH) behind it first. If you're interested, email me at emanuell@ademi.me and ask." },
      { q: "Can I move between self-hosted and Cloud later?", a: "Yes. Your data is yours and fully exportable, so you can migrate in either direction whenever it suits you." },
    ],
  },
  de: {
    meta: {
      title: "chohle: Preise",
      description: "chohle ist kostenlos und Open Source. Hoste es noch heute selbst. Eine verwaltete Cloud ist ein Vielleicht-irgendwann, kein Versprechen.",
    },
    hero: {
      headline: "Ehrliche, offene Preise.",
      sub: "Hoste chohle für immer kostenlos selbst. Eine verwaltete Cloud kommt vielleicht irgendwann, aber im Moment ist das ein Soloprojekt, gebaut fürs Selbsthosten.",
    },
    free: {
      name: "Self-hosted",
      who: "Für Selbstständige und Firmen. Dasselbe chohle, alles dabei.",
      price: "CHF 0",
      note: "Open Source, für immer",
      install: "chohle installieren",
      team: "Team einrichten",
      points: [
        "Rechnungen mit QR-Rechnung",
        "Offerten und Verkaufspipeline",
        "Ausgaben und Bankabgleich",
        "Mahnungen per E-Mail oder Brief",
        "Kundenmail direkt beim Projekt",
        "MWST und Steuerexport",
        "Firmenmodus mit Rollen",
        "So viele Leute, wie du willst",
      ],
    },
    cloud: {
      name: "Cloud",
      who: "Von mir gehostet, du brauchst keinen Server.",
      price: "Vielleicht",
      note: "irgendwann, kein Versprechen",
      cta: "Schreib mir dazu",
      text: [
        "Ehrlich gesagt weiss ich nicht, ob chohle Cloud je kommt. Um fair zu sein: Das ist ein Soloprojekt, das ich zum Spass baue, für mich selbst und für die Firma eines Freundes.",
        "chohle ist sicher für das, wofür ich es gemacht habe: auf deinem eigenen Computer oder auf einem Server in deiner Firma, der nur aus dem eigenen Netzwerk erreichbar ist.",
        "Fremde Daten zu hosten ist etwas anderes, und das würde ich richtig machen wollen, über eine GmbH. Sieh die Cloud also als Vielleicht-irgendwann, nicht als Versprechen.",
      ],
    },
    all: {
      label: "Alles ansehen, was dabei ist",
      groups: [
        {
          title: "Verkauf",
          items: [
            "Rechnungen mit Schweizer QR-Rechnung",
            "Offerten, die zu Rechnungen werden",
            "Kunden und ein Artikelkatalog",
            "Projekte und eine Verkaufspipeline",
            "Mahnungen in Stufen, per E-Mail oder Brief",
          ],
        },
        {
          title: "Buchhaltung",
          items: [
            "Ausgaben mit Belegen",
            "Einnahmen, einmalig und wiederkehrend",
            "Bankabgleich aus camt.053",
            "MWST und der Steuerexport zum Jahresende",
            "Dashboard mit Einnahmen und Ausgaben",
          ],
        },
        {
          title: "Mail und Assistent",
          items: [
            "Kundenmail aus IMAP, Gmail oder Outlook",
            "Briefe als PDF für das Fenstercouvert",
            "Assistent und MCP-Server für deine eigene KI",
            "Deutsch, Englisch, Französisch und Italienisch",
          ],
        },
        {
          title: "Team und Sicherheit",
          items: [
            "Firmenmodus mit Admin, Mitglied und Buchhaltung",
            "Zwei-Faktor und Anmeldung mit Google oder Microsoft",
            "Verlauf, wer was geändert hat",
            "Automatische Backups",
            "Alle Exporte, deine Daten in einer SQLite-Datei",
          ],
        },
      ],
    },
    email: "emanuell@ademi.me",
    faqsTitle: "Keine Überraschungen.",
    faqsIntro: "Die ehrlichen Antworten auf das, was Leute fragen, bevor sie sich entscheiden.",
    faqs: [
      { q: "Ist chohle wirklich kostenlos?", a: "Ja. Self-Hosting ist kostenlos und bleibt es auch, das Ganze ist Open Source (MIT). Keine Testphase, keine Platzbeschränkung, kein Upselling." },
      { q: "Wo ist der Haken beim Self-Hosting?", a: "Du betreibst chohle auf deinem eigenen Server und kümmerst dich um das gelegentliche Update. Es ist ein Soloprojekt, rechne also mit der einen oder anderen Ecke." },
      { q: "Wird es je eine gehostete Cloud geben?", a: "Vielleicht, aber versprechen kann ich es nicht. chohle ist gerade ein Solo-Spassprojekt und fürs Selbsthosten gebaut. Eine verwaltete Cloud bräuchte zuerst eine richtige Firma (eine GmbH) dahinter. Wenn es dich interessiert, schreib mir an emanuell@ademi.me." },
      { q: "Kann ich später zwischen Self-hosted und Cloud wechseln?", a: "Ja. Deine Daten gehören dir und lassen sich vollständig exportieren, du kannst also jederzeit in beide Richtungen migrieren." },
    ],
  },
  fr: {
    meta: {
      title: "chohle: Tarifs",
      description: "chohle est gratuit et open source. Auto-hébergez-le dès aujourd'hui. Un Cloud managé est un peut-être un jour, pas une promesse.",
    },
    hero: {
      headline: "Des tarifs honnêtes et ouverts.",
      sub: "Auto-hébergez chohle gratuitement, pour toujours. Un Cloud managé viendra peut-être un jour, mais pour l'instant c'est un projet solo conçu pour l'auto-hébergement.",
    },
    free: {
      name: "Auto-hébergé",
      who: "Pour les indépendants et les entreprises. Le même chohle, tout est inclus.",
      price: "CHF 0",
      note: "open source, pour toujours",
      install: "Installer chohle",
      team: "Configurer une équipe",
      points: [
        "Factures avec QR-facture",
        "Devis et pipeline de ventes",
        "Dépenses et rapprochement bancaire",
        "Relances par e-mail ou par lettre",
        "E-mails clients à côté du projet",
        "TVA et export fiscal annuel",
        "Mode entreprise avec rôles",
        "Autant de personnes que vous voulez",
      ],
    },
    cloud: {
      name: "Cloud",
      who: "Hébergé par moi, sans serveur à gérer.",
      price: "Peut-être",
      note: "un jour, sans promesse",
      cta: "M'écrire à ce sujet",
      text: [
        "Honnêtement, je ne sais pas si chohle Cloud verra le jour. Pour être franc, c'est un projet solo que je construis pour le plaisir, pour mon propre usage et pour l'entreprise d'un ami.",
        "chohle est sûr pour ce à quoi je le destine : tourner sur votre propre ordinateur, ou sur un serveur dans votre entreprise, accessible uniquement depuis votre réseau.",
        "Héberger les données d'autres personnes est un autre métier, et je voudrais le faire correctement, avec une GmbH. Voyez donc le Cloud comme un peut-être un jour, pas comme une promesse.",
      ],
    },
    all: {
      label: "Voir tout ce qui est inclus",
      groups: [
        {
          title: "Ventes",
          items: [
            "Factures avec QR-facture suisse",
            "Devis qui deviennent des factures",
            "Clients et un catalogue d'articles",
            "Projets et un pipeline de vente",
            "Rappels de paiement par niveaux, par e-mail ou lettre",
          ],
        },
        {
          title: "Comptabilité",
          items: [
            "Dépenses avec justificatifs",
            "Revenus, uniques et récurrents",
            "Rapprochement bancaire depuis camt.053",
            "TVA et l'export fiscal de fin d'année",
            "Tableau de bord des revenus et dépenses",
          ],
        },
        {
          title: "E-mail et assistant",
          items: [
            "Courrier client depuis IMAP, Gmail ou Outlook",
            "Lettres en PDF pour enveloppe à fenêtre",
            "Assistant et serveur MCP pour votre propre IA",
            "Français, allemand, anglais et italien",
          ],
        },
        {
          title: "Équipe et sécurité",
          items: [
            "Mode entreprise avec admin, membre et comptable",
            "Double authentification et connexion Google ou Microsoft",
            "Historique de qui a modifié quoi",
            "Sauvegardes automatiques",
            "Tous les exports, vos données dans un fichier SQLite",
          ],
        },
      ],
    },
    email: "emanuell@ademi.me",
    faqsTitle: "Aucune surprise.",
    faqsIntro: "Les réponses honnêtes aux questions que l'on se pose avant de se lancer.",
    faqs: [
      { q: "chohle est-il vraiment gratuit ?", a: "Oui. L'auto-hébergement est gratuit et le restera, le tout est open source (MIT). Pas d'essai, pas de limite de sièges, pas de vente incitative." },
      { q: "Quel est le piège avec l'auto-hébergement ?", a: "Vous faites tourner chohle sur votre propre serveur et gérez les mises à jour occasionnelles. C'est un projet solo, attendez-vous donc à quelques aspérités." },
      { q: "Y aura-t-il un jour un Cloud hébergé ?", a: "Peut-être, mais je ne peux pas le promettre. chohle est pour l'instant un projet solo pour le plaisir, conçu pour l'auto-hébergement. Un Cloud managé exigerait d'abord une vraie société (une GmbH) derrière. Si ça vous intéresse, écrivez-moi à emanuell@ademi.me." },
      { q: "Puis-je passer de l'auto-hébergement au Cloud plus tard ?", a: "Oui. Vos données vous appartiennent et sont entièrement exportables, vous pouvez donc migrer dans les deux sens quand cela vous convient." },
    ],
  },
  it: {
    meta: {
      title: "chohle: Prezzi",
      description: "chohle è gratuito e open source. Ospitalo da te oggi stesso. Un Cloud gestito è un forse un giorno, non una promessa.",
    },
    hero: {
      headline: "Prezzi onesti e aperti.",
      sub: "Ospita chohle da solo, gratis e per sempre. Un Cloud gestito forse arriverà un giorno, ma per ora questo è un progetto solo, pensato per il self-hosting.",
    },
    free: {
      name: "Self-hosted",
      who: "Per chi lavora in proprio e per le aziende. Lo stesso chohle, tutto incluso.",
      price: "CHF 0",
      note: "open source, per sempre",
      install: "Installa chohle",
      team: "Configura un team",
      points: [
        "Fatture con QR-fattura",
        "Offerte e pipeline di vendita",
        "Spese e riconciliazione bancaria",
        "Solleciti per e-mail o per lettera",
        "E-mail dei clienti accanto al progetto",
        "IVA ed export fiscale annuale",
        "Modalità azienda con ruoli",
        "Tutte le persone che vuoi",
      ],
    },
    cloud: {
      name: "Cloud",
      who: "Ospitato da me, senza server da gestire.",
      price: "Forse",
      note: "un giorno, nessuna promessa",
      cta: "Scrivimi",
      text: [
        "Onestamente, non so se chohle Cloud arriverà mai. A dire il vero, è un progetto che porto avanti da solo, per divertimento, per uso personale e per l'azienda di un amico.",
        "chohle è sicuro per ciò per cui l'ho creato: girare sul tuo computer, o su un server interno alla tua azienda, raggiungibile solo dalla tua rete.",
        "Ospitare i dati di altre persone è un altro lavoro, e vorrei farlo per bene, con una GmbH. Considera quindi il Cloud un forse un giorno, non una promessa.",
      ],
    },
    all: {
      label: "Vedi tutto ciò che è incluso",
      groups: [
        {
          title: "Vendite",
          items: [
            "Fatture con QR-fattura svizzera",
            "Preventivi che diventano fatture",
            "Clienti e un catalogo articoli",
            "Progetti e una pipeline di vendita",
            "Solleciti di pagamento a livelli, per e-mail o lettera",
          ],
        },
        {
          title: "Contabilità",
          items: [
            "Spese con ricevute",
            "Entrate, singole e ricorrenti",
            "Riconciliazione bancaria da camt.053",
            "IVA e l'esportazione fiscale di fine anno",
            "Dashboard con entrate e uscite",
          ],
        },
        {
          title: "E-mail e assistente",
          items: [
            "Posta dei clienti da IMAP, Gmail o Outlook",
            "Lettere in PDF per busta con finestra",
            "Assistente e server MCP per la tua IA",
            "Italiano, tedesco, francese e inglese",
          ],
        },
        {
          title: "Team e sicurezza",
          items: [
            "Modalità azienda con admin, membro e contabile",
            "Due fattori e accesso con Google o Microsoft",
            "Cronologia di chi ha modificato cosa",
            "Backup automatici",
            "Tutte le esportazioni, i tuoi dati in un file SQLite",
          ],
        },
      ],
    },
    email: "emanuell@ademi.me",
    faqsTitle: "Nessuna sorpresa.",
    faqsIntro: "Le risposte oneste a ciò che le persone chiedono prima di decidere.",
    faqs: [
      { q: "chohle è davvero gratuito?", a: "Sì. Il self-hosting è gratuito e lo sarà sempre, il tutto è open source (MIT). Nessuna prova, nessun limite di posti, nessun upselling." },
      { q: "Qual è il trucco del self-hosting?", a: "Esegui chohle sul tuo server e ti occupi dell'aggiornamento occasionale. È un progetto portato avanti da una sola persona, quindi aspettati qualche imperfezione." },
      { q: "Ci sarà mai un Cloud ospitato?", a: "Forse, ma non posso prometterlo. chohle per ora è un progetto solo per divertimento, pensato per il self-hosting. Un Cloud gestito richiederebbe prima una vera azienda (una GmbH) alle spalle. Se ti interessa, scrivimi a emanuell@ademi.me." },
      { q: "Posso passare in seguito da self-hosting a Cloud?", a: "Sì. I tuoi dati sono tuoi e completamente esportabili, quindi puoi migrare in entrambe le direzioni quando ti conviene." },
    ],
  },
};

export function getPricing(lang: Lang): PricingContent {
  return pricing[lang] ?? pricing[defaultLang]!;
}
