import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sections } from "@/content/registry";
import { listDocs } from "@/lib/docs";
import { isLang, ui } from "@/lib/i18n";
import { alternates } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/docs">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: ui.docsTitle[lang], description: ui.docsLead[lang], alternates: alternates(lang, "/docs") };
}

export default async function DocsPage({ params }: PageProps<"/[lang]/docs">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">{ui.docsTitle[lang]}</h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{ui.docsLead[lang]}</p>
      {sections.map((section) => (
        <section key={section.id} className="mt-10 border-t border-line pt-6 md:grid md:grid-cols-[12rem_1fr]">
          <h2 className="text-lg font-semibold">{section.title[lang]}</h2>
          <ul className="mt-2 md:mt-0">
            {listDocs()
              .filter((page) => page.section === section.id)
              .map(({ slug, title, summary }) => (
                <li key={slug}>
                  <Link href={`/${lang}/docs/${slug}`} className="group block py-3 md:pt-0 md:pb-5">
                    <span className="font-medium text-accent group-hover:underline">{title[lang]}</span>
                    <span className="mt-0.5 block text-muted">{summary[lang]}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
