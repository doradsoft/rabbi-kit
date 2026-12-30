import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Exhibition } from "@rabbi-kit/react";
import { editions } from "../../catalog";
import manifest from "../../../../infra/nginx/tenants.json";

type Params = Promise<{ path?: string[] }>;
function resolve({ path = [] }: Awaited<Params>) {
  if (path.length === 0) return;
  const edition = editions.find((e) => e.rabbi.id === path[0]);
  if (path.length !== 1 || !edition) notFound();
  return edition;
}

const sites = [{ id: "hub", host: manifest.rootDomain }, ...manifest.tenants];
const canonical = Object.fromEntries(
  sites.map(({ id, host }) => [id, `https://${host}/`]),
);
const urls =
  process.env.RABBI_DOMAINS === "1"
    ? canonical
    : Object.fromEntries(
        sites.map(({ id }) => [id, id === "hub" ? "/" : `/${id}/`]),
      );

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const rabbi = resolve(await params)?.rabbi;
  return {
    title: (rabbi?.name ?? "אתרי הרבנים") + " | harav.fans",
    description:
      rabbi?.bio ??
      "שיעורים, מאמרים ושו״ת מאת הרב נתן שמעון בר חיים והרב דוב ליאור",
    alternates: { canonical: canonical[rabbi?.id ?? "hub"] },
    icons: { icon: "/icon.svg" },
  };
}

export default async function Page({ params }: { params: Params }) {
  const current = resolve(await params)?.rabbi.id;
  return <Exhibition editions={editions} current={current} urls={urls} />;
}
