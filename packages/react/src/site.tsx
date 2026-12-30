"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import type { Resource } from "@rabbi-kit/core";
import { Library, Video, videoId } from "./library";
import type { Actions, Edition } from "./types";

function Sheet({
  children,
  close,
  title,
}: {
  children: ReactNode;
  close: () => void;
  title: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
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
        <button className="rk-close" onClick={close} aria-label="סגירה">
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}

export type SiteControls = Actions & { night: boolean; toggle: () => void };
export interface SiteProps {
  edition: Edition;
  defaultNight?: boolean;
  signature: ReactNode;
  links: ReactNode;
  children: (controls: SiteControls) => ReactNode;
}

export function Site({
  edition,
  defaultNight = false,
  signature,
  links,
  children,
}: SiteProps) {
  const [night, setNight] = useState(defaultNight);
  const [reading, setReading] = useState<Resource>();
  const [menu, setMenu] = useState(false);
  const toggle = () => setNight((v) => !v);
  const toggleLabel = night ? "תאורת יום" : "תאורת לילה";
  const searchBox = useRef<HTMLDialogElement>(null);
  const search = () => {
    searchBox.current?.showModal();
    searchBox.current?.querySelector("input")?.focus();
  };
  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if (
        (ev.metaKey || ev.ctrlKey) &&
        ev.code === "KeyK" &&
        !document.querySelector("dialog[open]")
      ) {
        ev.preventDefault();
        search();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return (
    <div
      className="rk site"
      dir="rtl"
      data-theme={edition.theme}
      data-night={night}
      id="top"
    >
      <header className="mast">
        <a href="#top" className="signature" aria-label={edition.book}>
          {signature}
        </a>
        <nav aria-label="ראשי">{links}</nav>
        <div className="tools">
          <button
            onClick={search}
            aria-label="חיפוש"
            aria-haspopup="dialog"
            aria-keyshortcuts="Control+k Meta+k"
          >
            <Search />
          </button>
          <button aria-label={toggleLabel} title={toggleLabel} onClick={toggle}>
            {night ? <Sun /> : <Moon />}
          </button>
          <button
            className="menu"
            aria-haspopup="dialog"
            aria-label="תפריט"
            onClick={() => setMenu(true)}
          >
            <Menu />
          </button>
        </div>
      </header>
      {children({ open: setReading, night, toggle })}
      <dialog
        className="rk-sheet rk-search"
        ref={searchBox}
        aria-label="חיפוש בבית המדרש"
        onClick={(e) => {
          if (e.target === e.currentTarget) searchBox.current?.close();
        }}
      >
        <div className="rk-sheet-body">
          <button
            className="rk-close"
            onClick={() => searchBox.current?.close()}
            aria-label="סגירה"
          >
            <X />
          </button>
          <Library edition={edition} open={setReading} />
        </div>
      </dialog>
      {menu && (
        <Sheet title="תפריט" close={() => setMenu(false)}>
          <nav onClick={() => setMenu(false)}>{links}</nav>
        </Sheet>
      )}
      {reading && (
        <Sheet title={reading.title} close={() => setReading(undefined)}>
          {videoId(reading) ? (
            <Video item={reading} />
          ) : (
            edition.reflection && (
              <article>
                <small>{edition.reflection.reference}</small>
                <h2>{reading.title}</h2>
                <p>{edition.reflection.text}</p>
                <a href={reading.href} rel="noreferrer" target="_blank">
                  {edition.reflection.sourceLabel ?? reading.source}
                </a>
              </article>
            )
          )}
        </Sheet>
      )}
    </div>
  );
}
