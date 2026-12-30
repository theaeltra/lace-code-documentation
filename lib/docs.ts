import { readFileSync } from "node:fs";
import { join } from "node:path";
import GithubSlugger from "github-slugger";
import type { MDXContent } from "mdx/types";
import { docs, type DocMeta } from "@/content/registry";
import { factText } from "@/lib/facts";
import type { Lang } from "@/lib/i18n";

export type Section = { id: string; heading: string; text: string };
export type SearchEntry = { href: string; page: string; heading: string; text: string };

export const listDocs = () => docs;

export async function getDoc(lang: Lang, slug: string) {
  const index = docs.findIndex((page) => page.slug === slug);
  if (index < 0) return null;
  const { default: Body }: { default: MDXContent } = await import(`@/content/docs/${lang}/${slug}.mdx`);
  return {
    meta: docs[index],
    Body,
    headings: sections(lang, slug).filter(({ id }) => id),
    previous: index > 0 ? docs[index - 1] : undefined,
    next: index + 1 < docs.length ? docs[index + 1] : undefined,
  };
}

export function searchEntries(lang: Lang): SearchEntry[] {
  return docs.flatMap((page: DocMeta) =>
    sections(lang, page.slug).map(({ id, heading, text }) => ({
      href: `/${lang}/docs/${page.slug}${id ? `#${id}` : ""}`,
      page: page.title[lang],
      heading,
      text: id ? text : `${page.summary[lang]} ${text}`.trim(),
    })),
  );
}

/** The text of a page, cut at its headings. The ids are those that rehype-slug gives. */
function sections(lang: Lang, slug: string): Section[] {
  const source = readFileSync(join(process.cwd(), "content", "docs", lang, `${slug}.mdx`), "utf8");
  const slugger = new GithubSlugger();
  const result: Section[] = [{ id: "", heading: "", text: "" }];
  let isCode = false;
  for (const line of source.split("\n")) {
    if (line.trimStart().startsWith("```")) {
      isCode = !isCode;
      continue;
    }
    const title = isCode ? null : /^#{2,} (.+)$/.exec(line);
    if (title) {
      const heading = plain(title[1], lang);
      result.push({ id: slugger.slug(heading), heading, text: "" });
    } else {
      const last = result[result.length - 1];
      last.text = `${last.text} ${isCode ? line.trim() : plain(line, lang)}`.trim();
    }
  }
  return result;
}

const plain = (line: string, lang: Lang) =>
  line
    .replace(/<(\w+) \/>/g, (_, name: string) => factText[name]?.(lang) ?? "")
    .replace(/<\/?\w+>/g, "")
    .replace(/!?\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^\|[-| ]+\|$/, "")
    .replace(/`|\*\*/g, "")
    .replaceAll("|", " ")
    .replace(/\s+/g, " ")
    .trim();
