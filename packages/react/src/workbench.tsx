import { useId } from "react";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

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

function Dial({
  x,
  y,
  angle,
  small = false,
}: {
  x: number;
  y: number;
  angle: number;
  small?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${small ? 0.66 : 1})`}>
      {range(17).map((i) => (
        <path
          key={i}
          transform={`rotate(${16 * i - 128})`}
          d={i % 4 ? "M0-19v-2" : "M0-19v-5"}
          stroke="#394554"
          strokeWidth="1.6"
        />
      ))}
      <ellipse cx="1" cy="4" rx="17" ry="16" fill="#43414b" opacity=".4" />
      <circle r="16" fill="#273745" />
      <g transform={`translate(-3 2) rotate(${angle})`}>
        <circle
          r="14"
          fill="#586976"
          stroke="#132838"
          strokeWidth="2"
          strokeDasharray="2 1"
        />
        <circle r="11" fill="#172d3c" stroke="#8e9a9a" />
        <path d="M0-14v10" stroke="#ffe4a5" strokeWidth="3" />
      </g>
    </g>
  );
}

export function Workbench() {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  return (
    <svg
      viewBox="0 0 620 395"
      role="img"
      aria-labelledby={id}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id={id}>
        כרכי תלמוד בבלי לצד משקף תנודות, מחוגה ושרטוטים על שולחן העבודה במכון לב
      </title>
      <style>{`
        @keyframes rk-scope-sweep { to { stroke-dashoffset: -100 } }
        @media (prefers-reduced-motion: no-preference) {
          .rk-scope-sweep { animation: rk-scope-sweep 2.8s linear infinite }
        }
      `}</style>
      <defs>
        <linearGradient id={id + "-walnut"} x2="0" y2="1">
          <stop stopColor="#89463b" />
          <stop offset="1" stopColor="#ca7950" />
        </linearGradient>
        <linearGradient id={id + "-enamel"} x2=".25" y2="1">
          <stop stopColor="#fbe5b0" />
          <stop offset="1" stopColor="#b8ae8c" />
        </linearGradient>
        <radialGradient id={id + "-screen"}>
          <stop stopColor="#21555a" />
          <stop offset="1" stopColor="#082e36" />
        </radialGradient>
        <pattern
          id={id + "-grid"}
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 14V0H14"
            fill="none"
            stroke="#68ceb2"
            strokeWidth="1"
            opacity=".47"
          />
        </pattern>
        <pattern
          id={id + "-draft"}
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 28V0H28" fill="none" stroke="#a7e4ef" opacity=".42" />
        </pattern>
        <path
          id={id + "-trace"}
          pathLength="100"
          d="M4 56C15 56 13 19 25 19S37 93 49 93 61 19 73 19 85 93 97 93 109 19 121 19Q129 19 136 56"
        />
      </defs>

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
      <path
        d="M180 252 322 188 620 214V246L512 301Z"
        fill="#462239"
        opacity=".6"
      />

      {/* A folded carrying handle, louvred steel case and rubber feet. */}
      <g fill="#121a2a">
        <path d="M238 228v29l34 4 11-8v-18ZM472 259v25l34 4 13-8v-21ZM572 230v17l25-9v-27Z" />
      </g>
      <path
        d="M239 57 310 13Q313 11 323 12L604 40Q614 41 614 51L606 227Q606 234 599 238L525 278Z"
        fill="#344a5a"
      />
      <path
        d="M239 57 310 13Q313 11 323 12L604 40Q611 41 612 45L536 93Z"
        fill="#9db2b2"
      />
      <path d="M256 48 544 78 595 46 307 17Z" fill="#77929a" />
      <g stroke="#304759" strokeWidth="2.6">
        {range(15).map((i) => (
          <path key={i} d={`M${302 + i * 6} ${44 + i * 0.6} l27-17`} />
        ))}
      </g>
      <path d="M380 49l16-10 94 10 10 12-15 3-91-9Z" fill="#32495a" />
      <path
        d="M383 48l10-13 9-4 81 8 13 17-8 4-11-11-74-8-10 11Z"
        fill="#172d3d"
      />
      <path
        d="M393 35l9-4 81 8 8 10"
        fill="none"
        stroke="#536774"
        strokeWidth="3"
      />
      <g transform="matrix(1 -.61 -.04 1 536 90)">
        <path
          d="M8 4v180h59V4Z"
          fill="#405c68"
          stroke="#213344"
          strokeWidth="2"
        />
        {range(10).map((i) => (
          <path
            d={`M18 ${22 + i * 7}h40`}
            key={i}
            stroke="#182e40"
            strokeWidth="4"
            strokeLinecap="round"
          />
        ))}
        <circle cx="38" cy="118" r="15" fill="#213545" />
        <circle cx="38" cy="118" r="9" fill="#778b8c" />
        <path d="M33 118h10" stroke="#293b49" strokeWidth="3" />
      </g>

      <g transform="matrix(1 .1 -.04 1 235 56)">
        <rect
          width="302"
          height="193"
          rx="12"
          fill="#22384b"
          stroke="#829eaa"
          strokeWidth="2"
        />
        <rect
          x="7"
          y="6"
          width="288"
          height="179"
          rx="7"
          fill={paint("enamel")}
        />
        <path d="M14 12H288M14 177H288" stroke="#958873" />
        <path
          d="M182 18v153M189 62h97M189 127h97M238 69v47"
          stroke="#7f7964"
          fill="none"
        />
        <rect x="16" y="18" width="158" height="136" rx="14" fill="#746e63" />
        <rect
          x="13"
          y="16"
          width="158"
          height="134"
          rx="14"
          fill="#243848"
          stroke="#3a5860"
          strokeWidth="3"
        />
        <g transform="translate(22 27)">
          <rect
            width="140"
            height="112"
            rx="16"
            fill={paint("screen")}
            stroke="#071f30"
            strokeWidth="3"
          />
          <rect width="140" height="112" rx="16" fill={paint("grid")} />
          <path d="M0 56H140M70 0v112" stroke="#82deb5" opacity=".42" />
          <path
            d="M0 56H140M70 0v112"
            stroke="#8dd5ab"
            strokeDasharray="1 3"
            strokeWidth="5"
            opacity=".6"
          />
          <g fill="none" strokeLinecap="round">
            <use
              href={`#${id}-trace`}
              stroke="#4affa5"
              strokeWidth="8"
              opacity=".13"
            />
            <use href={`#${id}-trace`} stroke="#6dffc1" strokeWidth="2.6" />
            <use
              className="rk-scope-sweep"
              href={`#${id}-trace`}
              stroke="#edffd6"
              strokeDasharray="7 93"
              strokeWidth="3.5"
            />
          </g>
          <path d="M5 40V19Q5 5 19 5H65Z" fill="#90e6d2" opacity=".1" />
        </g>
        <Dial x={213} y={42} angle={-40} small />
        <Dial x={262} y={42} angle={61} small />
        <Dial x={213} y={95} angle={32} />
        <Dial x={262} y={95} angle={-80} />
        <path
          d="M202 19h22m27 0h22m-69 101h18m31 0h18M197 135h22m37 0h22"
          stroke="#675f54"
          strokeWidth="3"
        />
        <path d="M235 23h5v27h-5Z" fill="#625f52" />
        <rect x="232" y="36" width="11" height="9" rx="2" fill="#d25834" />
        <rect x="20" y="159" width="63" height="11" rx="2" fill="#304658" />
        <path
          d="M25 165h5l3-4 5 7 3-3h6m6 0h24"
          stroke="#ffca6f"
          fill="none"
          strokeWidth="1.6"
        />
        {[113, 125, 137, 149].map((x, i) => (
          <rect
            key={x}
            x={x}
            y="158"
            width="9"
            height="12"
            rx="1"
            fill={i === 3 ? "#c94927" : "#374b54"}
          />
        ))}
        <circle
          cx="100"
          cy="164"
          r="5"
          fill="#ee6532"
          stroke="#783e2b"
          strokeWidth="2"
        />
        <circle cx="99" cy="163" r="2" fill="#ffde72" />
        {[207, 268].map((x, i) => (
          <g key={x} transform={`translate(${x} 155)`}>
            <circle r="13" fill="#344253" stroke="#f5d798" strokeWidth="2" />
            <circle r="9" fill="#a6a697" />
            <circle cx="-3" cy="2" r="7" fill={i ? "#141f30" : "#c83826"} />
          </g>
        ))}
        <path
          d="M231 158h13m-10 4h7m-5 4h3m-2-15v7"
          stroke="#565742"
          strokeWidth="1.7"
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
      <path d="M10 273 99 221 303 244 195 315Z" fill="#301d35" opacity=".65" />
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
      <g fill="none" strokeLinecap="round">
        <path
          d="M494 239C512 307 590 247 600 301S522 336 505 319"
          stroke="#182433"
          strokeWidth="6"
        />
        <path
          d="M433 233C421 286 478 298 534 290S578 337 527 346 458 345 435 334"
          stroke="#712236"
          strokeWidth="7"
        />
        <path
          d="M433 231C421 284 478 296 534 288S578 335 527 344 458 343 435 332"
          stroke="#ee6741"
          strokeWidth="4"
        />
        <path
          d="M505 319 419 294M434 333 354 316"
          stroke="#ded4a7"
          strokeWidth="2"
        />
        <path d="M505 319 442 301" stroke="#1d2934" strokeWidth="11" />
        <path d="M438 334 376 321" stroke="#c3322b" strokeWidth="11" />
        <path d="M449 297 446 307" stroke="#536877" strokeWidth="5" />
        <path d="M383 316 381 327" stroke="#ffa262" strokeWidth="5" />
      </g>
      <g fill="#ffda8c">
        <path d="M106 51q1 15 11 16-10 1-11 16-1-15-11-16 10-1 11-16M176 76q1 10 8 11-7 1-8 11-1-10-8-11 7-1 8-11" />
        <circle cx="159" cy="47" r="2.5" />
        <circle cx="67" cy="103" r="2" />
      </g>
    </svg>
  );
}
