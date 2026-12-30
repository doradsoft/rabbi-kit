import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import type { Edition } from "./types";

export function Heading({ edition }: { edition: Edition }) {
  const parts = edition.rabbi.name.split(" ");
  return (
    <>
      <span>{parts.slice(0, -2).join(" ")}</span> {parts.slice(-2).join(" ")}
    </>
  );
}

export function Cover({
  edition,
  href,
  seal,
  children,
}: {
  edition: Edition;
  href: string;
  seal: ReactNode;
  children: ReactNode;
}) {
  return (
    <a
      className="cover"
      data-theme={edition.theme}
      href={href}
      aria-label={edition.rabbi.name}
    >
      <div className="cover-copy">
        <div className="signature">
          {seal}
          {edition.book}
        </div>
        <h2>
          <Heading edition={edition} />
        </h2>
        <span className="enter">
          כניסה לאתר <ArrowLeft size={24} aria-hidden />
        </span>
      </div>
      <div className="cover-art">{children}</div>
    </a>
  );
}
