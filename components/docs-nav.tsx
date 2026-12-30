import Link from "next/link";
import { sections } from "@/content/registry";
import { listDocs } from "@/lib/docs";
import { ui, type Lang } from "@/lib/i18n";

function PageList({ lang, current }: { lang: Lang; current: string }) {
  return sections.map((section) => (
    <div key={section.id} className="mb-5">
      <p className="px-3 pb-1 text-sm font-semibold">{section.title[lang]}</p>
      <ul>
        {listDocs()
          .filter((page) => page.section === section.id)
          .map(({ slug, title }) => (
            <li key={slug}>
              <Link
                href={`/${lang}/docs/${slug}`}
                aria-current={slug === current ? "page" : undefined}
                className="flex min-h-12 items-center rounded-lg px-3 text-sm text-muted hover:text-ink aria-[current=page]:bg-active aria-[current=page]:text-ink lg:min-h-9"
              >
                {title[lang]}
              </Link>
            </li>
          ))}
      </ul>
    </div>
  ));
}

/** A list that opens on small screens, and a column beside the page on wide ones. */
export function DocsNav({ lang, current }: { lang: Lang; current: string }) {
  return (
    <>
      <nav aria-label={ui.allPages[lang]} className="border-b border-line lg:hidden">
        <details key={current}>
          <summary className="min-h-12 cursor-pointer py-3 text-sm font-medium">{ui.allPages[lang]}</summary>
          <div className="-mx-3 pt-2">
            <PageList lang={lang} current={current} />
          </div>
        </details>
      </nav>
      <nav
        aria-label={ui.allPages[lang]}
        className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r border-line py-8 pr-4 lg:block"
      >
        <PageList lang={lang} current={current} />
      </nav>
    </>
  );
}
