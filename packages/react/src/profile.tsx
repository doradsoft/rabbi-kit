"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpLeft } from "lucide-react";
import { Bookmark, Heading } from "./art";
import { Study } from "./study";
import { Hills } from "./hebron";
import { Workbench } from "./workbench";
import { Library, ResourceList } from "./library";
import { sections, type Actions, type Edition } from "./types";

type Props = { edition: Edition } & Actions;
type SceneProps = { edition: Edition; night: boolean; toggle: () => void };

function Scene({ edition, night, toggle, open }: SceneProps & Actions) {
  const interior = edition.theme === "study";
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (interior) return;
    const panel = scene.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const paint = () => {
      frame = 0;
      const box = panel.getBoundingClientRect();
      const offset = reduced.matches
        ? 0
        : Math.min(box.height, Math.max(0, -box.top));
      panel.style.setProperty("--depth", offset + "px");
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    reduced.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      reduced.removeEventListener("change", queue);
    };
  }, [interior]);
  return (
    <div ref={scene} className="scene">
      <div className="intro">
        <h1>
          <Heading edition={edition} />
        </h1>
        <p>
          {interior
            ? "ראש בית המדרש במכון לב, ירושלים"
            : "מתורתו של רב קריית ארבע וחברון"}
        </p>
        <a className="enter" href={interior ? "#desk" : "#land"}>
          {interior ? "משולחן הרב" : "על יישוב הארץ"}{" "}
          <ArrowDown size={21} aria-hidden />
        </a>
      </div>
      {interior ? (
        <div className="room">
          <Study />
          <button
            className="switch"
            aria-label={night ? "כיבוי המנורה" : "הדלקת המנורה"}
            title={night ? "כיבוי המנורה" : "הדלקת המנורה"}
            onClick={toggle}
          />
          <button
            className="scene-link book-link"
            onClick={() =>
              open(
                edition.rabbi.resources.find(
                  (r) => r.id === edition.features[0],
                )!,
              )
            }
            aria-haspopup="dialog"
            title="לקריאה מתוך הגיון לבב"
            aria-label="לקריאה מתוך הגיון לבב"
          />
        </div>
      ) : (
        <div className="cityscape">
          <Hills />
          <button
            className="scene-link sun-switch"
            onClick={toggle}
            aria-label={night ? "זריחה" : "שקיעה"}
            title={night ? "זריחה" : "שקיעה"}
          />
          <a
            className="scene-link volume-link"
            title="לכרכי דבר חברון"
            aria-label="לכרכי דבר חברון"
            href="#responsa"
          />
        </div>
      )}
    </div>
  );
}

function Desk({ edition, open }: Props) {
  return (
    <section className="crossing" id="desk">
      <Bookmark />
      <div className="instrument">
        <Workbench />
      </div>
      <div className="folio">
        <h2>משולחן הרב</h2>
        <ResourceList
          edition={edition}
          items={edition.features.map((id) =>
            edition.rabbi.resources.find((item) => item.id === id)!,
          )}
          open={open}
        />
      </div>
    </section>
  );
}

export function Responsa({ edition }: { edition: Edition }) {
  const [current, select] = useState("oc");
  const items = edition.rabbi.resources.filter(
    (item) => item.section === current,
  );
  return (
    <section id="responsa" className="responsa">
      <div className="volumes">
        {Object.entries(sections).map(([key, title], i) => (
          <button
            key={key}
            aria-controls="answer"
            aria-pressed={current === key}
            onClick={() => select(key)}
          >
            <span>דבר חברון</span>
            <strong>{title}</strong>
            <i aria-hidden>{"אבגד"[i]}</i>
          </button>
        ))}
      </div>
      <div className="folio">
        <h2>שאלות ותשובות</h2>
        <p>בחרו כרך מארבעת חלקי השולחן ערוך</p>
        <div id="answer" aria-live="polite">
          {items.map((item) => (
            <a key={item.id} href={item.href} rel="noreferrer" target="_blank">
              {item.title}
              <ArrowUpLeft size={23} aria-hidden />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Land({ edition, open }: Props) {
  const sources = edition.features.map((id) =>
    edition.rabbi.resources.find((item) => item.id === id)!,
  );
  return (
    <>
      <section id="land" className="land">
        <div>
          <h2>ארץ ישראל</h2>
          <blockquote>
            ״בארץ ישראל, אפילו יש לאדם פרנסה, בפעולת הבניין עצמה יש מצווה.״
          </blockquote>
        </div>
        <ResourceList edition={edition} items={sources} open={open} />
      </section>
      <Responsa edition={edition} />
    </>
  );
}

export function Profile({
  edition,
  open,
  toggle,
  night,
}: SceneProps & Actions) {
  const study = edition.theme === "study";
  return (
    <main>
      <Scene edition={edition} toggle={toggle} night={night} open={open} />
      {study ? (
        <Desk edition={edition} open={open} />
      ) : (
        <Land edition={edition} open={open} />
      )}
      <Library edition={edition} open={open} />
      <section id="about" className="about">
        <h2>{edition.rabbi.name}</h2>
        <p>{edition.rabbi.bio}</p>
        <a href={edition.bioHref} target="_blank" rel="noreferrer">
          {study ? "על הספר ״מאורות נתן״" : "על הרב ופועלו"} ↗
        </a>
      </section>
    </main>
  );
}
