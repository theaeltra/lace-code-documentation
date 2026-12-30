// Keeps the site true to the Lace Code repository.
//   node scripts/source.mjs sync    writes content/facts.json
//   node scripts/source.mjs check   fails when facts or pages are out of date
// LACE_CODE_DIR names another place than ../Lace-Code.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { claims } from "../content/landing.ts";
import { docs } from "../content/registry.ts";

const site = join(dirname(fileURLToPath(import.meta.url)), "..");
const repo = process.env.LACE_CODE_DIR ?? join(site, "..", "Lace-Code");
const factsFile = join(site, "content", "facts.json");
const kotlin = "app/src/main/kotlin/io/github/theaeltra/lacecode";

const git = (...args) => execFileSync("git", ["-C", repo, ...args], { encoding: "utf8" }).trim();
// From the last commit, so unfinished work in the repository does not reach the site.
const read = (path) => git("show", `HEAD:${path}`);

function find(text, pattern, what) {
  const match = pattern.exec(text);
  if (!match) throw new Error(`Could not find ${what}. Has the source changed its form?`);
  return match[1];
}

/** All matches, and a guard against a pattern that silently misses some. */
function findAll(text, pattern, expected, what) {
  const matches = [...text.matchAll(pattern)];
  if (!expected || matches.length !== expected) {
    throw new Error(`Found ${matches.length} of ${expected} ${what}. Has the source changed its form?`);
  }
  return matches;
}

const count = (text, pattern) => [...text.matchAll(pattern)].length;

function strings(folder) {
  const xml = read(`app/src/main/res/${folder}/strings.xml`);
  const entries = [...xml.matchAll(/<string name="(\w+)"[^>]*>([^<]*)<\/string>/g)];
  return new Map(entries.map(([, name, text]) => [
    name,
    text.replace(/\\(['"])/g, "$1").replaceAll("&lt;", "<").replaceAll("&amp;", "&"),
  ]));
}

function shortcuts() {
  const en = strings("values");
  const id = strings("values-in");
  const code = read(`${kotlin}/workbench/Commands.kt`);
  return findAll(
    code,
    /"([\w.]+)",\s*R\.string\.(\w+),[^"]{0,160}?Shortcut\("((?:\\.|[^"\\])+)", KeyEvent\.\w+((?:, \w+ = true)*)\)/g,
    count(code, /[^\w]Shortcut\("/g),
    "shortcuts",
  ).map(([, command, title, key, flags]) => ({
    command,
    title: { en: en.get(title), id: id.get(title) ?? en.get(title) },
    keys: ["ctrl", "shift", "alt"]
      .filter((name) => flags.includes(`${name} = true`))
      .map((name) => name[0].toUpperCase() + name.slice(1))
      .concat(key.replaceAll("\\\\", "\\"))
      .join("+"),
  }));
}

function languageServers() {
  const code = read(`${kotlin}/language/KnownServers.kt`);
  const node = find(code, /const val NODE = "([^"]+)"/, "the Node.js command");
  return findAll(
    code,
    /KnownServer\(\s*name = "([^"]+)",[\s\S]*?languages = setOf\(([^)]+)\),[\s\S]*?install = "([^"]+)"/g,
    count(code, /\n {4}KnownServer\(/g),
    "language servers",
  ).map(([, name, languages, install]) => ({
    name,
    languages: [...languages.matchAll(/"([^"]+)"/g)].map(([, language]) => language),
    install: install.replace("$NODE", node),
  }));
}

function services() {
  const code = read(`${kotlin}/agent/ModelService.kt`).split("val KNOWN_SERVICES")[1] ?? "";
  return findAll(
    code,
    /ModelService\("\w+", "([^"]+)", "\w+", "https/g,
    count(code, /\n {4}KnownService\(/g),
    "services",
  ).map(([, name]) => name);
}

function extensionApi() {
  const guide = read("app/src/main/assets/extension/GUIDE.md");
  const list = find(guide, /<!-- supported -->\n([\s\S]*?)<!-- \/supported -->/, "the supported API");
  return findAll(list, /^- \*\*(\w+):\*\* (.+)$/gm, list.trim().split("\n").length, "parts of the API")
    .map(([, name, members]) => ({
      name,
      members: [...members.matchAll(/`([^`]+)`/g)].map(([, member]) => member),
    }));
}

function facts() {
  const version = git("describe", "--tags", "--abbrev=0").replace(/^v/, "");
  return {
    version,
    minSdk: Number(find(read("app/build.gradle.kts"), /minSdk = (\d+)/, "minSdk")),
    termux: find(strings("values").get("termux_too_old") ?? "", /([\d.]+\d)/, "the Termux version"),
    services: services(),
    languageServers: languageServers(),
    shortcuts: shortcuts(),
    extensionApi: extensionApi(),
  };
}

function check() {
  const problems = [];
  if (JSON.stringify(JSON.parse(readFileSync(factsFile, "utf8"))) !== JSON.stringify(facts())) {
    problems.push("content/facts.json is out of date. Run npm run source:sync.");
  }
  for (const { slug } of docs) {
    for (const lang of ["en", "id"]) {
      if (!existsSync(join(site, "content", "docs", lang, `${slug}.mdx`))) problems.push(`${lang}/${slug}.mdx is missing.`);
    }
  }
  const reviewed = [
    ...docs.map((page) => ({ name: `docs/${page.slug}`, ...page })),
    ...claims.map((claim) => ({ name: `landing: ${claim.title.en}`, ...claim })),
  ];
  for (const { name, sources, reviewed: commit } of reviewed) {
    const missing = sources.filter((path) => !existsSync(join(repo, path)));
    if (missing.length) problems.push(`${name}: no such source ${missing.join(", ")}`);
    const changed = git("diff", "--name-only", commit, "HEAD", "--", ...sources);
    if (changed) problems.push(`${name}: read again, changed since ${commit}: ${changed.replaceAll("\n", ", ")}`);
  }
  return problems;
}

const mode = process.argv[2];
if (mode === "sync") {
  writeFileSync(factsFile, `${JSON.stringify(facts(), null, 2)}\n`);
  console.log("Wrote content/facts.json");
} else if (mode === "check") {
  const problems = check();
  problems.forEach((problem) => console.error(problem));
  console.log(problems.length ? `${problems.length} problems` : "Facts and pages match the source.");
  process.exitCode = problems.length ? 1 : 0;
} else {
  console.error("Use: node scripts/source.mjs sync | check");
  process.exitCode = 2;
}
