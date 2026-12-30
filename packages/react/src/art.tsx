import { useEffect, useRef } from "react";
import type { Edition } from "./types";

export function Seal({ theme }: { theme: Edition["theme"] }) {
  return (
    <svg viewBox="0 0 60 48" aria-hidden="true" fill="currentColor">
      {theme === "study" ? (
        <>
          <path d="M2 11q13-2 26 7v24q-11-8-26-8zm56 0q-13-2-26 7v24q11-8 26-8z" />
          <path
            d="M10 4q13 1 20 10Q37 5 50 4M3 39q15 0 27 7 12-7 27-7"
            fill="none"
            strokeWidth="3"
            stroke="currentColor"
          />
          <path d="M14 15l7 2v20l-3-4-4 2z" fill="var(--accent)" />
        </>
      ) : (
        <>
          <circle cx="32" cy="18" r="16" fill="var(--accent)" />
          <path d="M1 36l19-16 10 8 10-12 18 15v8L40 24 31 35l-11-8L1 43zM9 44l12-12 10 9 10-12 16 15Z" />
        </>
      )}
    </svg>
  );
}

export function Heading({ edition }: { edition: Edition }) {
  const parts = edition.rabbi.name.split(" ");
  const first = parts.slice(0, -2).join(" ");
  const last = parts.slice(-2).join(" ");
  return (
    <>
      <span>{first}</span> {last}
    </>
  );
}

export function HebronTitle({ book }: { book: string }) {
  return (
    <span className="hebron-title">
      {book === "דבר חברון" ? (
        <>
          <b>דב</b>ר חברון
        </>
      ) : (
        book
      )}
    </span>
  );
}

// A single continuous strip from the crease of the open volume to the next chapter.
export function Bookmark() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const strip = ref.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const tip = strip.querySelector("polygon")!;
    const wide = strip.querySelector<SVGPathElement>(".wide")!;
    const narrow = strip.querySelector<SVGPathElement>(".narrow")!;
    const lengths = [wide.getTotalLength(), narrow.getTotalLength()];
    const compact = matchMedia("(max-width:760px)");
    let last: number | undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = strip.getBoundingClientRect();
      const fraction = reduce.matches
        ? 1
        : Math.max(0.04, Math.min(1, (innerHeight * 0.93 - top) / height));
      const mobile = compact.matches;
      const key = mobile ? -fraction : fraction;
      if (key === last) return;
      last = key;
      strip.style.setProperty("--left", String(1 - fraction));
      const line = mobile ? narrow : wide;
      const distance = lengths[mobile ? 1 : 0] * fraction;
      const point = line.getPointAtLength(distance),
        before = line.getPointAtLength(distance - 1);
      const angle =
        (Math.atan2(point.y - before.y, point.x - before.x) * 180) / Math.PI;
      tip.setAttribute(
        "transform",
        `translate(${point.x} ${point.y}) rotate(${angle}) scale(${mobile ? 1.59 : 1})`,
      );
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    reduce.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      reduce.removeEventListener("change", queue);
    };
  }, []);
  return (
    <svg
      ref={ref}
      className="bookmark"
      viewBox="0 0 1000 550"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="var(--accent)"
        strokeWidth="12"
        strokeDasharray="1"
        strokeDashoffset="var(--left,0)"
      >
        <path
          className="wide"
          d="M0 -1C0 90 207 17 207 118S173 215 190 309 216 430 216 530"
          pathLength="1"
        />
        <path
          className="narrow"
          d="M0 -1C0 86 -429 -20 -429 118S-455 261 -429 382 -429 511 -429 530"
          pathLength="1"
          strokeWidth="19"
        />
      </g>
      <polygon
        points="-1,-6 12,-6 5,0 12,6 -1,6"
        fill="var(--accent)"
        transform="scale(0)"
      />
    </svg>
  );
}
