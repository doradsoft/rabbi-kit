"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  LibraryBig,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { hebrewDate, type Locale, type Resource } from "@rabbi-kit/core";
import { Brand, Hebron, Optics } from "./art";
import { Library, Video } from "./library";
import { Profile } from "./profile";
import type { DirectoryProps, Edition } from "./types";

function Sheet({
  children,
  close,
  title,
  label,
  back,
}: {
  children: ReactNode;
  close: () => void;
  title: string;
  label: string;
  back?: string;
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
        <button className="rk-close" onClick={close} aria-label={back || label}>
          {back || <X aria-hidden />}
        </button>
        {children}
      </div>
    </dialog>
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
  const { theme, prefix, headline, rabbi, book } = edition;
  const he = locale === "he";
  const Arrow = he ? ArrowLeft : ArrowRight;
  return (
    <a
      href={url}
      className="rk-cover"
      data-theme={theme}
      aria-label={rabbi.name[locale]}
    >
      {theme === "optics" ? <Optics /> : <Hebron />}
      <img
        className="rk-face"
        alt=""
        fetchPriority="high"
        width={1254}
        height={1254}
        src={rabbi.portrait}
      />
      <div className="rk-title" dir={he ? "rtl" : "ltr"}>
        <h2>
          <span>{prefix[locale]}</span> {headline[locale]}
        </h2>
        <p>
          {rabbi.location[locale]} <i /> {book[locale]}
        </p>
        <span className="rk-cta">
          {he ? "כניסה לאתר" : "Enter site"} <Arrow aria-hidden size={22} />
        </span>
      </div>
    </a>
  );
}

function Today({ locale }: { locale: Locale }) {
  const [date, setDate] = useState("");
  useEffect(() => {
    const update = () => setDate(hebrewDate(new Date(), locale));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, [locale]);
  return <small>{date}</small>;
}

export function Exhibition({
  locale,
  editions,
  urls,
  languageUrl,
  current,
}: DirectoryProps) {
  const he = locale === "he";
  const active = editions.find((e) => e.rabbi.id === current);
  const [night, setNight] = useState(false);
  const [sheet, setSheet] = useState<"menu" | "search" | "lessons">();
  const [video, setVideo] = useState<Resource>();
  const searchLabel = he
    ? "חיפוש רב, שיעור או שאלה…"
    : "Find a rabbi, lesson or question…";
  const menuLabel = he ? "תפריט" : "Menu";
  const openSearch = () => setSheet("search");
  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        (event.code === "KeyK" || event.key.toLowerCase() === "k")
      ) {
        event.preventDefault();
        setVideo(undefined);
        openSearch();
      }
    }
    document.addEventListener("keydown", keydown);
    return () => document.removeEventListener("keydown", keydown);
  }, []);
  return (
    <div
      className={active ? "rk rk-site" : "rk rk-hub"}
      data-theme={active?.theme}
      data-night={night}
      dir={he ? "rtl" : "ltr"}
      lang={locale}
    >
      <header className="rk-top">
        <div className="rk-actions">
          <button
            onClick={() => setSheet("menu")}
            aria-label={menuLabel}
            aria-haspopup="dialog"
          >
            <span className="rk-menu-icon" />
            <span>{menuLabel}</span>
          </button>
          {active && (
            <button onClick={openSearch} aria-label={he ? "חיפוש" : "Search"}>
              <Search size={20} />
            </button>
          )}
        </div>
        {active ? (
          <a className="rk-home" href={urls.hub}>
            <Brand />
          </a>
        ) : (
          <h1>
            <Brand />
          </h1>
        )}
        <div className="rk-actions">
          {active && (
            <button
              aria-label={he ? "מצב לילה" : "Night mode"}
              aria-pressed={night}
              onClick={() => setNight(!night)}
            >
              {night ? <Sun size={19} /> : <Moon size={19} />}
            </button>
          )}
          <a href={languageUrl} lang={he ? "en" : "he"}>
            <Globe size={18} aria-hidden />
            {he ? "English" : "עברית"}
          </a>
        </div>
      </header>
      {active ? (
        <Profile edition={active} locale={locale} play={setVideo} urls={urls} />
      ) : (
        <main className="rk-spread">
          {editions.map((edition) => (
            <Cover
              key={edition.rabbi.id}
              edition={edition}
              locale={locale}
              url={urls[edition.rabbi.id]}
            />
          ))}
          <div className="rk-dock">
            <button
              className="rk-search"
              onClick={openSearch}
              aria-haspopup="dialog"
            >
              <Search aria-hidden size={23} />
              <span>{searchLabel}</span>
              <kbd dir="ltr">Ctrl K</kbd>
            </button>
            <button
              className="rk-all"
              onClick={() => setSheet("lessons")}
              aria-haspopup="dialog"
            >
              <LibraryBig aria-hidden size={21} />
              {he ? "כל השיעורים" : "Lessons"}
            </button>
          </div>
        </main>
      )}
      {sheet && (
        <Sheet
          key={sheet}
          title={
            sheet === "menu" ? menuLabel : he ? "בית המדרש" : "Study library"
          }
          label={he ? "סגירה" : "Close"}
          close={() => setSheet(undefined)}
        >
          {sheet === "menu" ? (
            <nav className="rk-nav" aria-label={menuLabel}>
              <Today locale={locale} />
              <h2>{he ? "אתרי הרבנים" : "Rabbi sites"}</h2>
              {active && <a href={urls.hub}>{he ? "עמוד הבית" : "Home"}</a>}
              {editions.map(({ rabbi, theme }) => (
                <a key={rabbi.id} data-theme={theme} href={urls[rabbi.id]}>
                  <i />
                  {rabbi.name[locale]}
                </a>
              ))}
              <button onClick={openSearch}>
                <Search size={22} />
                {he ? "חיפוש בבית המדרש" : "Search the library"}
              </button>
            </nav>
          ) : (
            <Library
              locale={locale}
              editions={editions}
              play={setVideo}
              urls={urls}
              initialFilter={sheet === "lessons" ? "watch" : "all"}
              focusSearch={sheet === "search"}
            />
          )}
        </Sheet>
      )}
      {video && (
        <Sheet
          title={video.title[locale]}
          label={he ? "סגירה" : "Close"}
          back={sheet ? (he ? "חזרה לתוצאות" : "Back to results") : undefined}
          close={() => setVideo(undefined)}
        >
          <Video resource={video} locale={locale} />
        </Sheet>
      )}
    </div>
  );
}
