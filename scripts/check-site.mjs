// Checks the pages of the docs: links, anchors, headings, and that both languages have the same parts.
//   node scripts/check-site.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import GithubSlugger from "github-slugger";
import { claims } from "../content/landing.ts";
import { docs } from "../content/registry.ts";

const site = join(dirname(fileURLToPath(import.meta.url)), "..");
const langs = ["en", "id"];
const problems = [];

function read(lang, slug) {
  const file = join(site, "content", "docs", lang, `${slug}.mdx`);
  if (!existsSync(file)) return problems.push(`${lang}/${slug}: missing`) && null;
  const text = readFileSync(file, "utf8");
  const code = text.match(/^```[\s\S]*?^```/gm) ?? [];
  const prose = text.replace(/^```[\s\S]*?^```/gm, "");
  const slugger = new GithubSlugger();
  const headings = [...prose.matchAll(/^(#+) (.+)$/gm)].map(([, marks, title]) => ({
    level: marks.length,
    id: slugger.slug(title.replace(/`|\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")),
  }));
  return {
    text,
    headings,
    links: [...prose.matchAll(/\]\(([^)\s]+)\)/g)].map(([, href]) => href),
    // What both languages must have in the same order.
    shape: {
      headings: headings.map(({ level }) => level),
      code: code.map((block) => block.split("\n")[0]),
      tableRows: (prose.match(/^\|/gm) ?? []).length,
      steps: (prose.match(/^\d+\. /gm) ?? []).length,
      points: (prose.match(/^- /gm) ?? []).length,
      parts: prose.match(/<[A-Z]\w+ \/>/g) ?? [],
    },
  };
}

const pages = new Map(langs.flatMap((lang) => docs.map(({ slug }) => [`/${lang}/docs/${slug}`, read(lang, slug)])));

for (const [path, page] of pages) {
  if (!page) continue;
  const lang = path.split("/")[1];
  if (page.text.trim().length < 200) problems.push(`${path}: hardly any text`);
  page.headings.forEach(({ level }, index) => {
    const before = index ? page.headings[index - 1].level : 1;
    if (level < 2 || level > before + 1) problems.push(`${path}: heading ${index + 1} has level ${level} after ${before}`);
  });
  for (const href of page.links) {
    if (/^https:\/\//.test(href)) continue;
    const [target, anchor] = href.split("#");
    if (/\.\w+$/.test(target)) {
      if (!existsSync(join(site, "public", target))) problems.push(`${path}: no file ${href}`);
      continue;
    }
    const found = pages.get(target || path);
    if (!found) problems.push(`${path}: no page ${href}`);
    else if (anchor && !found.headings.some(({ id }) => id === anchor)) problems.push(`${path}: no heading ${href}`);
    if (target && !target.startsWith(`/${lang}/`)) problems.push(`${path}: ${href} leads to another language`);
  }
}

for (const { slug } of docs) {
  const [en, id] = langs.map((lang) => pages.get(`/${lang}/docs/${slug}`)?.shape);
  for (const part of Object.keys(en ?? {})) {
    if (id && JSON.stringify(en[part]) !== JSON.stringify(id[part])) {
      problems.push(`${slug}: ${part} differ. en ${JSON.stringify(en[part])}, id ${JSON.stringify(id[part])}`);
    }
  }
}

for (const { title, doc } of claims) {
  if (!docs.some(({ slug }) => slug === doc)) problems.push(`landing: ${title.en} leads to no page ${doc}`);
}

problems.forEach((problem) => console.error(problem));
console.log(problems.length ? `${problems.length} problems` : `${pages.size} pages are fine.`);
process.exitCode = problems.length ? 1 : 0;
