import "@rabbi-kit/react/styles.css";
import type { ReactNode } from "react";
import { editions } from "../../catalog";

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ path: [] }, ...editions.map(({ rabbi }) => ({ path: [rabbi.id] }))];
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
