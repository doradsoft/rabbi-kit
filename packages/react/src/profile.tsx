"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUpLeft,
  ArrowUpRight,
  BookOpen,
  CirclePlay,
  Plus,
} from "lucide-react";
import type { Locale, Resource } from "@rabbi-kit/core";
import { Hebron, Optics } from "./art";
import { Library } from "./library";
import { sections, type Edition } from "./types";

type ProfileProps = {
  edition: Edition;
  locale: Locale;
  play: (resource: Resource) => void;
  urls: Record<string, string>;
};

export function Responsa({
  edition,
  locale,
}: Pick<ProfileProps, "edition" | "locale">) {
  const [active, setActive] = useState(0);
  const Arrow = locale === "he" ? ArrowUpLeft : ArrowUpRight;
  const questions = edition.rabbi.resources.filter((r) => r.section);
  if (!questions.length) return null;
  return (
    <section
      className="rk-deck"
      aria-label={locale === "he" ? "שו״ת" : "Questions and answers"}
    >
      {questions.map((resource, i) => (
        <div key={resource.id} className="rk-slab" data-active={active === i}>
          <button
            onClick={() => setActive(active === i ? -1 : i)}
            aria-expanded={active === i}
            aria-controls={resource.id}
          >
            <small>0{i + 1}</small>
            <strong>{sections[resource.section!][locale]}</strong>
            <Plus size={21} aria-hidden />
          </button>
          <a
            hidden={active !== i}
            href={resource.href}
            target="_blank"
            rel="noreferrer"
            id={resource.id}
          >
            {resource.title[locale]} <Arrow size={20} aria-hidden />
          </a>
        </div>
      ))}
    </section>
  );
}

function Featured({ edition, locale, play }: Omit<ProfileProps, "urls">) {
  const watch = edition.rabbi.resources.find((r) => r.format === "watch");
  const read = edition.rabbi.resources.find((r) => r.format === "read");
  const Arrow = locale === "he" ? ArrowUpLeft : ArrowUpRight;
  return (
    <div className="rk-featured">
      {watch && (
        <button onClick={() => play(watch)}>
          <CirclePlay aria-hidden />
          <span>
            <small>{locale === "he" ? "שיעור לצפייה" : "Featured video"}</small>
            {watch.title[locale]}
          </span>
        </button>
      )}
      {read && (
        <a href={read.href} target="_blank" rel="noreferrer">
          <BookOpen aria-hidden />
          <span>
            <small>
              {locale === "he" ? "מאמר לקריאה" : "Featured article"}
            </small>
            {read.title[locale]}
          </span>
        </a>
      )}
      <a href={edition.bioHref} target="_blank" rel="noreferrer">
        <Arrow aria-hidden />
        <span>
          <small>{locale === "he" ? "אודות" : "More"}</small>
          {locale === "he" ? "על הרב ופועלו" : "About the rabbi"}
        </span>
      </a>
    </div>
  );
}

export function Profile({ edition, locale, play, urls }: ProfileProps) {
  const { theme, rabbi, prefix, headline, book } = edition;
  const he = locale === "he";
  const optics = theme === "optics";
  const [first, ...rest] = headline[locale].split(" ");
  return (
    <main>
      <div className="rk-hero">
        <div className="rk-portrait">
          {optics ? <Optics /> : <Hebron />}
          <img
            alt=""
            width={1254}
            height={1254}
            fetchPriority="high"
            src={rabbi.portrait}
          />
        </div>
        <div className="rk-copy" dir={he ? "rtl" : "ltr"}>
          <div className="rk-kicker">
            <i />
            {rabbi.location[locale]} · {book[locale]}
          </div>
          <h1>
            <span>{prefix[locale]}</span>{" "}
            <b>
              {optics ? (
                <>
                  <em>{first}</em> {rest.join(" ")}
                </>
              ) : (
                headline[locale]
              )}
            </b>
          </h1>
          <p>{rabbi.bio[locale]}</p>
          <a className="rk-cta" href="#library">
            {he ? "לבית המדרש" : "Study library"} <ArrowDown size={21} />
          </a>
        </div>
      </div>
      {optics ? (
        <Featured edition={edition} locale={locale} play={play} />
      ) : (
        <Responsa edition={edition} locale={locale} />
      )}
      <Library locale={locale} editions={[edition]} play={play} urls={urls} />
      <footer>
        <a href={urls.hub}>harav.fans</a>
        <a href={edition.bioHref} target="_blank" rel="noreferrer">
          {he ? "מידע נוסף על הרב" : "More about the rabbi"} ↗
        </a>
      </footer>
    </main>
  );
}
