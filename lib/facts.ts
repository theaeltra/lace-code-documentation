import data from "@/content/facts.json";
import type { Lang, Text } from "@/lib/i18n";

type Facts = {
  version: string;
  minSdk: number;
  termux: string;
  services: string[];
  languageServers: { name: string; languages: string[]; install: string }[];
  shortcuts: { command: string; title: Text; keys: string }[];
  extensionApi: { name: string; members: string[] }[];
};

/** Taken from the Lace Code repository by scripts/source.mjs. Never edit the file by hand. */
export const facts: Facts = data;

export const languageNames: Record<string, string> = {
  javascript: "JavaScript",
  javascriptreact: "JSX",
  typescript: "TypeScript",
  typescriptreact: "TSX",
  c: "C",
  cpp: "C++",
  rust: "Rust",
  python: "Python",
  json: "JSON",
  jsonc: "JSONC",
  html: "HTML",
  css: "CSS",
  scss: "SCSS",
  less: "Less",
};

/** What the facts in components/doc-components.tsx show, as text for the search. */
export const factText: Record<string, (lang: Lang) => string> = {
  Version: () => facts.version,
  TermuxVersion: () => facts.termux,
  Services: () => facts.services.join(", "),
  LanguageServers: () =>
    facts.languageServers
      .map(({ name, languages, install }) => `${name} ${languages.map((id) => languageNames[id] ?? id).join(", ")}: ${install}`)
      .join(". "),
  Shortcuts: (lang) => facts.shortcuts.map(({ title, keys }) => `${title[lang]} ${keys}`).join(". "),
  ExtensionApi: () => facts.extensionApi.map(({ name, members }) => `${name}: ${members.join(", ")}`).join(". "),
};
