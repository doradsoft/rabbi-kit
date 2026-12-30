import { useId, useEffect, useRef, useState } from "react";
import { X, ZoomIn } from "lucide-react";

import { Depths, depthsDescription } from "./depths";

function Volume({
  name,
  color,
  shade,
}: {
  name: string;
  color: string;
  shade: string;
}) {
  return (
    <g>
      <path fill={shade} d="M0 0h164l83-57v41l-83 57H0Q-8 21 0 0Z" />
      <path fill="#edce8d" d="M164 4l81-55v29l-81 56Z" />
      <path fill="#c99865" d="M164 4l81-55v6l-81 56Z" />
      <path
        d="M165 18l56-38m-23 27 47-32m-80 55 20-14"
        stroke="#ae7149"
        strokeWidth="1.2"
      />
      <path fill={color} d="M0 0l83-57h164L164 0Z" />
      <g transform="matrix(1 0 -1.456 1 83 -57)" fill="none" stroke="#edb25d">
        <path d="M8 4h148v49H8zM14 8h136v41H14z" />
        <path d="M14 16q15 0 15-8m121 8q-15 0-15-8M14 41q15 0 15 8m121 0q0-8 15-8" />
        <path
          d="M49 28q24-3 33-16 10 13 33 16-23 4-33 17-9-13-33-17Z"
          fill={shade}
        />
        <path
          d="M63 28q10-1 19-10 10 9 20 10-10 2-20 11-9-9-19-11Z"
          fill="#edb25d"
        />
      </g>
      <rect width="168" height="41" x="-4" rx="6" fill={shade} />
      <rect width="168" height="35" x="-4" rx="6" fill={color} />
      <path d="M2 3H160M2 31H160" stroke="#ffbe7b" opacity=".4" />
      <path d="M37 6h86v26H37z" fill={shade} stroke="#e7ab62" />
      {[7, 29, 131, 153].map((x) => (
        <path
          key={x}
          transform={`translate(${x})`}
          d="M0 0q-4 16 0 38M4 0q-4 16 0 38"
          fill="none"
          stroke="#f0b761"
          strokeWidth="1.6"
        />
      ))}
      {[18, 142].map((x) => (
        <path
          key={x}
          transform={`translate(${x} 19)`}
          d="M0-10Q1-2 5 0 1 2 0 10-1 2-5 0-1-2 0-10"
          fill="#ffd991"
        />
      ))}
      <text
        x="80"
        y="25"
        textAnchor="middle"
        direction="rtl"
        fill="#ffdda1"
        fontFamily="var(--book, serif)"
        fontSize="18"
        fontWeight="700"
      >
        {name}
      </text>
    </g>
  );
}

export function Workbench() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [portrait, setPortrait] = useState(false);
  useEffect(() => {
    if (!expanded) return;
    const narrow = matchMedia("(max-aspect-ratio: 4/5)");
    const layout = () => setPortrait(narrow.matches);
    layout();
    narrow.addEventListener("change", layout);
    dialog.current?.showModal();
    return () => narrow.removeEventListener("change", layout);
  }, [expanded]);

  return (
    <div className="instrument">
      <button
        className="enlarge"
        aria-label="הגדלת האיור מהאטום אל עשר הספירות"
        aria-haspopup="dialog"
        onClick={() => setExpanded(true)}
      >
        <DeskDrawing />
        <ZoomIn aria-hidden />
      </button>
      <dialog
        className="rk-sheet depths"
        ref={dialog}
        onClose={() => setExpanded(false)}
        aria-label="במעמקי החומר"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button
          className="rk-close"
          aria-label="סגירה"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {expanded && (
          <svg
            role="img"
            aria-label={depthsDescription}
            viewBox={portrait ? "0 -8 365 851" : "0 -12 640 462"}
          >
            <Depths portrait={portrait} />
          </svg>
        )}
        <p>
          במעמקי החומר נפגשים הרוחני שבגשמי והגשמי שברוחני בהופעת עשר הספירות.
        </p>
      </dialog>
    </div>
  );
}

function DeskDrawing() {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  return (
    <svg
      viewBox="0 0 640 630"
      role="img"
      aria-labelledby={id}
      aria-describedby={id + "-principle"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id={id}>במעמקי החומר, מהאטום אל עשר הספירות</title>
      <desc id={id + "-principle"}>{depthsDescription}</desc>
      <defs>
        <linearGradient id={id + "-walnut"} x2="0" y2="1">
          <stop stopColor="#89463b" />
          <stop offset="1" stopColor="#ca7950" />
        </linearGradient>

        <pattern
          id={id + "-draft"}
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 28V0H28" fill="none" stroke="#a7e4ef" opacity=".42" />
        </pattern>
      </defs>
      <Depths />
      <g transform="translate(8 310) scale(1 .795)">
        {/* An open corner of the worktop. */}
        <path d="M0 294 208 168 620 209V371Z" fill={paint("walnut")} />
        <path d="M0 294 620 367V395L0 317Z" fill="#683334" />
        <path d="M0 294 620 367" stroke="#e49a62" strokeWidth="3" />
        <path
          d="M4 313 620 390M65 309l271 33m132 15 137 17M9 303l49 6"
          stroke="#402532"
          strokeWidth="2"
        />
        <g fill="none" strokeLinecap="round">
          <path
            d="M23 283 538 344Q582 349 620 344M589 353l31 4M117 232l503 56M155 205l465 55M44 272l576 68"
            stroke="#8f473d"
            strokeWidth="2"
          />
          <path
            d="M470 321q35 6 78 6t72 7m-60-25 60 7M77 295l105 13M12 290l80 9"
            stroke="#eaa364"
            strokeWidth="1.5"
          />
        </g>

        {/* Blueprint in the same plane as the worktop. */}
        <g transform="matrix(1 .1 -.98 .56 319 260)">
          <path d="M0 3H273V116H0Z" fill="#723634" />
          <path
            d="M0 0H273V112H0Z"
            fill="#275785"
            stroke="#9cc8de"
            strokeWidth="2"
          />
          <path d="M0 0H273V112H0Z" fill={paint("draft")} />
          <g stroke="#9acee7" strokeWidth="1.4" fill="none">
            <path d="M7 7H266V105H7ZM197 105V84H266M197 94H266M244 84V105" />
            <circle cx="93" cy="55" r="36" />
            <circle cx="93" cy="55" r="28" />
            <circle cx="93" cy="55" r="11" />
            <path d="M43 55H148M93 12V98M143 20H181V90H143ZM143 37H181M143 73H181M154 20V90M168 20V90" />
            <path d="M194 18h54m-54 6h23m-13 65h28m-28 10h14" />
          </g>
        </g>
        <path
          d="M10 273 99 221 303 244 195 315Z"
          fill="#301d35"
          opacity=".65"
        />
        <g transform="matrix(1 .17 0 1 25 240)">
          <Volume name="סנהדרין" color="#923447" shade="#5e2338" />
        </g>
        <g transform="matrix(.98 .12 0 1 43 204)">
          <Volume name="בבא בתרא" color="#ad4435" shade="#6c2932" />
        </g>
        <g transform="matrix(.95 .16 0 1 23 159)">
          <Volume name="שבת" color="#c94536" shade="#832639" />
        </g>
        <path
          d="M183 194l24-13q4 9-3 20l-5 13-6-5-12 10q9-17 2-25"
          fill="#dfaa45"
        />

        {/* Brass drafting compass and sharpened cedar pencil. */}
        <g transform="translate(391 284) rotate(-11)">
          <path d="M0 5l-100 7M0 5l-58 36" stroke="#132942" strokeWidth="7" />
          <path
            d="M-43-8q0 17 13 33"
            stroke="#b38650"
            strokeWidth="4"
            fill="none"
          />
          <path
            d="M0-5 -82 1 -106 9 -80 7 0 5M0-3 -58 30 -69 45 -50 35 3 4"
            fill="#e4a753"
          />
          <path
            d="M-101 7 -4 0M-59 34 0 0"
            fill="none"
            stroke="#fff1ae"
            strokeWidth="2"
          />
          <path d="M0 0 18-6" stroke="#c68b53" strokeWidth="8" />
          <circle r="9" fill="#f3c46e" stroke="#875549" strokeWidth="2" />
          <circle r="4" fill="#344453" />
        </g>
        <g transform="translate(92 296) rotate(9)">
          <path d="M0 10H154" stroke="#743735" strokeWidth="5" />
          <path d="M0 0H139L156 5 139 10H0Z" fill="#f9d99b" />
          <path d="M9 0h130v9H9Z" fill="#ffb942" />
          <path d="M9 7h130" stroke="#d77029" strokeWidth="4" />
          <rect width="13" height="10" rx="2" fill="#d8554a" />
          <path d="M12 0h10v10H12Z" fill="#eaebcd" />
          <path d="M150 3l7 2-7 2" fill="#25172a" />
        </g>
      </g>
    </svg>
  );
}
