"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { otherLang, ui, type Lang } from "@/lib/i18n";

/** Leads to the same page in the other language. */
export function LangSwitch({ lang }: { lang: Lang }) {
  const other = otherLang(lang);
  const path = usePathname().replace(/^\/[^/]+/, `/${other}`);
  return (
    <Link
      href={path}
      hrefLang={other}
      lang={other}
      className="flex min-h-12 items-center px-2 text-muted hover:text-ink"
    >
      {ui.switchLang[lang]}
    </Link>
  );
}
