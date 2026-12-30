"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Play } from "lucide-react";
import { Bookmark, Heading } from "./art";
import { Study } from "./study";
import { Hills } from "./hebron";
import { Workbench } from "./workbench";
import { SourceLink } from "./library";
import { Campus } from "./campus";
import { Vineyard } from "./vineyard";
import { Season } from "./seasons";
import { Woodcut } from "./woodcuts";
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
          <Study profile />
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
            title="לשאלות ותשובות"
            aria-label="לשאלות ותשובות"
            href="#responsa"
          />
        </div>
      )}
    </div>
  );
}

function resource(edition: Edition, id: string) {
  const item = edition.rabbi.resources.find((item) => item.id === id);
  if (!item) throw new Error(`Missing resource: ${id}`);
  return item;
}

function Desk({ edition, open }: Props) {
  const item = resource(edition, edition.features[0]);
  return (
    <section className="crossing" id="desk">
      <Bookmark />
      <div className="instrument">
        <Workbench />
      </div>
      <article className="folio">
        <p className="running-head">
          {edition.book} &nbsp; / &nbsp; {edition.reflection?.reference}
        </p>
        <h2>{item.title}</h2>
        <p>{edition.reflection?.text}</p>
        <SourceLink item={item} open={open} className="byline">
          לסקירת הספר מאת הרב יואל קטן ↗
        </SourceLink>
      </article>
    </section>
  );
}

function StudyReader({ edition, open }: Props) {
  const [{ chapter, direction }, turn] = useState({ chapter: 0, direction: 0 });
  const start = useRef<{ x: number; y: number } | null>(null);
  const chapters = edition.chapters;
  if (!chapters?.length) return null;
  const destination = (by: number) =>
    (chapter + by + chapters.length) % chapters.length;
  const move = (by: number) =>
    turn({ chapter: destination(by), direction: Math.sign(by) });
  return (
    <section
      id="library"
      className="study-reader"
      aria-label="שיעורים ומאמרים"
      onKeyDown={(e) => {
        if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          const by = e.key === "ArrowLeft" ? 1 : -1;
          e.currentTarget
            .querySelectorAll<HTMLButtonElement>(".ribbons button")
            [destination(by)]?.focus({ preventScroll: true });
          move(by);
        }
      }}
    >
      <div className="page-turns">
        <button onClick={() => move(-1)}>
          <ArrowRight aria-hidden />
          הקודם
        </button>
        <h2>שיעורים ומאמרים</h2>
        <button onClick={() => move(1)}>
          הבא
          <ArrowLeft aria-hidden />
        </button>
      </div>
      <div className="binding">
        <div className="ribbons" role="group" aria-label="פרקים">
          {chapters.map(({ title }, i) => (
            <button
              key={title}
              onClick={() => move(i - chapter)}
              aria-controls="leaves"
              aria-pressed={chapter === i}
            >
              {title}
            </button>
          ))}
        </div>
        <div
          id="leaves"
          aria-live="polite"
          data-direction={direction}
          onTouchStart={(e) => {
            const finger = e.touches[0];
            start.current =
              e.touches.length === 1
                ? { x: finger.clientX, y: finger.clientY }
                : null;
          }}
          onTouchEnd={(e) => {
            if (!start.current) return;
            const finger = e.changedTouches[0];
            const dx = finger.clientX - start.current.x,
              dy = finger.clientY - start.current.y;
            start.current = null;
            if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.6))
              move(dx > 0 ? 1 : -1);
          }}
        >
          {chapters.map(({ title, pages }, i) => (
            <div className="leaves" key={title} hidden={chapter !== i}>
              {pages.map((id, j) => {
                const item = resource(edition, id);
                const watch = item.format === "watch";
                return (
                  <SourceLink item={item} open={open} className="leaf" key={id}>
                    <span className="rubric">
                      {watch ? "שיחות למועדים" : "חידושי תורה"}
                      <b>{"אבגדהוזח"[2 * i + j]}</b>
                    </span>
                    <Woodcut id={id} />
                    <span className="tractate">{item.reference}</span>
                    <h3>{item.title}</h3>
                    {item.context && (
                      <span className="imprint">{item.context}</span>
                    )}
                    <span className="leaf-link">
                      {watch ? (
                        <>
                          <Play size={15} fill="currentColor" aria-hidden />
                          לצפייה בשיחה
                        </>
                      ) : (
                        "למאמר באסיף ↗"
                      )}
                    </span>
                  </SourceLink>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudyAbout({ edition, open }: Props) {
  return (
    <section className="about campus" id="about">
      <div className="building">
        <Campus />
      </div>
      <div>
        <h2>בית המדרש במכון לב</h2>
        <p>{edition.rabbi.bio}</p>
        <div className="about-links">
          {edition.campusFilm && (
            <SourceLink item={edition.campusFilm} open={open}>
              <Play aria-hidden size={16} fill="currentColor" />
              מבט אל בית המדרש
            </SourceLink>
          )}
          <a href={edition.bioHref} target="_blank" rel="noreferrer">
            על הספר ״מאורות נתן״ ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export function Responsa({ edition }: { edition: Edition }) {
  const [current, select] = useState("oc");
  return (
    <section id="responsa" className="responsa" aria-label="שאלות ותשובות">
      <div className="volumes" role="group" aria-label="ארבעת חלקי השולחן ערוך">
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
      <div id="answer" className="answer" aria-live="polite">
        {edition.rabbi.resources
          .filter((item) => item.section)
          .map((item) => (
            <article hidden={item.section !== current} key={item.id}>
              <div className="running-head">
                שו״ת &nbsp; / &nbsp; {sections[item.section!]}
              </div>
              <h2>{item.title}</h2>
              {item.context && <p>{item.context}</p>}
              <blockquote>״{item.excerpt}״</blockquote>
              <a
                className="byline"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                לשאלה ולתשובה באתר ישיבה ↗
              </a>
            </article>
          ))}
      </div>
    </section>
  );
}

function Land({ edition, open }: Props) {
  const [current, select] = useState(0);
  const sources = edition.features.map((id) => resource(edition, id));
  return (
    <section id="land" className="land">
      <div>
        <h2>ארץ ישראל</h2>
        <div className="subjects" role="group" aria-label="נושאים בארץ ישראל">
          {sources.map(({ reference, id }, i) => (
            <button
              key={id}
              aria-controls="teaching"
              aria-pressed={i === current}
              onClick={() => select(i)}
            >
              {reference}
            </button>
          ))}
        </div>
        <div id="teaching" aria-live="polite">
          {sources.map((item, i) => (
            <article key={item.id} hidden={i !== current}>
              {item.excerpt ? (
                <blockquote>״{item.excerpt}״</blockquote>
              ) : (
                <p>{item.title}</p>
              )}
              <SourceLink item={item} open={open} className="byline">
                {item.format === "watch" ? (
                  <>
                    <Play size={18} fill="currentColor" aria-hidden />
                    {item.context}
                  </>
                ) : (
                  item.title + " ↗"
                )}
              </SourceLink>
            </article>
          ))}
        </div>
      </div>
      <div className="vineyard">
        <Vineyard />
      </div>
    </section>
  );
}

function Year({ edition, open }: Props) {
  return (
    <section className="year" id="library">
      <h2>שיעורים במעגל השנה</h2>
      <div className="seasons">
        {edition.seasons?.map((id) => {
          const item = resource(edition, id);
          return (
            <SourceLink item={item} open={open} key={id}>
              <Season id={id} />
              <h3>{item.title}</h3>
              <span>
                <Play size={14} fill="currentColor" aria-hidden />
                לצפייה
              </span>
            </SourceLink>
          );
        })}
      </div>
    </section>
  );
}

function LiorAbout({ edition }: { edition: Edition }) {
  return (
    <section id="about" className="about hebron-bio">
      <h2>{edition.rabbi.name}</h2>
      <div>
        <p>{edition.rabbi.bio}</p>
        <a href={edition.bioHref} target="_blank" rel="noreferrer">
          על הרב ופועלו ↗
        </a>
      </div>
    </section>
  );
}

export function Profile({
  edition,
  open,
  toggle,
  night,
}: SceneProps & Actions) {
  return (
    <main>
      <Scene edition={edition} toggle={toggle} night={night} open={open} />
      {edition.theme === "study" ? (
        <>
          <Desk edition={edition} open={open} />
          <StudyReader edition={edition} open={open} />
          <StudyAbout edition={edition} open={open} />
        </>
      ) : (
        <>
          <Land edition={edition} open={open} />
          <Responsa edition={edition} />
          <Year edition={edition} open={open} />
          <LiorAbout edition={edition} />
        </>
      )}
    </main>
  );
}
