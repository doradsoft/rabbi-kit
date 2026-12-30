"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import type { Locale, Resource } from "@rabbi-kit/core";
import { Brand, Seal } from "./art";
import { Library, Video } from "./library";
import { Profile } from "./profile";
import type { DirectoryProps, Edition } from "./types";

function Sheet({
  children,
  close,
  title,
  label,
}: {
  children: ReactNode;
  close: () => void;
  title: string;
  label: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement;
    dialog.showModal();
    dialog.querySelector<HTMLInputElement>("input[data-focus]")?.focus();
    return () => {
      dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected)
        opener.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      className="rk-sheet"
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="rk-sheet-body">
        <button className="rk-close" onClick={close} aria-label={label}>
          <X aria-hidden />
        </button>
        {children}
      </div>
    </dialog>
  );
}

function Language({
  locale,
  languageUrl,
}: Pick<DirectoryProps, "locale" | "languageUrl">) {
  const he = locale === "he";
  return (
    <a className="rk-lang" href={languageUrl} lang={he ? "en" : "he"}>
      <Globe size={18} aria-hidden />
      {he ? "English" : "עברית"}
    </a>
  );
}

function Cover({
  edition,
  locale,
  url,
}: {
  edition: Edition;
  locale: Locale;
  url: string;
}) {
  const { theme, prefix, headline, rabbi, book, art } = edition;
  const he = locale === "he";
  const Arrow = he ? ArrowLeft : ArrowRight;
  return (
    <a
      href={url}
      className="rk-cover"
      data-theme={theme}
      aria-label={rabbi.name[locale]}
    >
      <picture>
        <source
          media="(max-width:720px) and (min-aspect-ratio: 4/5)"
          srcSet={art.panorama}
        />
        <img alt="" fetchPriority="high" src={art.cover} />
      </picture>
      <div className="rk-title" dir={he ? "rtl" : "ltr"}>
        <h2>
          <span>{prefix[locale]}</span> {headline[locale]}
        </h2>
        <p>
          {book[locale]} <i /> {rabbi.location[locale]}
        </p>
        <span className="rk-cta">
          {he ? "כניסה לאתר" : "Enter site"} <Arrow aria-hidden size={21} />
        </span>
      </div>
    </a>
  );
}

function StudySite({
  active,
  locale,
  languageUrl,
  urls,
}: { active: Edition } & Omit<DirectoryProps, "editions">) {
  const he = locale === "he";
  const orchard = active.theme === "orchard";
  const [night, setNight] = useState(false);
  const [sheet, setSheet] = useState<"menu" | "search" | "reflection">();
  const [video, setVideo] = useState<Resource>();
  const close = () => setSheet(undefined);
  const searchLabel = he ? "חיפוש" : "Search";
  const menuLabel = he ? "תפריט" : "Menu";
  const closeLabel = he ? "סגירה" : "Close";
  const feature = active.rabbi.resources.find(
    (r) => r.id === active.features[0],
  );
  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        (event.code === "KeyK" || event.key.toLowerCase() === "k")
      ) {
        event.preventDefault();
        setVideo(undefined);
        setSheet("search");
      }
    }
    document.addEventListener("keydown", keydown);
    return () => document.removeEventListener("keydown", keydown);
  }, []);
  const links = (
    <>
      <a onClick={close} href="#selections">
        {orchard
          ? he
            ? "משולחן הרב"
            : "Selections"
          : he
            ? "שאלות ותשובות"
            : "Responsa"}
      </a>
      {!orchard && (
        <a onClick={close} href="#land">
          {he ? "ארץ ישראל" : "Land of Israel"}
        </a>
      )}
      <a onClick={close} href="#library">
        {he ? "שיעורים ומאמרים" : "Study library"}
      </a>
      <a onClick={close} href="#about">
        {he ? "על הרב" : "About"}
      </a>
    </>
  );
  return (
    <div
      className="rk rk-site"
      data-theme={active.theme}
      data-night={night}
      dir={he ? "rtl" : "ltr"}
      lang={locale}
    >
      <header className="rk-mast">
        <a className="rk-sign" href="#top">
          <Seal theme={active.theme} />
          {active.book[locale]}
        </a>
        <nav aria-label={menuLabel}>{links}</nav>
        <div className="rk-tools">
          <button
            onClick={() => setSheet("search")}
            aria-haspopup="dialog"
            aria-label={searchLabel}
          >
            <Search size={21} />
          </button>
          <button
            aria-label={he ? "מצב לילה" : "Night mode"}
            aria-pressed={night}
            onClick={() => setNight(!night)}
          >
            {night ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Language locale={locale} languageUrl={languageUrl} />
          <button
            className="rk-menu"
            aria-haspopup="dialog"
            onClick={() => setSheet("menu")}
            aria-label={menuLabel}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>
      <Profile
        edition={active}
        locale={locale}
        play={setVideo}
        urls={urls}
        reflect={() => setSheet("reflection")}
      />
      {sheet && (
        <Sheet
          key={sheet}
          title={
            sheet === "menu"
              ? menuLabel
              : sheet === "search"
                ? searchLabel
                : feature!.title[locale]
          }
          label={closeLabel}
          close={close}
        >
          {sheet === "menu" ? (
            <nav className="rk-nav" aria-label={menuLabel}>
              <h2>{active.book[locale]}</h2>
              {links}
              <a href={urls.hub}>{he ? "לכל הרבנים" : "All rabbis"}</a>
            </nav>
          ) : sheet === "search" ? (
            <Library
              locale={locale}
              editions={[active]}
              play={setVideo}
              urls={urls}
              focusSearch
            />
          ) : (
            active.reflection &&
            feature && (
              <article className="rk-reflection">
                <small>{active.reflection.reference[locale]}</small>
                <h2>{feature.title[locale]}</h2>
                <p>{active.reflection.text[locale]}</p>
                <a href={feature.href} target="_blank" rel="noreferrer">
                  {he
                    ? "על פי סקירת הרב יואל קטן לספר ״הגיון לבב״"
                    : "Based on Rabbi Yoel Katan’s review of Hegyon Levav"}{" "}
                  ↗
                </a>
              </article>
            )
          )}
        </Sheet>
      )}
      {video && (
        <Sheet
          title={video.title[locale]}
          label={sheet ? (he ? "חזרה לתוצאות" : "Back to results") : closeLabel}
          close={() => setVideo(undefined)}
        >
          <Video resource={video} locale={locale} />
        </Sheet>
      )}
    </div>
  );
}

export function Exhibition({
  locale,
  editions,
  urls,
  languageUrl,
  current,
}: DirectoryProps) {
  const active = editions.find((e) => e.rabbi.id === current);
  if (active)
    return (
      <StudySite
        active={active}
        locale={locale}
        languageUrl={languageUrl}
        urls={urls}
      />
    );
  return (
    <div
      className="rk rk-hub"
      dir={locale === "he" ? "rtl" : "ltr"}
      lang={locale}
    >
      <header>
        <h1>
          <Brand />
        </h1>
        <Language locale={locale} languageUrl={languageUrl} />
      </header>
      <main className="rk-spread">
        {editions.map((edition) => (
          <Cover
            key={edition.rabbi.id}
            edition={edition}
            locale={locale}
            url={urls[edition.rabbi.id]}
          />
        ))}
      </main>
    </div>
  );
}
