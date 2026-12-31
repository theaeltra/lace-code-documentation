import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { docComponents } from "@/components/doc-components";
import { DocsNav } from "@/components/docs-nav";
import { Icon } from "@/components/icon";
import { docs } from "@/content/registry";
import { getDoc } from "@/lib/docs";
import { isLang, ui } from "@/lib/i18n";
import { alternates } from "@/lib/site";

type Props = PageProps<"/[lang]/docs/[slug]">;

// With a loading placeholder, an unknown slug would answer with 200 instead of 404.
export const instant = false;

export const generateStaticParams = () => docs.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const meta = docs.find((page) => page.slug === slug);
  if (!isLang(lang) || !meta) return {};
  return {
    title: meta.title[lang],
    description: meta.summary[lang],
    alternates: alternates(lang, `/docs/${slug}`),
  };
}

export default async function DocPage({ params }: Props) {
  const { lang, slug } = await params;
  const doc = isLang(lang) ? await getDoc(lang, slug) : null;
  if (!isLang(lang) || !doc) notFound();
  const { meta, Body, headings, previous, next } = doc;
  return (
    <div className="mx-auto max-w-6xl px-4 lg:flex lg:gap-10">
      <DocsNav lang={lang} current={slug} />
      <article className="min-w-0 flex-1 py-8 lg:max-w-2xl">
        <h1 className="text-4xl leading-tight font-bold tracking-tight">{meta.title[lang]}</h1>
        <p className="mt-3 mb-8 text-lg leading-relaxed text-muted">{meta.summary[lang]}</p>
        <div className="prose">
          <Body components={docComponents(lang)} />
        </div>
        <nav aria-label={`${ui.previous[lang]}, ${ui.next[lang]}`} className="mt-14 grid gap-3 sm:grid-cols-2">
          {([
            { page: previous, label: ui.previous[lang], icon: "back", place: "" },
            { page: next, label: ui.next[lang], icon: "forward", place: "flex-row-reverse text-right sm:col-start-2" },
          ] as const).map(
            ({ page, label, icon, place }) =>
              page && (
                <Link
                  key={label}
                  href={`/${lang}/docs/${page.slug}`}
                  className={`flex items-center gap-3 rounded-lg border border-line px-4 py-3 hover:border-accent ${place}`}
                >
                  <Icon name={icon} className="size-4 text-muted" />
                  <span className="flex-1">
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="font-medium">{page.title[lang]}</span>
                  </span>
                </Link>
              ),
          )}
        </nav>
      </article>
      {headings.length > 1 && (
        <nav aria-labelledby="toc" className="sticky top-14 hidden max-h-[calc(100dvh-3.5rem)] w-48 shrink-0 self-start overflow-y-auto py-10 text-sm xl:block">
          <p id="toc" className="mb-2 font-semibold">
            {ui.onThisPage[lang]}
          </p>
          <ul>
            {headings.map(({ id, heading }) => (
              <li key={id}>
                <a href={`#${id}`} className="block py-1.5 text-muted hover:text-ink">
                  {heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
