import Image from "next/image";
import Link from "next/link";
import { LangSwitch } from "@/components/lang-switch";
import { SearchDialog } from "@/components/search-dialog";
import { ui, type Lang } from "@/lib/i18n";

export function SiteHeader({ lang }: { lang: Lang }) {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-canvas">
      <div className="mx-auto flex min-h-14 max-w-6xl flex-wrap items-center px-4 text-sm">
        <Link href={`/${lang}`} className="mr-auto flex min-h-12 items-center gap-2 font-semibold">
          <Image src="/logo.svg" alt="" width={28} height={28} unoptimized />
          Lace Code
        </Link>
        <Link href={`/${lang}/docs`} className="flex min-h-12 items-center px-2 text-muted hover:text-ink">
          {ui.docs[lang]}
        </Link>
        <LangSwitch lang={lang} />
        <SearchDialog lang={lang} />
      </div>
    </header>
  );
}
