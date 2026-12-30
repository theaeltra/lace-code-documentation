import { searchEntries } from "@/lib/docs";
import { isLang, langs } from "@/lib/i18n";

export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export async function GET(_: Request, { params }: RouteContext<"/[lang]/search.json">) {
  const { lang } = await params;
  return isLang(lang) ? Response.json(searchEntries(lang)) : new Response(null, { status: 404 });
}
