import { useId } from "react";
import { Vineyard } from "./vineyard";

// One continuous, north-up silhouette, drawn as a relief illustration.
const coast =
  "M95 55Q96 63 92 73C94 80 91 85 81 83L80 89Q81 107 73 132L64 164Q53 203 12 252";
const outline =
  coast +
  "L36 316 48 346 62 391 72 420 76 446 82 449 86 442 87 420 92 403 93 388 103 356 105 334 112 319 114 291 122 273 124 257 130 235 134 207 136 179 140 161 138 146 141 125 139 113 143 96 157 96 170 88 169 71 173 57 168 46 166 29 163 22 152 35 149 26 145 26 141 44 133 54 124 57 115 53 105 55Z";

function Mediterranean() {
  return (
    <g>
      <path d={coast + "Q61 172 61 118T95 55"} fill="#297a83" />
      {[6, 13, 21, 30, 40].map((x, i) => (
        <path
          key={x}
          d={coast}
          transform={`translate(${-x} ${-x * 0.84})`}
          stroke={i % 2 ? "#90ded3" : "#4fb5bd"}
          strokeWidth={i === 0 ? 2 : 1}
          strokeOpacity={1 - i * 0.16}
          strokeDasharray="41 3 9 2 28 8"
          fill="none"
        />
      ))}
      <g stroke="#79b7bd" fill="none" strokeLinecap="round" strokeWidth="1.3">
        {[
          [19, 95],
          [34, 64],
          [5, 127],
          [28, 140],
          [17, 171],
          [10, 206],
        ].map(([x, y]) => (
          <path
            key={y}
            transform={`translate(${x} ${y})`}
            d="M0 0q4 4 8 0 4 4 8 0M4 5q4 4 8 0"
          />
        ))}
      </g>
      <path d="M81 450q-9 20-1 19l2-10 2 2 1-15Z" fill="#53bfb9" />
    </g>
  );
}

function Highlands() {
  return (
    <g>
      <path fill="#587751" d="M75 90Q141 71 183 84V13H90Z" />
      <path
        fill="#264d43"
        d="M94 66l14-7 5 6 19-19 9 15 23-30 7 31-15 14-9-14-15 17-4-12-8 10-14-7-5 5Z"
      />
      <path
        fill="#aeaf52"
        d="M90 67l19-9-3 8 22-19-10 18 19-8-6 10-13-2-13 12ZM92 83l14-11 15 4 5-7-4 12ZM117 93l12-13 7 14Z"
      />
      <path
        fill="#f8d970"
        d="M93 59l14-4-7 7ZM111 64l10-10-6 10Zm-6 12 10 1-17 6ZM135 75l6-22 4 22ZM113 89l12-6-2 5Z"
      />
      <path fill="#367066" d="M146 80l18-30 12 8-7 28-23 11Z" />
      <path
        fill="#9caa58"
        d="M151 73l13-24 11 6-13 2ZM151 87l8-12 5 6 7-8-1 14-8-3-12 14Z"
      />
      <path fill="#92aaa1" d="M137 57l26-39 15 42-16-14-8 6-4-4Z" />
      <path fill="#fff1c8" d="M143 54l19-36 11 26-9-8-3 7-2-7-5 8-1-4Z" />
      <path
        fill="#325544"
        d="M77 82l11 2 16 22-15 13-7-15ZM81 125q26-24 30-28l15 17-8 17-11-7-10 12Z"
      />
      <path
        fill="#719044"
        d="M77 84l19 19-11-6 3 8-10 4ZM91 120l22-22-9 22-6-3-13 15Z"
      />
      <path
        fill="#ffc968"
        d="M89 92l22 5-11 9ZM77 123l9-12 18-6ZM107 101l27-6-7 13-7-6ZM103 121l10-15-1 10Z"
      />
      {/* The central ridge and its western slopes. */}
      <path
        fill="#77833d"
        d="M71 162l10-32 17 6 26-29 4 14-2 33-17 43-24 47-28-12 2-24 13-15-6-7Z"
      />
      <path
        fill="#335949"
        d="M86 157l13-25 5 3 14-17-8 21-8 3-7 16ZM114 155l-6 18-7-1-9 19 8-28 7-9 11-20 3 6ZM65 221l11-27 6 3 17-15-5 14-17 13Z"
      />
      <path
        fill="#e7b74d"
        d="M76 135l14-8-10 21ZM86 154l5-14 8-11ZM90 171l6-22 8-3ZM81 188l13-19-8 19ZM101 163l19-32-2 11ZM63 206l8-17 11-4Z"
      />
      <path
        fill="#97613a"
        d="M141 93l-5 13-13 29 2 5-14 18 7 3-17 26 10-7-22 35-12 24 18-10-3 15 10-5 20-10 20-75Z"
      />
      <path
        fill="#d99444"
        d="M130 114l-4 30-17 32 17-21-12 31 10-8-1 10-29 23 8-15-13 34 27-12-17 24 25-7 15-37 7-102Z"
      />
      <path
        fill="#f6c75a"
        d="M132 135l-3 28-5 13 7-8-6 29-12 16 12-6-8 20-9 7 11-5-11 23 20-3 24-140Z"
      />
      <path
        d="M41 233l34-78M52 219l22-5M57 206l19-5M62 197l14-5M68 182l17-10M71 171l13-10M75 155l10-8"
        stroke="#e7cc6d"
        strokeWidth="2"
        fill="none"
      />
      <path
        fill="#355541"
        d="M80 231l6-17 5 3 5-13-3 19-17 14ZM104 190l9-23 1 14Z"
      />
    </g>
  );
}

function Negev() {
  return (
    <g>
      <path
        fill="#d58a40"
        d="M0 258l24-20 27 9 18-21 26 16 15-10 24 6-50 217-12 3Z"
      />
      <path
        fill="#f0b44f"
        d="M8 252l36-15 30 2 10-10 20 10-49 28-13 7 2-9-23 6Z"
      />
      <path
        fill="#ffe18a"
        d="M16 249l53-5-43 13ZM17 262l55-13-39 17ZM31 280l68-37-21 19Z"
      />
      <path
        fill="#a85a36"
        d="M24 302l61-39-15 23 12-2-28 33 39-19-12 30-38 35Z"
      />
      <path
        fill="#f9c266"
        d="M24 307l55-35-42 41-7 1ZM29 320l28-12-16 14ZM52 327l37-31 2 11Z"
      />
      <path fill="#f2a94f" d="M35 346l65-41-38 35 23-4 19-13-12 34-41 38Z" />
      <path
        fill="#a64c32"
        d="M45 344l38-19-14 14 17-2-10 11 23-9-41 33 9-24Z"
      />
      <path
        fill="#ffe993"
        d="M48 345l39-24-21 22 21-8-18 13 5-7-21 10 21-21ZM53 365l25-15-11 10Z"
      />
      <path
        fill="#ae5332"
        d="M92 277l16-24-3 23 10-4-34 34 10-18-15 7ZM61 401l20-40 7-7-5 34 14-19-10 48-9 35-20-9Z"
      />
      <path
        fill="#ffcc6b"
        d="M122 277l-4-11-23 50 14-10-16 31-1 22-9 33 9-8-13 41 5 28 58-159Z"
      />
      <path fill="#813c30" d="M65 387l6 9 7-12-4 34 13-17-13 43Z" />
      <path
        fill="#f8ac58"
        d="M60 404l15-30-7 25 9-11-13 29ZM70 430l15-24-10 34Z"
      />
    </g>
  );
}

function Lakes() {
  return (
    <g fill="#278795" stroke="#a5e0c3" strokeWidth=".9">
      <path
        d="M148 43q-8 6-5 16t-2 21m1 13q-5 6-2 11 3 7 0 14-2 4 0 8 2 9-3 18l2 11-3 14 1 12-4 22"
        stroke="#237d89"
        strokeWidth="2.4"
        fill="none"
      />
      <path d="M137 77l5 1 4-3 3 6q0 5-4 9l-3 6-4-5q-6-8-1-14Z" />
      <path d="M126 209l5-7 9 2q-2 31-10 41l-7 2 2-10-4-2-1-9 4-6Z" />
      <path d="M120 250l10-1-5 19-8 7 2-14-2-3Z" />
      <path d="M136 80l2 6m-14 143 5-18 3-5m-11 48-1 9" fill="none" />
    </g>
  );
}

export function LandOfIsrael() {
  const id = useId();
  return (
    <svg viewBox="0 0 710 545" role="img" aria-labelledby={id}>
      <title id={id}>
        ארץ ישראל השלימה, מן החרמון ועד אילת. מול חברון נפרשים כרמי ההר.
      </title>
      <defs>
        <path id={id + "-land"} d={outline} />
        <clipPath id={id + "-relief"}>
          <use href={"#" + id + "-land"} />
        </clipPath>
      </defs>
      <g transform="translate(16 4) scale(1.43 1.14)">
        <Mediterranean />
        <use
          href={"#" + id + "-land"}
          transform="translate(1 3)"
          fill="#955438"
          stroke="#955438"
          strokeWidth="3"
        />
        <use
          href={"#" + id + "-land"}
          fill="#b1af51"
          stroke="#f7d185"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <g clipPath={`url(#${id}-relief)`} className="orchards">
          <Highlands />
          <Negev />
        </g>
        <Lakes />
      </g>
      <g transform="translate(225 184) scale(.715)">
        <Vineyard />
      </g>
      <g fill="none" stroke="#fbd48d" strokeWidth="1.95">
        <path d="M249 29l23 16h34M170 233l48-66h32M152 265l68-56h30M132 515l36-19h36" />
      </g>
      <g
        textAnchor="end"
        direction="rtl"
        fill="#ffdfa3"
        fontFamily="var(--book)"
        fontSize="30"
        fontWeight="650"
      >
        <text x="314" y="53">
          החרמון
        </text>
        <text x="258" y="175">
          ירושלים
        </text>
        <text x="258" y="217">
          חברון
        </text>
        <text x="212" y="504">
          אילת
        </text>
      </g>
      <g stroke="#fff3bb" strokeWidth="3">
        <circle cx="170" cy="233" r="6" fill="#4c3135" />
        <circle cx="152" cy="265" r="10" fill="#a12d27" />
        <circle cx="152" cy="265" r="1.5" fill="#fff3bb" />
      </g>
    </svg>
  );
}
