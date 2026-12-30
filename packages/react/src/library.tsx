"use client";
import { useState, type ReactNode } from "react";
import { Search, X } from "lucide-react";
import { matches, type Resource } from "@rabbi-kit/core";
import { labels, sections, type Actions, type Edition } from "./types";

export function videoId(item: Resource) {
  if (item.format !== "watch") return;
  const url = new URL(item.href);
  const id = url.searchParams.get("v");
  if (url.hostname === "www.youtube.com" && id && /^[\w-]{11}$/.test(id))
    return id;
}

export function Video({ item }: { item: Resource }) {
  const id = videoId(item);
  return (
    <div className="rk-video">
      <h2>{item.title}</h2>
      {id && (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={item.title}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      )}
      <a href={item.href} target="_blank" rel="noreferrer">
        לצפייה ביוטיוב ↗
      </a>
    </div>
  );
}

export function SourceLink({
  item,
  open,
  children,
  className,
  reflection = false,
}: Actions & {
  item: Resource;
  children: ReactNode;
  className?: string;
  reflection?: boolean;
}) {
  const internal = Boolean(videoId(item) || reflection);
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noreferrer"
      className={className}
      aria-haspopup={internal ? "dialog" : undefined}
      onClick={(e) => {
        if (internal && !e.ctrlKey && !e.shiftKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          open(item);
        }
      }}
    >
      {children}
    </a>
  );
}

export function ResourceList({
  items,
  open,
  edition,
}: { items: Resource[]; edition: Edition } & Actions) {
  return (
    <ul className="rk-results">
      {items.map((item) => (
        <li key={item.id}>
          <SourceLink
            item={item}
            open={open}
            reflection={Boolean(
              edition.reflection && item.id === edition.features[0],
            )}
          >
            <span>{item.title}</span>
            <small>
              {item.section
                ? sections[item.section]
                : (item.reference ?? item.source)}
            </small>
          </SourceLink>
        </li>
      ))}
    </ul>
  );
}

export function Library({ edition, open }: { edition: Edition } & Actions) {
  const { resources } = edition.rabbi;
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Resource["format"]>();
  const formats = Array.from(new Set(resources.map((r) => r.format)));
  const results = resources.filter(
    (r) =>
      (!filter || filter === r.format) &&
      matches(
        query,
        r.title,
        r.source,
        r.keywords ?? "",
        r.reference ?? "",
        r.context ?? "",
        r.excerpt ?? "",
        r.question ?? "",
        labels[r.format],
        r.section ? sections[r.section] : "",
        edition.book,
        edition.rabbi.name,
      ),
  );
  const reset = () => {
    setQuery("");
    setFilter(undefined);
  };
  return (
    <section className="rk-library">
      <h2>חיפוש בבית המדרש</h2>
      <div className="rk-field">
        <Search size={20} aria-hidden />
        <input
          type="search"
          aria-label="חיפוש בבית המדרש"
          value={query}
          placeholder={
            edition.theme === "study"
              ? "נושא, מסכת או שם מאמר"
              : "נושא או מילה מהתשובה"
          }
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button onClick={() => setQuery("")} aria-label="ניקוי חיפוש">
            <X size={18} />
          </button>
        )}
      </div>
      <div className="rk-filters">
        <button aria-pressed={!filter} onClick={() => setFilter(undefined)}>
          הכול
        </button>
        {formats.map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {labels[f]}
          </button>
        ))}
        <span role="status">
          {results.length === 1 ? "תוצאה אחת" : results.length + " תוצאות"}
        </span>
      </div>
      {results.length ? (
        <ResourceList items={results} open={open} edition={edition} />
      ) : (
        <div className="rk-empty">
          לא נמצאו תוצאות <button onClick={reset}>הצגת כל התכנים</button>
        </div>
      )}
    </section>
  );
}
