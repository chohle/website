import { localize } from "../i18n/utils";
import type { Lang } from "../i18n/config";

export interface DocsLink {
  title: string;
  href: string; // localized
  slug: string; // canonical (e.g. "/docs/quickstart")
}
export interface DocsGroup {
  title: string;
  links: DocsLink[];
}

const structure: { id: string; slugs: string[] }[] = [
  { id: "getting-started", slugs: ["/docs", "/docs/quickstart", "/docs/self-hosting", "/docs/configuration", "/docs/upgrading"] },
  {
    id: "features",
    slugs: [
      "/docs/dashboard",
      "/docs/invoicing",
      "/docs/quotes",
      "/docs/projects",
      "/docs/email",
      "/docs/sending-email",
      "/docs/triage",
      "/docs/letters",
      "/docs/expenses",
      "/docs/income",
      "/docs/payments",
      "/docs/bank-reconciliation",
      "/docs/reminders",
      "/docs/customers",
      "/docs/articles",
      "/docs/activity",
      "/docs/team",
      "/docs/sign-in",
      "/docs/history",
    ],
  },
  { id: "reference", slugs: ["/docs/settings", "/docs/docker-cli", "/docs/environment-variables", "/docs/backups", "/docs/assistant", "/docs/mcp", "/docs/demo-mode", "/docs/changelog"] },
];

const groupTitles: Record<string, Record<Lang, string>> = {
  "getting-started": { en: "Getting started", de: "Erste Schritte", fr: "Premiers pas", it: "Per iniziare" },
  features: { en: "Features", de: "Funktionen", fr: "Fonctionnalités", it: "Funzionalità" },
  reference: { en: "Reference", de: "Referenz", fr: "Référence", it: "Riferimento" },
};

const linkTitles: Record<string, Record<Lang, string>> = {
  "/docs": { en: "Introduction", de: "Einführung", fr: "Introduction", it: "Introduzione" },
  "/docs/dashboard": { en: "Dashboard", de: "Dashboard", fr: "Tableau de bord", it: "Dashboard" },
  "/docs/payments": { en: "Payments", de: "Zahlungen", fr: "Paiements", it: "Pagamenti" },
  "/docs/activity": { en: "Activity", de: "Aktivität", fr: "Activité", it: "Attività" },
  "/docs/quickstart": { en: "Quick start", de: "Schnellstart", fr: "Démarrage rapide", it: "Avvio rapido" },
  "/docs/self-hosting": { en: "Self-hosting", de: "Self-Hosting", fr: "Auto-hébergement", it: "Self-hosting" },
  "/docs/configuration": { en: "Configuration", de: "Konfiguration", fr: "Configuration", it: "Configurazione" },
  "/docs/invoicing": { en: "Invoicing", de: "Rechnungen", fr: "Facturation", it: "Fatturazione" },
  "/docs/quotes": { en: "Quotes", de: "Offerten", fr: "Devis", it: "Preventivi" },
  "/docs/projects": { en: "Projects & pipeline", de: "Projekte & Pipeline", fr: "Projets & pipeline", it: "Progetti & pipeline" },
  "/docs/email": { en: "Client email", de: "Kunden-E-Mail", fr: "E-mail clients", it: "E-mail dei clienti" },
  "/docs/sending-email": { en: "Sending email", de: "E-Mail-Versand", fr: "Envoi d'e-mails", it: "Invio di e-mail" },
  "/docs/expenses": { en: "Expenses", de: "Ausgaben", fr: "Dépenses", it: "Uscite" },
  "/docs/income": { en: "Income", de: "Einnahmen", fr: "Revenus", it: "Entrate" },
  "/docs/triage": { en: "Unassigned mail", de: "Nicht zugeordnet", fr: "Non attribués", it: "Non assegnate" },
  "/docs/bank-reconciliation": { en: "Bank reconciliation", de: "Bankabgleich", fr: "Rapprochement bancaire", it: "Riconciliazione bancaria" },
  "/docs/reminders": { en: "Reminders", de: "Mahnungen", fr: "Rappels", it: "Solleciti" },
  "/docs/customers": { en: "Customers", de: "Kunden", fr: "Clients", it: "Clienti" },
  "/docs/articles": { en: "Articles", de: "Artikel", fr: "Articles", it: "Articoli" },
  "/docs/settings": { en: "Settings", de: "Einstellungen", fr: "Paramètres", it: "Impostazioni" },
  "/docs/docker-cli": { en: "Docker & CLI", de: "Docker & CLI", fr: "Docker & CLI", it: "Docker & CLI" },
  "/docs/environment-variables": { en: "Environment variables", de: "Umgebungsvariablen", fr: "Variables d'environnement", it: "Variabili d'ambiente" },
  "/docs/backups": { en: "Backups", de: "Backups", fr: "Sauvegardes", it: "Backup" },
  "/docs/demo-mode": { en: "Demo mode", de: "Demo-Modus", fr: "Mode démo", it: "Modalità demo" },
  "/docs/upgrading": { en: "Upgrading", de: "Upgrade", fr: "Mise à niveau", it: "Aggiornamento" },
  "/docs/letters": { en: "Letters", de: "Briefe", fr: "Lettres", it: "Lettere" },
  "/docs/team": { en: "Team & roles", de: "Team & Rollen", fr: "Équipe & rôles", it: "Team e ruoli" },
  "/docs/sign-in": { en: "Signing in", de: "Anmeldung", fr: "Connexion", it: "Accesso" },
  "/docs/history": { en: "History", de: "Verlauf", fr: "Historique", it: "Cronologia" },
  "/docs/mcp": { en: "MCP server", de: "MCP-Server", fr: "Serveur MCP", it: "Server MCP" },
  "/docs/changelog": { en: "Changelog", de: "Changelog", fr: "Journal des modifications", it: "Changelog" },
  "/docs/assistant": { en: "AI assistant", de: "KI-Assistent", fr: "Assistant IA", it: "Assistente IA" },
};

export function getDocsNav(lang: Lang): DocsGroup[] {
  return structure.map((g) => ({
    title: groupTitles[g.id][lang],
    links: g.slugs.map((slug) => ({ slug, title: linkTitles[slug][lang], href: localize(slug, lang) })),
  }));
}

export function getDocsFlat(lang: Lang): DocsLink[] {
  return getDocsNav(lang).flatMap((g) => g.links);
}
