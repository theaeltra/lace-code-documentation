import { BrandIcon } from "@/components/icon";
import { facts } from "@/lib/facts";
import { ui, type Lang } from "@/lib/i18n";
import { downloadUrl, repoUrl } from "@/lib/site";

export function SiteFooter({ lang }: { lang: Lang }) {
  const links = [
    { href: downloadUrl, label: `${ui.download[lang]} (${facts.version})` },
    { href: repoUrl, label: ui.source[lang], icon: <BrandIcon name="github" /> },
    { href: `${repoUrl}/issues`, label: ui.report[lang] },
    { href: `${repoUrl}/blob/main/LICENSE`, label: ui.license[lang] },
  ];
  return (
    <footer className="mt-20 border-t border-line bg-side text-sm text-muted">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <ul className="flex flex-wrap gap-x-6">
          {links.map(({ href, label, icon }) => (
            <li key={href}>
              <a href={href} className="inline-flex min-h-12 items-center gap-2 text-ink underline underline-offset-4">
                {icon}
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-3xl leading-relaxed">{ui.trademarks[lang]}</p>
        <p className="mt-3 max-w-3xl leading-relaxed">{ui.credits[lang]}</p>
      </div>
    </footer>
  );
}
