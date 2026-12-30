"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Play } from "lucide-react";
import { Bookmark, Heading, HebronTitle } from "./art";
import { Study } from "./study";
import { Hills } from "./hebron";
import { Workbench } from "./workbench";
import { SourceLink } from "./library";
import { LandOfIsrael } from "./israel";
import { Season } from "./seasons";
import { Evening } from "./evening";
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
    const cave = panel.querySelector(".sanctuary")!;
    const land = panel.parentElement!.querySelector("#land")!;
    const panorama = land.querySelector(".panorama")!;
    const hebron = panorama.querySelector(".hebron-point")!;
    const beam = panorama.querySelector(".hebron-beam polygon")!;
    let frame = 0;
    let previousOffset: number | undefined;
    const paint = () => {
      frame = 0;
      const box = panel.getBoundingClientRect();
      const offset = reduced.matches
        ? 0
        : Math.min(box.height, Math.max(0, -box.top));
      if (offset === previousOffset) return;
      previousOffset = offset;
      panel.style.setProperty("--depth", offset + "px");

      // The city moves in parallax. Trace the light up to the two faces
      // of the enclosure, even as the panorama shifts on narrower screens.
      const base = panorama.getBoundingClientRect();
      const spot = hebron.getBoundingClientRect();
      const walls = cave.getBoundingClientRect();
      const x = spot.left + spot.width / 2 - base.left;
      const y = spot.top + spot.height / 2 - base.top;
      const point = (a: number, b: number) =>
        [
          walls.left - base.left + a * walls.width,
          walls.top - base.top + b * walls.height,
        ].join(",");
      beam.setAttribute(
        "points",
        `${x - 2},${y} ${point(0.33, 0.903)} ${point(0.62, 0.84)} ${point(0.95, 0.946)} ${x + 2},${y}`,
      );
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    const resize = new ResizeObserver(() => {
      previousOffset = undefined;
      queue();
    });
    resize.observe(panel);
    resize.observe(land);
    resize.observe(panorama);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    reduced.addEventListener("change", queue);
    return () => {
      resize.disconnect();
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
          {edition.campusFilm && (
            <SourceLink
              item={edition.campusFilm}
              open={open}
              className="campus-link"
            >
              <span className="visually-hidden">סרטון בית המדרש במכון לב</span>
            </SourceLink>
          )}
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
      <Workbench />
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
  const chapters = edition.chapters ?? [];
  const last = chapters.length;
  useEffect(() => {
    let frame = 0;
    const readAnchor = () => {
      cancelAnimationFrame(frame);
      if (location.hash === "#about") turn({ chapter: last, direction: 0 });
      if (location.hash === "#library") turn({ chapter: 0, direction: 0 });
      // The last spread can grow after hydration on narrow screens.
      if (location.hash === "#about")
        frame = requestAnimationFrame(() =>
          document.getElementById("about")?.scrollIntoView(),
        );
    };
    readAnchor();
    window.addEventListener("hashchange", readAnchor);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", readAnchor);
    };
  }, [last]);
  const titles = [...chapters.map((ch) => ch.title), "על הרב"];
  const destination = (by: number) =>
    (chapter + by + titles.length) % titles.length;
  const move = (by: number) => {
    const next = destination(by);
    turn({ chapter: next, direction: Math.sign(by) });
    if (next === last || location.hash === "#about")
      history.replaceState(
        history.state,
        "",
        next === last ? "#about" : "#library",
      );
  };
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
      <span className="endpaper-anchor" id="about" aria-hidden />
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
          {titles.map((title, i) => (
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
                    {item.question && (
                      <p className="inquiry">{item.question}</p>
                    )}
                    <span className="leaf-link">
                      {watch ? (
                        <>
                          <Play size={15} fill="currentColor" aria-hidden />
                          לצפייה בשיחה
                        </>
                      ) : (
                        <>{item.context} ↗</>
                      )}
                    </span>
                  </SourceLink>
                );
              })}
            </div>
          ))}
          <Endpapers edition={edition} open={open} hidden={chapter !== last} />
        </div>
      </div>
      <a href="#top" className="return">
        לראש העמוד ↑
      </a>
    </section>
  );
}

function Endpapers({ edition, open, hidden }: Props & { hidden: boolean }) {
  return (
    <div className="leaves endpapers" hidden={hidden}>
      <article className="leaf graduation">
        <span className="rubric">
          מכון לב<b>ט</b>
        </span>
        <h3>{edition.rabbi.name}</h3>
        <p>
          יותר מארבעים וחמש שנה עמד הרב בר חיים בראש בית המדרש במכון לב
          בירושלים. מתלמידיו צמחו תלמידי חכמים שעוסקים בהנדסה ובמדע.
        </p>
        <p>כמה פעמים בשנה היה הרב שב ומלמד גם את בוגרי המכון.</p>
        <div className="references">
          {edition.campusFilm && (
            <SourceLink item={edition.campusFilm} open={open}>
              <Play size={14} fill="currentColor" aria-hidden />
              בית המדרש
            </SourceLink>
          )}
          <a
            href="https://www.jct.ac.il/media/1267/perspective15.pdf#page=3"
            target="_blank"
            rel="noreferrer"
          >
            מדברי נשיא המכון ↗
          </a>
        </div>
      </article>
      <article className="leaf dedication">
        <span className="rubric">
          ספרי הרב<b>י</b>
        </span>
        <h3>מאורות נתן</h3>
        <div className="subtitle">עיוני סוגיות ובירורי הלכה</div>
        <div className="imprint">ירושלים, תשע״ה</div>
        <PrinterMark />
        <p>
          לקראת פרישתו כינס הרב בספר את חידושיו בגמרא ובהלכה כדי להשאיר מתורתו
          בידי תלמידיו ובני משפחתו. את עיוניו בפרשות ובמועדים כינס בספרי ״הגיון
          לבב״.
        </p>
        <div className="references">
          <a href={edition.bioHref} target="_blank" rel="noreferrer">
            על הספר ב״המעין״ ↗
          </a>
        </div>
      </article>
    </div>
  );
}

function PrinterMark() {
  return (
    <svg
      viewBox="0 0 164 26"
      aria-hidden="true"
      className="printer-mark"
      fill="currentColor"
    >
      {[1, -1].map((side) => (
        <g key={side} transform={`translate(82 13) scale(${side} 1)`}>
          <path d="M8 0Q29-11 36-3T79 0Q47 8 36 0T8 0M11 1Q24 0 31 9Q17 8 11 1M6-2Q12-12 25-11L6-2M41-3q13-10 21-3Q49-2 41-3" />
          <path d="m0-8 6 8-6 8z" />
        </g>
      ))}
    </svg>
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
            aria-label={`${edition.book} ${title}`}
            aria-controls="answer"
            aria-pressed={current === key}
            onClick={() => select(key)}
          >
            <HebronTitle book={edition.book} />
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
        <h2>הארץ המובטחת</h2>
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
      <div className="panorama">
        <svg className="hebron-beam" aria-hidden="true">
          <polygon />
        </svg>
        <LandOfIsrael />
      </div>
    </section>
  );
}

// Each opening looks out at a different hour, from right to left.
function WindowHills({ id }: { id: string }) {
  const night = id === "seder" || id === "blessings";
  return (
    <svg
      className="window-sky"
      viewBox="0 0 240 180"
      fill="currentColor"
      aria-hidden
    >
      {night ? (
        Array.from({ length: 18 }, (_, i) => (
          <circle
            key={i}
            cx={(17 + i * 61) % 240}
            cy={(i * 19 + 8) % 62}
            r={i % 3 ? 1.15 : 1.85}
            fill="#ffdc93"
            opacity={i % 4 ? 0.6 : 1}
          />
        ))
      ) : (
        <g fill="#fff2c2" opacity=".8">
          <path d="M80 36H-6V24q19-7 34 0 13-10 28 5 12-2 24 7Zm64-22h110V4Q237-8 219 0q-14-12-34 5-10-2-19 6Z" />
          <path d="M21 44h37m110-23h41" stroke="#fff4ce" strokeWidth="2" />
        </g>
      )}
      <g
        transform={
          id === "purim" || id === "blessings"
            ? "translate(240) scale(-1 1)"
            : undefined
        }
      >
        <path
          fill={night ? "#955e62" : "#c98458"}
          d="M-4 50Q44 22 103 44T244 48v102H-4Z"
        />
        <path
          fill={night ? "#674c60" : "#a56149"}
          d="M-8 66Q49 89 145 50T247 39V145H-8Z"
        />
        <g fill={night ? "#644458" : "#b46c52"}>
          <path d="M11 68V47h14V37h18v9h10v38H11Z" />
          <path
            d="M12 46h14V38h12v21h8v7H12Z"
            fill={night ? "#bd8063" : "#ffe7a4"}
          />
          <path
            d="M30 44h3v5h-3zm-11 6h3v6h-3z"
            fill={night ? "#ffdf86" : "#754156"}
          />
        </g>
        <path
          fill={night ? "#3c4052" : "#725454"}
          d="M0 65Q38 56 95 77T240 63V180H0Z"
        />
        <path
          d="M178 70q33-10 62-19M187 75l53-16M194 80l46-14M0 75l42 5M0 84l52 5"
          fill="none"
          stroke={night ? "#b97967" : "#f5ad6a"}
          strokeWidth="2"
        />
        <path
          d="M58 84Q43 78 60 15 72 68 58 84M73 90Q62 76 75 35q13 43-2 55M195 90Q183 80 197 35q12 46-2 55"
          fill="#314041"
        />
        <path
          d="M0 106Q147 109 240 90v90H0z"
          fill={night ? "#825452" : "#c37b4d"}
        />
        <path d="M0 139H240V184H0Z" fill={night ? "#b96e48" : "#eea864"} />
        <path d="M0 139H240" stroke="#ffca81" strokeWidth="4" />
      </g>
    </svg>
  );
}

function Year({ edition, open }: Props) {
  return (
    <section className="year" id="library">
      <h2>שיעורים לפרשות ולמועדים</h2>
      <div className="arcade">
        {edition.seasons?.map((id) => {
          const item = resource(edition, id);
          return (
            <SourceLink item={item} open={open} key={id}>
              <div className="arch" aria-hidden="true">
                <WindowHills id={id} />
                <Season id={id} />
                <span className="play">
                  <Play size={18} fill="currentColor" />
                </span>
              </div>
              <h3>
                <span className="visually-hidden">לצפייה בשיעור </span>
                {item.title}
              </h3>
            </SourceLink>
          );
        })}
      </div>
    </section>
  );
}

function LiorAbout({ edition }: { edition: Edition }) {
  const letter = edition.letter;
  return (
    <section id="about" className="farewell" aria-label="על הרב">
      <div className="goodbye">
        <h2 className="visually-hidden">{edition.rabbi.name}</h2>
        <p>
          <a href={edition.bioHref} rel="noreferrer" target="_blank">
            הרב דוב ליאור
          </a>{" "}
          הגיע לקריית ארבע ללמד בישיבת ניר. בשנת תשל״ו החל לכהן כרב המקום. כעבור
          קרוב לארבעים שנה, ערב המעבר לירושלים, נזכר במכתבו לתושבים בלידות
          ובחתונות שחגג עמם.
        </p>
        {letter && (
          <figure>
            <blockquote>״{letter.text}״</blockquote>
            <figcaption>
              <a href={letter.href} target="_blank" rel="noreferrer">
                מתוך מכתב הפרידה לתושבי קריית ארבע וחברון, תשע״ה ↗
              </a>
            </figcaption>
          </figure>
        )}
      </div>
      <Evening />
      <a href="#top" className="return">
        לראש העמוד ↑
      </a>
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
