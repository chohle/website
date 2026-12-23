import { defaultLang, langs, type Lang } from "./config";

// Per-path-segment slug translations. The key is the canonical (English)
// segment; values are the localized slug used in each non-default language.
// The default locale always uses the canonical segment. Keep everything
// lowercase, ASCII and hyphenated so the URLs stay clean.
const SEGMENTS: Record<string, Partial<Record<Lang, string>>> = {
  // top level
  features: { de: "funktionen", fr: "fonctionnalites", it: "funzionalita" },
  pricing: { de: "preise", fr: "tarifs", it: "prezzi" },
  privacy: { de: "datenschutz", fr: "confidentialite", it: "privacy" },
  docs: { de: "doku", fr: "docs", it: "documentazione" },
  // docs leaves
  quickstart: { de: "schnellstart", fr: "demarrage-rapide", it: "avvio-rapido" },
  "self-hosting": { de: "self-hosting", fr: "auto-hebergement", it: "self-hosting" },
  configuration: { de: "konfiguration", fr: "configuration", it: "configurazione" },
  dashboard: { de: "dashboard", fr: "tableau-de-bord", it: "dashboard" },
  invoicing: { de: "rechnungen", fr: "facturation", it: "fatturazione" },
  quotes: { de: "offerten", fr: "devis", it: "preventivi" },
  projects: { de: "projekte", fr: "projets", it: "progetti" },
  email: { de: "kunden-email", fr: "email-clients", it: "email-clienti" },
  "sending-email": { de: "email-versand", fr: "envoi-email", it: "invio-email" },
  expenses: { de: "ausgaben", fr: "depenses", it: "uscite" },
  income: { de: "einnahmen", fr: "revenus", it: "entrate" },
  triage: { de: "triage", fr: "triage", it: "triage" },
  payments: { de: "zahlungen", fr: "paiements", it: "pagamenti" },
  "bank-reconciliation": { de: "bankabgleich", fr: "rapprochement-bancaire", it: "riconciliazione-bancaria" },
  reminders: { de: "mahnungen", fr: "rappels", it: "solleciti" },
  customers: { de: "kunden", fr: "clients", it: "clienti" },
  articles: { de: "artikel", fr: "articles", it: "articoli" },
  activity: { de: "aktivitaet", fr: "activite", it: "attivita" },
  settings: { de: "einstellungen", fr: "parametres", it: "impostazioni" },
  "docker-cli": { de: "docker-cli", fr: "docker-cli", it: "docker-cli" },
  "environment-variables": { de: "umgebungsvariablen", fr: "variables-environnement", it: "variabili-ambiente" },
  backups: { de: "backups", fr: "sauvegardes", it: "backup" },
  "demo-mode": { de: "demo-modus", fr: "mode-demo", it: "modalita-demo" },
  assistant: { de: "assistent", fr: "assistant", it: "assistente" },
  upgrading: { de: "upgrade", fr: "mise-a-jour", it: "aggiornamento" },
  letters: { de: "briefe", fr: "lettres", it: "lettere" },
  team: { de: "team", fr: "equipe", it: "team" },
  "sign-in": { de: "anmeldung", fr: "connexion", it: "accesso" },
  history: { de: "verlauf", fr: "historique", it: "cronologia" },
  mcp: { de: "mcp", fr: "mcp", it: "mcp" },
  changelog: { de: "changelog", fr: "changelog", it: "changelog" },
};

// Reverse lookup per language: localized segment -> canonical segment.
const REVERSE: Record<Lang, Record<string, string>> = (() => {
  const out = {} as Record<Lang, Record<string, string>>;
  for (const l of langs) out[l] = {};
  for (const [canon, map] of Object.entries(SEGMENTS)) {
    for (const l of langs) {
      const seg = l === defaultLang ? canon : (map[l] ?? canon);
      out[l][seg] = canon;
    }
  }
  return out;
})();

/** Translate a canonical path ("/docs/quickstart") to its localized form for a
 *  language ("/doku/schnellstart"). Returns a leading-slash path, no lang prefix. */
export function localizePath(path: string, lang: Lang): string {
  if (path === "/" || lang === defaultLang) return path;
  return "/" + path.split("/").filter(Boolean).map((seg) => SEGMENTS[seg]?.[lang] ?? seg).join("/");
}

/** Reverse a localized path ("/doku/schnellstart") back to canonical ("/docs/quickstart"). */
export function canonicalizePath(path: string, lang: Lang): string {
  if (path === "/" || lang === defaultLang) return path;
  return "/" + path.split("/").filter(Boolean).map((seg) => REVERSE[lang]?.[seg] ?? seg).join("/");
}

/** Every canonical path that needs a localized route generated (home excluded). */
export const LOCALIZED_PATHS = [
  "/features",
  "/pricing",
  "/privacy",
  "/docs",
  "/docs/quickstart",
  "/docs/self-hosting",
  "/docs/configuration",
  "/docs/dashboard",
  "/docs/invoicing",
  "/docs/quotes",
  "/docs/projects",
  "/docs/email",
  "/docs/sending-email",
  "/docs/triage",
  "/docs/expenses",
  "/docs/income",
  "/docs/payments",
  "/docs/bank-reconciliation",
  "/docs/reminders",
  "/docs/customers",
  "/docs/articles",
  "/docs/activity",
  "/docs/settings",
  "/docs/docker-cli",
  "/docs/environment-variables",
  "/docs/backups",
  "/docs/demo-mode",
  "/docs/assistant",
  "/docs/upgrading",
  "/docs/letters",
  "/docs/team",
  "/docs/sign-in",
  "/docs/history",
  "/docs/mcp",
  "/docs/changelog",
];
