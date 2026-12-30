import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Exhibition } from "@rabbi-kit/react";
import type { Locale } from "@rabbi-kit/core";
import { editions } from "../../catalog";
import manifest from "../../../../infra/nginx/tenants.json";

type Params = Promise<{ path?: string[] }>;
function resolve({ path = [] }: Awaited<Params>) {
  const locale: Locale = path[0] === "en" ? "en" : "he";
  const slug = locale === "en" ? path.slice(1) : path;
  const edition = editions.find((e) => e.rabbi.id === slug[0]);
  if (slug.length > 1 || (slug.length && !edition)) notFound();
  return { locale, edition };
}

const sites = [{ id: "hub", host: manifest.rootDomain }, ...manifest.tenants];
function url(
  lang: Locale,
  id = "hub",
  domains = process.env.RABBI_DOMAINS === "1",
) {
  const prefix = lang === "en" ? "/en/" : "/";
  if (!domains) return prefix + (id === "hub" ? "" : id + "/");
  return "https://" + sites.find((site) => site.id === id)!.host + prefix;
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale, edition } = resolve(await params);
  const id = edition?.rabbi.id;
  return {
    title:
      (edition?.rabbi.name[locale] ??
        (locale === "he" ? "אתרי הרבנים" : "Rabbi sites")) + " | harav.fans",
    description:
      edition?.rabbi.bio[locale] ??
      (locale === "he"
        ? "שיעורים, מאמרים ושו״ת מאת הרב נתן שמעון בר חיים והרב דוב ליאור"
        : "Lessons, articles and responsa by Rabbi Natan Shimon Bar Haim and Rabbi Dov Lior"),
    alternates: {
      canonical: url(locale, id, true),
      languages: { he: url("he", id, true), en: url("en", id, true) },
    },
    icons: { icon: edition ? `/art/${edition.theme}.svg` : "/icon.svg" },
  };
}

export default async function Page({ params }: { params: Params }) {
  const { locale, edition } = resolve(await params);
  const current = edition?.rabbi.id;
  const urls = Object.fromEntries(sites.map(({ id }) => [id, url(locale, id)]));
  return (
    <Exhibition
      locale={locale}
      editions={editions}
      current={current}
      urls={urls}
      languageUrl={url(locale === "he" ? "en" : "he", current)}
    />
  );
}
