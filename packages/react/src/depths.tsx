import { useId } from "react";

// SVG positions are physical, with Chochmah and Chesed to the viewer's right.
const tree = [
  ["כתר", 153, 42],
  ["חכמה", 253, 91],
  ["בינה", 53, 91],
  ["חסד", 253, 170],
  ["גבורה", 53, 170],
  ["תפארת", 153, 207],
  ["נצח", 253, 252],
  ["הוד", 53, 252],
  ["יסוד", 153, 289],
  ["מלכות", 153, 368],
] as const;

export const depthsDescription = [
  "מבט אל תוך האטום, אל גרעינו ואל הקווארקים שבפרוטון.",
  "קו אור מחבר את מעמקי החומר אל מלכות, בתחתית אילן עשר הספירות.",
  "הספירות מלמעלה למטה הן " + tree.map(([name]) => name).join(", ") + ".",
].join(" ");

function Sefirot({ id }: { id: string }) {
  const gilded = `url(#${id}-gold)`;
  return (
    <g>
      <g stroke={gilded} fill="none" strokeWidth="2">
        <path d="M153 42 53 91V252L153 368 253 252V91ZM53 91H253L153 207 53 91M53 170H253L153 207 53 170M53 252L153 207 253 252 153 289ZM153 42V368" />
        <path
          d="M153 42C-12 39 1 281 153 368 305 281 318 39 153 42"
          opacity=".44"
          strokeDasharray="3 7"
        />
      </g>
      <g stroke="#fccc77" strokeWidth="1.6" fill="none">
        <path d="M121 16Q153 2 185 16M123 12l-2-7m62 7 2-7M153 7V0" />
        <path d="M133 119q20 20 40 0M138 117q15 15 30 0" />
      </g>
      {tree.map(([label, x, y], i) => {
        const r = i === 5 ? 39 : i === 9 ? 35 : 32;
        return (
          <g key={label} transform={`translate(${x} ${y})`}>
            <circle
              r={r + 22}
              fill={`url(#${id}-aura)`}
              className="sefirah-glow"
              style={{ animationDelay: (9 - i) * 0.31 + "s" }}
            />
            <circle
              r={r + 4}
              fill="#412f46"
              stroke="#c28a56"
              strokeWidth="1.4"
            />
            <circle r={r} fill={gilded} stroke="#ffe09e" strokeWidth="1.3" />
            <circle
              r={r - 4}
              fill={i === 9 ? "#833e28" : "#262442"}
              stroke="#865236"
            />
            <path
              d={`M-${r} 0l4-4 4 4-4 4ZM${r} 0l-4-4-4 4 4 4Z`}
              fill="#ffde9e"
            />
            <text y="7" fontSize={label.length > 4 ? 19 : 21} fill="#ffdf94">
              {label}
            </text>
          </g>
        );
      })}
    </g>
  );
}

const particles = [
  [-14, -16],
  [12, -18],
  [23, 6],
  [2, 20],
  [-22, 11],
  [1, -1],
] as const;
function Nucleus({ id }: { id: string }) {
  return (
    <g>
      {particles.map(([cx, cy], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r="15"
          fill={`url(#${id}-${i % 2 ? "coral" : "pearl"})`}
          stroke="#372944"
          strokeWidth=".85"
        />
      ))}
    </g>
  );
}

function Atom({ id }: { id: string }) {
  return (
    <g transform="translate(498 103)">
      <circle r="113" fill={`url(#${id}-mist)`} />
      {[24, 84, 144].map((angle, i) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <ellipse
            rx="97"
            ry="38"
            fill="none"
            stroke="#89d7da"
            strokeWidth="2.4"
          />
          <g
            className="electron"
            style={{
              animationDelay: -i * 2.6 - 0.3 + "s",
              offsetDistance: [5, 35, 70][i] + "%",
            }}
          >
            <circle r="13" fill="#a1fff0" opacity=".24" />
            <circle r="7.5" fill="#ccffde" />
          </g>
        </g>
      ))}
      <g transform="scale(.59)">
        <Nucleus id={id} />
      </g>
    </g>
  );
}

function Proton({ id }: { id: string }) {
  return (
    <g transform="translate(524 365)">
      <circle r="76" fill="#ec704d" opacity=".15" />
      <circle
        r="69"
        fill={`url(#${id}-membrane)`}
        stroke="#ffa376"
        strokeWidth="3"
      />
      <circle
        r="61"
        fill="none"
        stroke="#ffdf94"
        strokeDasharray="1 6"
        strokeWidth="2"
      />
      <g className="quarks">
        <path
          fill="none"
          stroke="#ffe9a3"
          strokeWidth="3"
          strokeDasharray="6 4"
          d="M-26-16Q-4 8 26-16Q3-14 0 31Q6-3-26-16"
        />
        {[-30, 90, 210].map((a, i) => (
          <g key={a} transform={`rotate(${a}) translate(32 0) rotate(${-a})`}>
            <circle
              r="22"
              stroke="#fff2c3"
              strokeWidth="1.5"
              fill={`url(#${id}-${i === 1 ? "aqua" : "violet"})`}
            />
          </g>
        ))}
      </g>
    </g>
  );
}

export function Depths({ portrait = false }: { portrait?: boolean }) {
  const matter = portrait ? "translate(-275 0)" : undefined;
  const id = useId();
  const colors = [
    ["pearl", "#fffdd1", "#b5d0ce", "#668598"],
    ["coral", "#ffe29b", "#ef8357", "#9d3740"],
    ["membrane", "#ffc882", "#d36a50", "#8f3c46"],
    ["violet", "#f5e0fe", "#a99dea", "#584891"],
    ["aqua", "#d6ffe6", "#52c2c8", "#235884"],
  ] as const;
  return (
    <g
      fontFamily="var(--book)"
      fontWeight="730"
      textAnchor="middle"
      direction="rtl"
    >
      <defs>
        {colors.map(([key, light, mid, shadow]) => (
          <radialGradient
            key={key}
            id={id + "-" + key}
            cx=".28"
            cy=".23"
            r=".8"
          >
            <stop stopColor={light} />
            <stop offset=".6" stopColor={mid} />
            <stop offset="1" stopColor={shadow} />
          </radialGradient>
        ))}
        <linearGradient id={id + "-gold"} x2=".25" y2="1">
          <stop stopColor="#fff5b4" />
          <stop offset=".42" stopColor="#ffc865" />
          <stop offset="1" stopColor="#b56a39" />
        </linearGradient>
        <radialGradient id={id + "-aura"}>
          <stop stopColor="#fff3a7" />
          <stop offset=".57" stopColor="#fd973f" stopOpacity=".6" />
          <stop offset="1" stopColor="#b65b20" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id + "-mist"}>
          <stop stopColor="#45afa9" stopOpacity=".6" />
          <stop offset="1" stopColor="#378492" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "-ray"} x1="1" y1="0" x2="0" y2="0">
          <stop stopColor="#ff9060" />
          <stop offset=".45" stopColor="#ffe097" />
          <stop offset="1" stopColor="#f8bd49" />
        </linearGradient>
        <path
          id={id + "-bridge"}
          pathLength="100"
          d={
            portrait
              ? "M249 365C363 417 319 488 335 613S293 816 166 798"
              : "M524 365C414 370 365 442 259 385Q208 357 153 368"
          }
        />
      </defs>
      <g transform={matter}>
        <g fill="#f9ce77">
          {[
            [21, 25],
            [286, 18],
            [318, 293],
            [572, 214],
            [617, 71],
            [423, 396],
            [344, 85],
            [21, 335],
            [92, 355],
          ].map(([x, y], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y}) scale(${i % 3 === 0 ? 0.67 : 1})`}
              d="M0-11Q1-1 8 0 1 1 0 11-1 1-8 0-1-1 0-11"
            />
          ))}
        </g>
        {/* Two cones magnify the nucleus and one proton. The gold strand changes
      visual language at that point, from the physical model to the metaphor. */}
        <g
          stroke="#b5e6da"
          strokeWidth="1.4"
          strokeOpacity=".5"
          fill="#7dc4c4"
          fillOpacity=".15"
        >
          <path d="M486 99 346 197 436 273 509 112Z" />
          <path d="M388 249 470 412 566 310 405 218Z" />
        </g>
        <Atom id={id} />
        <g transform="translate(390 237)">
          <circle
            r="67"
            fill="#182940"
            stroke="#90ccc9"
            strokeDasharray="4 6"
            strokeWidth="1.6"
          />
          <g transform="scale(1.54)">
            <Nucleus id={id} />
          </g>
          <circle
            cx="1.5"
            cy="-1.5"
            r="25"
            fill="none"
            stroke="#fff0af"
            strokeWidth="2"
          />
        </g>
      </g>
      <g fill="none" stroke={`url(#${id}-ray)`}>
        <use href={"#" + id + "-bridge"} strokeWidth="21" opacity=".08" />
        <use href={"#" + id + "-bridge"} strokeWidth="9" opacity=".25" />
        <use href={"#" + id + "-bridge"} strokeWidth="2.5" />
        <use
          href={"#" + id + "-bridge"}
          stroke="#fffbd3"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="1 99"
          className="spark"
        />
        <path
          d={
            portrait
              ? "M249 365Q329 407 326 580T287 754Q248 800 166 798"
              : "M465 362C376 382 321 457 242 386Q200 355 153 368M455 392Q359 417 277 383T153 368"
          }
          opacity=".72"
        />
      </g>
      <g transform={portrait ? "translate(13 430)" : undefined}>
        <Sefirot id={id} />
      </g>
      <g transform={matter}>
        <Proton id={id} />
        <g
          fontSize="27"
          fill="#ffecca"
          stroke="#171c35"
          strokeWidth="5"
          paintOrder="stroke"
        >
          <text x="366" y="58">
            אטום
          </text>
          <text x="340" y="147">
            גרעין
          </text>
          <text x="556" y="265">
            פרוטון
          </text>
          <text x="360" y="351">
            קווארקים
          </text>
        </g>
        <path
          d="M384 70l31 13M351 154l14 19M556 275l-7 17M418 345l56 3"
          fill="none"
          stroke="#ffe8b2"
          strokeWidth="1.6"
        />
      </g>
    </g>
  );
}
