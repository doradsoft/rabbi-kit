"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Play,
} from "lucide-react";
import type { Locale, Resource } from "@rabbi-kit/core";
import { Brand, Flourish, Seal } from "./art";
import { Library, ResourceList } from "./library";
import { sections, type Edition } from "./types";

type ProfileProps = {
  edition: Edition;
  locale: Locale;
  play: (resource: Resource) => void;
  urls: Record<string, string>;
  reflect: () => void;
};
type SelectionProps = Pick<ProfileProps, "edition" | "locale">;

function Panorama({ edition, locale }: SelectionProps) {
  const { art, theme, rabbi, prefix, headline, introduction, features } =
    edition;
  const he = locale === "he";
  const Arrow = he ? ArrowUpLeft : ArrowUpRight;
  return (
    <div className="rk-panorama">
      <img
        alt=""
        fetchPriority="high"
        src={art.panorama}
        width={theme === "orchard" ? 1942 : 1961}
        height={theme === "orchard" ? 809 : 802}
      />
      {theme === "orchard" ? (
        <div className="rk-illumination">
          <Flourish />
          <h1>
            <span>{prefix[locale]}</span> {headline[locale]}
          </h1>
          <p>{introduction[locale]}</p>
          <a className="rk-cta" href="#selections">
            <BookOpen size={20} aria-hidden />
            {he ? "לבית המדרש" : "Enter the study hall"}
          </a>
        </div>
      ) : (
        <div className="rk-poster">
          <div className="rk-imprint">{rabbi.location[locale]}</div>
          <h1>
            <span>{prefix[locale]}</span> {headline[locale]}
          </h1>
          <blockquote>
            {he ? "״" : "“"}
            {introduction[locale]}
            {he ? "״" : "”"}
          </blockquote>
          <a
            href={rabbi.resources.find((r) => r.id === features[0])?.href}
            target="_blank"
            rel="noreferrer"
          >
            {he
              ? "למאמר על מצוות יישוב הארץ"
              : "Read the essay on settling the land"}{" "}
            <Arrow aria-hidden size={18} />
          </a>
        </div>
      )}
    </div>
  );
}

function Selections({
  edition,
  locale,
  play,
  reflect,
}: Omit<ProfileProps, "urls">) {
  const he = locale === "he";
  const Arrow = he ? ArrowLeft : ArrowRight;
  const headings = he
    ? ["פרשת בלק", "שיחות למועדים", "הלכה למעשה"]
    : ["Parashat Balak", "Festival talks", "Practical halakha"];
  return (
    <section className="rk-selections" id="selections">
      <div className="rk-section-title">
        <h2>{he ? "משולחן הרב" : "From the rabbi’s desk"}</h2>
      </div>
      <div className="rk-prints">
        {edition.features.map((id, i) => {
          const item = edition.rabbi.resources.find((r) => r.id === id)!;
          const body = (
            <>
              <div className="rk-miniature">
                <img
                  loading="lazy"
                  alt=""
                  src={edition.art.illustrations}
                  style={{ left: (i - 2) * 100 + "%" }}
                />
              </div>
              <div className="rk-caption">
                <small>{headings[i]}</small>
                <strong>{item.title[locale]}</strong>
                {item.format === "watch" ? (
                  <Play size={19} aria-hidden />
                ) : (
                  <Arrow size={22} aria-hidden />
                )}
              </div>
            </>
          );
          if (i === 0 && edition.reflection)
            return (
              <button key={id} onClick={reflect}>
                {body}
              </button>
            );
          if (item.format === "watch")
            return (
              <button key={id} onClick={() => play(item)}>
                {body}
              </button>
            );
          return (
            <a key={id} href={item.href} target="_blank" rel="noreferrer">
              {body}
            </a>
          );
        })}
      </div>
    </section>
  );
}

export function Responsa({ edition, locale }: SelectionProps) {
  const [active, setActive] = useState(0);
  const he = locale === "he";
  const Arrow = he ? ArrowUpLeft : ArrowUpRight;
  const groups = Object.entries(sections)
    .map(([key, name], i) => ({
      name: name[locale],
      key,
      position: (i - 3) * 100 + "%",
      entries: edition.rabbi.resources.filter((r) => r.section === key),
    }))
    .filter((g) => g.entries.length);
  if (!groups.length) return null;
  const open = groups[active];
  return (
    <section className="rk-responsa" id="selections">
      <div className="rk-index">
        <h2>{he ? "שאלות ותשובות" : "Responsa"}</h2>
        <p>
          {he ? "לפי חלקי השולחן ערוך" : "By section of the Shulchan Aruch"}
        </p>
        <a href="#library">
          {he ? "לכל התכנים" : "All resources"}{" "}
          <ArrowDown size={17} aria-hidden />
        </a>
      </div>
      <div className="rk-parts">
        {groups.map(({ name, key, position }, i) => (
          <button
            key={key}
            onClick={() => setActive(active === i ? -1 : i)}
            aria-expanded={active === i}
            aria-controls="rk-answers"
          >
            <span className="rk-cut">
              <img
                alt=""
                src={edition.art.illustrations}
                style={{ left: position }}
              />
            </span>
            <strong>{name}</strong>
            <ChevronDown size={17} aria-hidden />
          </button>
        ))}
      </div>
      <div id="rk-answers" hidden={!open}>
        {open?.entries.map((resource) => (
          <a
            href={resource.href}
            target="_blank"
            rel="noreferrer"
            key={resource.id}
          >
            <b>{open.name}</b> {resource.title[locale]}
            <Arrow aria-hidden size={22} />
          </a>
        ))}
      </div>
    </section>
  );
}

export function Profile({
  edition,
  locale,
  play,
  urls,
  reflect,
}: ProfileProps) {
  const he = locale === "he";
  const { rabbi, theme } = edition;
  const orchard = theme === "orchard";
  return (
    <>
      <main>
        <Panorama edition={edition} locale={locale} />
        {orchard ? (
          <Selections
            edition={edition}
            locale={locale}
            play={play}
            reflect={reflect}
          />
        ) : (
          <>
            <Responsa edition={edition} locale={locale} />
            <section id="land" className="rk-land">
              <div>
                <Seal theme={theme} />
                <h2>{he ? "ארץ ישראל" : "Land of Israel"}</h2>
              </div>
              <ResourceList
                showAuthor={false}
                items={edition.features.map((id) => ({
                  edition,
                  resource: rabbi.resources.find((r) => r.id === id)!,
                }))}
                locale={locale}
                play={play}
              />
            </section>
          </>
        )}
        <Library locale={locale} editions={[edition]} play={play} urls={urls} />
        <section id="about" className="rk-about">
          <img alt="" loading="lazy" src={rabbi.portrait} />
          <div>
            <h2>{he ? "על הרב" : "About the rabbi"}</h2>
            <p>{rabbi.bio[locale]}</p>
            <a href={edition.bioHref} target="_blank" rel="noreferrer">
              {he
                ? orchard
                  ? "על הספר ״מאורות נתן״"
                  : "על הרב ופועלו"
                : orchard
                  ? "About Me’orot Natan"
                  : "Further reading"}{" "}
              ↗
            </a>
          </div>
        </section>
      </main>
      <footer className="rk-footer">
        <a href={urls.hub}>
          <Brand />
        </a>
        <a href="#top">{he ? "לראש העמוד" : "Back to top"} ↑</a>
      </footer>
    </>
  );
}
