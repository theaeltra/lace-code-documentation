import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { fontVariables } from "@/lib/font";
import { isLang, langs, ui } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import "../globals.css";

export const ensureStatic = "navigation";

export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121314" },
  ],
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `Lace Code: ${ui.tagline[lang]}`, template: "%s · Lace Code" },
    description: ui.tagline[lang],
    openGraph: { siteName: "Lace Code", locale: lang === "id" ? "id_ID" : "en_US", type: "website" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} data-scroll-behavior="smooth" className={fontVariables}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:rounded-lg focus:bg-button focus:px-4 focus:py-3 focus:text-white"
        >
          {ui.skip[lang]}
        </a>
        <SiteHeader lang={lang} />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}
