import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import {
  AnswerScreen,
  ChatScreen,
  EditorScreen,
  ExplorerScreen,
  PreviewScreen,
  RunScreen,
  StartScreen,
  TestScreen,
} from "@/components/app/screens";
import { featureArt } from "@/components/feature-art";
import { BrandIcon, Icon } from "@/components/icon";
import { ThemePicker } from "@/components/theme-picker";
import { WebsiteStory } from "@/components/website-story";
import { claims, landing } from "@/content/landing";
import { facts } from "@/lib/facts";
import { isLang, ui, type Lang } from "@/lib/i18n";
import { alternates, downloadUrl } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? { alternates: alternates(lang) } : {};
}

const heading = "text-3xl leading-tight font-bold tracking-tight sm:text-4xl";
const card = "rounded-[1.75rem] border border-line bg-side";
const stepFields = ["bg-field-rose", "bg-field-butter", "bg-field-mint"];

function claimOf(doc: string) {
  const claim = claims.find((claim) => claim.doc === doc);
  if (!claim) throw new Error(`There is no claim for ${doc}.`);
  return claim;
}

const MoreLink = ({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) => (
  <Link href={href} className={`inline-flex min-h-12 items-center gap-2 font-medium underline-offset-4 hover:underline ${className}`}>
    <span>{children}</span>
    <Icon name="forward" className="size-4" />
  </Link>
);

function ClaimText({ doc, lang }: { doc: string; lang: Lang }) {
  const { title, text } = claimOf(doc);
  return (
    <div>
      <h2 className={heading}>{title[lang]}</h2>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-coal/80">{text[lang]}</p>
      <MoreLink href={`/${lang}/docs/${doc}`} className="mt-2">
        {landing.more[lang]}
        <span className="sr-only">: {title[lang]}</span>
      </MoreLink>
    </div>
  );
}

/** The panel cuts off the lower part of the phone. */
const Standing = ({ children }: { children: ReactNode }) => (
  <div className="h-96 md:h-120">
    <div className="lift mx-auto w-64 md:w-72">{children}</div>
  </div>
);

export default async function LandingPage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const storyScreens = [
    <RunScreen key="run" lang={lang} />,
    <PreviewScreen key="preview" lang={lang} />,
    <TestScreen key="test" lang={lang} />,
  ];
  return (
    <div className="mx-auto max-w-7xl space-y-3 px-2 sm:space-y-4 sm:px-4">
      <section className="panel grid bg-field-rose px-5 pt-10 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pt-0 lg:pl-14">
        <div className="self-center lg:py-20">
          <h1 className="text-[2.6rem] leading-[1.05] font-bold tracking-tight sm:text-6xl">{landing.heroTitle[lang]}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-coal/80">{landing.heroText[lang]}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={downloadUrl}
              className="flex min-h-13 items-center gap-2.5 rounded-full bg-coal px-6 font-semibold text-white transition-transform active:scale-97"
            >
              <BrandIcon name="android" />
              {ui.download[lang]}
            </a>
            <Link
              href={`/${lang}/docs/install`}
              className="flex min-h-13 items-center rounded-full bg-white/50 px-6 font-semibold transition-colors hover:bg-white/80"
            >
              {ui.readDocs[lang]}
            </Link>
          </div>
          <p className="mt-5 text-sm text-coal/80">
            {facts.version} · Android 8.0+ · arm64-v8a · {ui.license[lang]}
          </p>
        </div>
        <div className="relative mt-10 h-100 sm:h-120 lg:mt-0 lg:h-150">
          <div className="absolute top-14 left-1/2 w-48 -translate-x-[118%] -rotate-8 sm:w-56 lg:top-28">
            <div className="rise [--step:2]">
              <StartScreen lang={lang} />
            </div>
          </div>
          <div className="absolute top-14 left-1/2 w-48 translate-x-[18%] rotate-8 sm:w-56 lg:top-28">
            <div className="rise [--step:3]">
              <ChatScreen lang={lang} />
            </div>
          </div>
          <div className="absolute top-0 left-1/2 w-56 -translate-x-1/2 sm:w-68 lg:top-12">
            <div className="rise">
              <EditorScreen lang={lang} isWriting />
            </div>
          </div>
        </div>
      </section>
      <p className="px-4 text-center text-sm text-muted">{landing.heroNote[lang]}</p>

      <section className="panel bg-field-sky px-5 py-10 sm:px-10 lg:grid lg:grid-cols-[1fr_1.7fr] lg:items-center lg:gap-10 lg:px-14">
        <div>
          <p className="mb-4 inline-block rounded-full bg-coal px-3 py-1 text-sm font-medium text-white">{landing.websiteNew[lang]}</p>
          <ClaimText doc="website" lang={lang} />
        </div>
        <WebsiteStory
          parts={landing.website.map(({ title, text }, index) => ({
            title: title[lang],
            text: text[lang],
            screen: storyScreens[index],
          }))}
        />
      </section>

      <div className="grid gap-3 sm:gap-4 lg:grid-cols-2">
        <section className="panel flex flex-col justify-between gap-8 bg-field-butter px-5 pt-10 sm:px-10">
          <ClaimText doc="edit" lang={lang} />
          <Standing>
            <ExplorerScreen lang={lang} />
          </Standing>
        </section>
        <section className="panel flex flex-col justify-between gap-8 bg-field-mint px-5 pt-10 sm:px-10">
          <ClaimText doc="agents" lang={lang} />
          <Standing>
            <AnswerScreen lang={lang} />
          </Standing>
        </section>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        {featureArt.map(({ doc, Art }) => {
          const { title, text } = claimOf(doc);
          return (
            <li key={doc}>
              <Link
                href={`/${lang}/docs/${doc}`}
                className={`group flex h-full flex-col gap-6 p-5 transition-colors hover:border-accent sm:p-8 ${card}`}
              >
                <Art lang={lang} />
                <div>
                  <h2 className="text-xl font-bold group-hover:text-accent">{title[lang]}</h2>
                  <p className="mt-2 leading-relaxed text-muted">{text[lang]}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <section className="panel bg-field-lilac px-5 pt-10 sm:px-10 lg:px-14">
        <ThemePicker label={landing.themesLabel[lang]} text={<ClaimText doc="extensions" lang={lang} />}>
          <Standing>
            <EditorScreen lang={lang} />
          </Standing>
        </ThemePicker>
      </section>

      <section className="px-3 py-16 sm:px-10 lg:px-14">
        <h2 className={heading}>{landing.howTitle[lang]}</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {landing.how.map(({ title, text }, index) => (
            <li key={title.en} className="flex gap-4 md:block">
              <span
                aria-hidden
                className={`grid size-12 shrink-0 place-items-center rounded-full text-lg font-bold text-coal ${stepFields[index]}`}
              >
                {index + 1}
              </span>
              <div className="md:mt-5">
                <h3 className="text-lg font-bold">{title[lang]}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text[lang]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="grid gap-3 sm:gap-4 lg:grid-cols-[1.4fr_1fr]">
        <section className={`px-5 py-8 sm:p-10 ${card}`}>
          <h2 className="text-2xl font-bold tracking-tight">{landing.safetyTitle[lang]}</h2>
          <dl className="mt-6 space-y-5">
            {landing.safety.map(({ title, text }) => (
              <div key={title.en}>
                <dt className="font-semibold">{title[lang]}</dt>
                <dd className="mt-1 leading-relaxed text-muted">{text[lang]}</dd>
              </div>
            ))}
          </dl>
          <MoreLink href={`/${lang}/docs/security`} className="mt-4 text-accent">
            {landing.safetyLink[lang]}
          </MoreLink>
        </section>
        <section className={`px-5 py-8 sm:p-10 ${card}`}>
          <h2 className="text-2xl font-bold tracking-tight">{landing.limitsTitle[lang]}</h2>
          <ul className="mt-6 list-disc space-y-3 pl-5 leading-relaxed text-muted">
            {landing.limits[lang].map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
          <MoreLink href={`/${lang}/docs/requirements`} className="mt-4 text-accent">
            {landing.limitsLink[lang]}
          </MoreLink>
        </section>
      </div>
    </div>
  );
}
