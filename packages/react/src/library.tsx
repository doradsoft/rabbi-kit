"use client";

import { useState } from "react";
import {
  ArrowUpLeft,
  ArrowUpRight,
  BookOpen,
  CirclePlay,
  Headphones,
  MessagesSquare,
  Search,
  X,
} from "lucide-react";
import { matches, type Locale, type Resource } from "@rabbi-kit/core";
import { Seal } from "./art";
import { type Edition, labels, sections } from "./types";

const icons = {
  watch: CirclePlay,
  read: BookOpen,
  listen: Headphones,
  qa: MessagesSquare,
};
const formatNames = {
  watch: { he: "שיעור", en: "Lesson" },
  read: { he: "מאמר", en: "Article" },
  listen: { he: "הקלטה", en: "Recording" },
  qa: labels.qa,
};
type Item = { edition: Edition; resource: Resource };

export function ResourceList({
  items,
  locale,
  play,
  showAuthor = true,
}: {
  items: Item[];
  showAuthor?: boolean;
  locale: Locale;
  play: (resource: Resource) => void;
}) {
  const Arrow = locale === "he" ? ArrowUpLeft : ArrowUpRight;
  return (
    <ul className="rk-results">
      {items.map(({ edition, resource }) => {
        const Icon = icons[resource.format];
        return (
          <li
            key={edition.rabbi.id + "/" + resource.id}
            data-theme={edition.theme}
          >
            <a
              href={resource.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => {
                if (
                  videoId(resource) &&
                  !event.ctrlKey &&
                  !event.metaKey &&
                  !event.shiftKey &&
                  !event.altKey
                ) {
                  event.preventDefault();
                  play(resource);
                }
              }}
            >
              <Icon aria-hidden size={25} />
              <span>
                <strong>{resource.title[locale]}</strong>
                <small>
                  {showAuthor
                    ? edition.rabbi.name[locale]
                    : formatNames[resource.format][locale]}
                  {" · "}
                  {resource.section &&
                    sections[resource.section][locale] + " · "}
                  <bdi>{resource.source}</bdi>
                </small>
              </span>
              <Arrow aria-hidden size={20} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function videoId(resource: Resource) {
  if (resource.format !== "watch") return;
  const url = new URL(resource.href);
  const id = url.searchParams.get("v");
  if (url.hostname === "www.youtube.com" && id && /^[\w-]{11}$/.test(id))
    return id;
}

export function Video({
  resource,
  locale,
}: {
  resource: Resource;
  locale: Locale;
}) {
  const id = videoId(resource);
  return (
    <div className="rk-video">
      <h2>{resource.title[locale]}</h2>
      {id && (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={resource.title[locale]}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      )}
      <a href={resource.href} target="_blank" rel="noopener noreferrer">
        {locale === "he" ? "לצפייה ב־YouTube" : "Watch on YouTube"} ↗
      </a>
    </div>
  );
}

export function Library({
  locale,
  editions,
  play,
  urls,
  focusSearch = false,
  initialFilter = "all",
}: {
  locale: Locale;
  editions: Edition[];
  play: (resource: Resource) => void;
  urls: Record<string, string>;
  focusSearch?: boolean;
  initialFilter?: Resource["format"] | "all";
}) {
  const he = locale === "he";
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(initialFilter);
  const items = editions.flatMap((edition) =>
    edition.rabbi.resources.map((resource) => ({ edition, resource })),
  );
  const formats = Array.from(
    new Set(items.map(({ resource }) => resource.format)),
  );
  const profiles = editions.filter(({ rabbi, book }) =>
    matches(
      query,
      rabbi.name.he,
      rabbi.name.en,
      rabbi.location.he,
      rabbi.location.en,
      book.he,
      book.en,
    ),
  );
  const showProfiles =
    editions.length > 1 && filter === "all" && query.trim() !== "";
  const results = items.filter(({ edition: { rabbi, book }, resource: r }) => {
    const section = r.section && sections[r.section];
    return (
      (filter === "all" || filter === r.format) &&
      matches(
        query,
        rabbi.name.he,
        rabbi.name.en,
        rabbi.location.he,
        rabbi.location.en,
        book.he,
        book.en,
        r.title.he,
        r.title.en,
        r.keywords ?? "",
        r.source,
        labels[r.format].he,
        labels[r.format].en,
        section?.he ?? "",
        section?.en ?? "",
      )
    );
  });
  const clear = () => {
    setQuery("");
    setFilter("all");
  };
  return (
    <section id={!focusSearch ? "library" : undefined} className="rk-library">
      <h2>
        {!focusSearch && editions.length === 1 && (
          <Seal theme={editions[0].theme} />
        )}
        {he ? "בית המדרש" : "Study library"}
      </h2>
      <div className="rk-field">
        <Search aria-hidden size={21} />
        <input
          type="text"
          role="searchbox"
          data-focus={focusSearch || undefined}
          aria-label={he ? "חיפוש בבית המדרש" : "Search the library"}
          placeholder={
            he
              ? editions.length > 1
                ? "חיפוש רב, שיעור או שאלה…"
                : "חיפוש לפי נושא או כותרת…"
              : "Search the library…"
          }
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            aria-label={he ? "ניקוי חיפוש" : "Clear search"}
          >
            <X size={18} />
          </button>
        )}
      </div>
      <div className="rk-filters">
        <button
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
        >
          {he ? "הכול" : "All"}
        </button>
        {formats.map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {labels[f][locale]}
          </button>
        ))}
        <span role="status">
          {he && results.length === 1
            ? "תוצאה אחת"
            : results.length +
              " " +
              (he ? "תוצאות" : results.length === 1 ? "result" : "results")}
        </span>
      </div>
      {showProfiles &&
        profiles.map(({ rabbi }) => (
          <a key={rabbi.id} className="rk-match" href={urls[rabbi.id]}>
            {rabbi.name[locale]} {he ? "←" : "→"}
          </a>
        ))}
      {results.length ? (
        <ResourceList
          items={results}
          locale={locale}
          play={play}
          showAuthor={editions.length > 1}
        />
      ) : (
        <div className="rk-empty">
          <p>{he ? "לא נמצאו תוצאות מתאימות" : "No matching resources"}</p>
          <button onClick={clear}>
            {he ? "הצגת כל התכנים" : "Show all resources"}
          </button>
        </div>
      )}
    </section>
  );
}
