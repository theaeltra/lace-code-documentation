import type { MetadataRoute } from "next";
import { listDocs } from "@/lib/docs";
import { langs } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/docs", ...listDocs().map(({ slug }) => `/docs/${slug}`)];
  return paths.flatMap((path) =>
    langs.map((lang) => ({
      url: `${siteUrl}/${lang}${path}`,
      alternates: { languages: Object.fromEntries(langs.map((other) => [other, `${siteUrl}/${other}${path}`])) },
    })),
  );
}
