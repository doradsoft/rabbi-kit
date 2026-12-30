"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";
import { ArrowLeft, Menu, Moon, Search, Sun, X } from "lucide-react";
import type { Resource } from "@rabbi-kit/core";
import { Heading, Seal } from "./art";
import { Study } from "./study";
import { Hills } from "./hebron";
import { Profile } from "./profile";
import { Library, Video, videoId } from "./library";
import type { DirectoryProps, Edition } from "./types";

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

function Spread({ editions, urls }: DirectoryProps) {
  return (
    <main className="rk spread" dir="rtl">
      <h1 className="visually-hidden">אתרי הרבנים</h1>
      {editions.map((edition) => (
        <a
          className="cover"
          key={edition.rabbi.id}
          data-theme={edition.theme}
          href={urls[edition.rabbi.id]}
          aria-label={edition.rabbi.name}
        >
          <div className="cover-copy">
            <div className="signature">
              <Seal theme={edition.theme} />
              {edition.book}
            </div>
            <h2>
              <Heading edition={edition} />
            </h2>
            <span className="enter">
              כניסה לאתר <ArrowLeft size={24} aria-hidden />
            </span>
          </div>
          <div className="cover-art">
            {edition.theme === "study" ? <Study /> : <Hills cover />}
          </div>
        </a>
      ))}
    </main>
  );
}

function Site({ edition, hub }: { edition: Edition; hub: string }) {
  const study = edition.theme === "study";
  const [night, setNight] = useState(study);
  const [reading, setReading] = useState<Resource>();
  const [menu, setMenu] = useState(false);
  const toggle = () => setNight((v) => !v);
  const toggleLabel = night ? "תאורת יום" : "תאורת לילה";
  const links = (
    <>
      <a href="#top">ראשי</a>
      {study ? (
        <a href="#desk">משולחן הרב</a>
      ) : (
        <>
          <a href="#land">ארץ ישראל</a>
          <a href="#responsa">שו״ת</a>
        </>
      )}
      <a href="#library">{study ? "שיעורים ומאמרים" : "שיעורים"}</a>
      <a href="#about">על הרב</a>
    </>
  );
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
        <a href="#top" className="signature">
          <Seal theme={edition.theme} />
          {edition.book}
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
      <Profile
        edition={edition}
        open={setReading}
        toggle={toggle}
        night={night}
      />
      <footer className="foot">
        <a href={hub}>לכל הרבנים ←</a>
        <a href="#top">לראש העמוד ↑</a>
      </footer>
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
          <nav onClick={() => setMenu(false)}>
            {links}
            <a href={hub}>לכל הרבנים</a>
          </nav>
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
                  על פי סקירת הרב יואל קטן לספר ״הגיון לבב״ ↗
                </a>
              </article>
            )
          )}
        </Sheet>
      )}
    </div>
  );
}

export function Exhibition(props: DirectoryProps) {
  const edition = props.editions.find((e) => e.rabbi.id === props.current);
  return edition ? (
    <Site key={edition.rabbi.id} edition={edition} hub={props.urls.hub} />
  ) : (
    <Spread {...props} />
  );
}
