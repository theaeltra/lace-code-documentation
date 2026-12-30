import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroDrawing } from "@/components/hero-drawing";
import { claims, landing } from "@/content/landing";
import { facts } from "@/lib/facts";
import { isLang, ui } from "@/lib/i18n";
import { alternates, downloadUrl } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? { alternates: alternates(lang) } : {};
}

const heading = "text-2xl font-semibold tracking-tight";
const textLink = "inline-flex min-h-12 items-center text-accent underline underline-offset-4";

export default async function LandingPage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <div className="mx-auto max-w-6xl px-4">
      <section className="grid gap-10 pt-10 pb-16 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-20">
        <div>
          <h1 className="text-4xl leading-[1.1] font-semibold tracking-tight sm:text-5xl">{landing.heroTitle[lang]}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{landing.heroText[lang]}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={downloadUrl} className="flex min-h-12 items-center rounded-lg bg-button px-5 font-medium text-white">
              {ui.download[lang]}
            </a>
            <Link
              href={`/${lang}/docs/install`}
              className="flex min-h-12 items-center rounded-lg border border-line px-5 font-medium hover:border-accent"
            >
              {ui.readDocs[lang]}
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted">
            {facts.version} · Android 8.0+ · arm64-v8a · {ui.license[lang]}
          </p>
        </div>
        <HeroDrawing lang={lang} />
      </section>

      <section className="border-t border-line py-14">
        <h2 className={heading}>{landing.howTitle[lang]}</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {landing.how.map(({ title, text }, index) => (
            <li key={title.en}>
              <h3 className="font-semibold">
                <span className="mr-2 font-mono text-muted">{index + 1}</span>
                {title[lang]}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{text[lang]}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-line py-14">
        <h2 className={heading}>{landing.featuresTitle[lang]}</h2>
        <ul className="mt-4 md:mt-8">
          {claims.map(({ title, text, doc }) => (
            <li key={doc} className="border-b border-line last:border-0">
              <Link href={`/${lang}/docs/${doc}`} className="group block py-5 md:grid md:grid-cols-[16rem_1fr]">
                <h3 className="font-semibold group-hover:text-accent">{title[lang]}</h3>
                <p className="mt-1 max-w-2xl leading-relaxed text-muted md:mt-0">{text[lang]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line py-14">
        <h2 className={heading}>{landing.safetyTitle[lang]}</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {landing.safety.map(({ title, text }) => (
            <div key={title.en}>
              <h3 className="font-semibold">{title[lang]}</h3>
              <p className="mt-2 leading-relaxed text-muted">{text[lang]}</p>
            </div>
          ))}
        </div>
        <Link href={`/${lang}/docs/security`} className={`mt-4 ${textLink}`}>
          {landing.safetyLink[lang]}
        </Link>
      </section>

      <section className="rounded-xl border border-line bg-side p-5 sm:p-8">
        <h2 className={heading}>{landing.limitsTitle[lang]}</h2>
        <ul className="mt-5 max-w-3xl list-disc space-y-2 pl-5 leading-relaxed">
          {landing.limits[lang].map((limit) => (
            <li key={limit}>{limit}</li>
          ))}
        </ul>
        <Link href={`/${lang}/docs/requirements`} className={`mt-3 ${textLink}`}>
          {landing.limitsLink[lang]}
        </Link>
      </section>
    </div>
  );
}
