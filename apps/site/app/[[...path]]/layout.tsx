import "@rabbi-kit/react/styles.css";
import type { ReactNode } from "react";
import { editions } from "../../catalog";

export const dynamicParams = false;
export function generateStaticParams() {
  return [[], ["en"]]
    .flatMap((prefix) => [
      prefix,
      ...editions.map(({ rabbi }) => [...prefix, rabbi.id]),
    ])
    .map((path) => ({ path }));
}

export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ path?: string[] }>;
  children: ReactNode;
}) {
  const en = (await params).path?.[0] === "en";
  return (
    <html lang={en ? "en" : "he"} dir={en ? "ltr" : "rtl"}>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
