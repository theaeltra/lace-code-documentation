import type { Metadata } from "next";
import { facts } from "@/lib/facts";
import { langs, type Lang } from "@/lib/i18n";

const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Set SITE_URL where the site does not run on Vercel. */
export const siteUrl = process.env.SITE_URL ?? (production ? `https://${production}` : "http://localhost:3000");

export const repoUrl = "https://github.com/theaeltra/Lace-Code";
/** The APK itself. Each release has to name its file this way. */
export const downloadUrl = `${repoUrl}/releases/download/v${facts.version}/lace-code-${facts.version}.apk`;

/** `path` is the part after the language, such as `/docs`. */
export function alternates(lang: Lang, path = ""): Metadata["alternates"] {
  return {
    canonical: `/${lang}${path}`,
    languages: Object.fromEntries(langs.map((other) => [other, `/${other}${path}`])),
  };
}
