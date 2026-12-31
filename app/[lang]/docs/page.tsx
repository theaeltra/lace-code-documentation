import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { docs, sections, type SectionId } from "@/content/registry";
import { isLang, ui } from "@/lib/i18n";
import { alternates } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/docs">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: ui.docsTitle[lang], description: ui.docsLead[lang], alternates: alternates(lang, "/docs") };
}

const fields: Record<SectionId, string> = {
  start: "bg-field-rose",
  guides: "bg-field-sky",
  reference: "bg-field-butter",
  concepts: "bg-field-mint",
};

export default async function DocsPage({ params }: PageProps<"/[lang]/docs">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{ui.docsTitle[lang]}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{ui.docsLead[lang]}</p>
      {sections.map((section) => (
        <section key={section.id} className="mt-12">
          <h2 className={`inline-block rounded-full px-4 py-1.5 font-bold text-coal ${fields[section.id]}`}>{section.title[lang]}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {docs
              .filter((page) => page.section === section.id)
              .map(({ slug, title, summary }) => (
                <li key={slug}>
                  <Link
                    href={`/${lang}/docs/${slug}`}
                    className="group block h-full rounded-2xl border border-line bg-side p-5 transition-colors hover:border-accent"
                  >
                    <span className="text-lg font-semibold group-hover:text-accent">{title[lang]}</span>
                    <span className="mt-1 block leading-relaxed text-muted">{summary[lang]}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
