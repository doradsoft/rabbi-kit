import { useId } from "react";

// Centers relative to the magnified quark, with Chochmah on the viewer's right.
const tree = [
  ["כתר", 0, -121],
  ["חכמה", 76, -78],
  ["בינה", -76, -78],
  ["חסד", 76, -18],
  ["גבורה", -76, -18],
  ["תפארת", 0, 15],
  ["נצח", 76, 48],
  ["הוד", -76, 48],
  ["יסוד", 0, 76],
  ["מלכות", 0, 125],
] as const;

// The 22 channels of Or Ne'erav, part VI, §11, indexed from Keter to Malkhut.
const channels = [
  [0, 1],
  [0, 2],
  [0, 5],
  [1, 2],
  [1, 3],
  [1, 4],
  [1, 5],
  [2, 3],
  [2, 4],
  [2, 5],
  [3, 6],
  [3, 4],
  [3, 5],
  [4, 7],
  [4, 5],
  [5, 6],
  [5, 7],
  [5, 8],
  [6, 7],
  [6, 8],
  [7, 8],
  [8, 9],
] as const;

export const depthsDescription = [
  "שלוש הגדלות מובילות מן האטום אל הגרעין, אל פרוטון ואל אחד הקווארקים שבו.",
  "בדימוי של מעמקי החומר מתגלה בתוך הקווארק אילן עשר הספירות. אור נע בין הספירות לאורך עשרים ושניים החיבורים.",
  "הספירות מלמעלה למטה הן " + tree.map(([name]) => name).join(", ") + ".",
].join(" ");

type Lens = readonly [x: number, y: number, radius: number];

// Join the outer tangents, so that even after rotation the cone begins
// at the edge of the highlighted particle and meets the enlarged sphere.
function Magnification({
  from: [x, y, r],
  to: [cx, cy, radius],
}: {
  from: Lens;
  to: Lens;
}) {
  const angle = Math.atan2(cy - y, cx - x);
  const spread = Math.acos((r - radius) / Math.hypot(cx - x, cy - y));
  // Round subpixels so SSR and client trig do not differ in the last digit.
  const point = (a: number, b: number, size: number, side: number) =>
    [
      a + size * Math.cos(angle + side * spread),
      b + size * Math.sin(angle + side * spread),
    ]
      .map((v) => v.toFixed(2))
      .join(",");
  return (
    <polygon
      points={[
        point(x, y, r, 1),
        point(cx, cy, radius, 1),
        point(cx, cy, radius, -1),
        point(x, y, r, -1),
      ].join(" ")}
      stroke="#affeef"
      strokeOpacity=".55"
      strokeWidth="1.5"
      fill="#6cd3cb"
      fillOpacity=".2"
    />
  );
}

function Sefirot({ id }: { id: string }) {
  return (
    <g>
      <circle r="172" fill="#7ae5db" opacity=".07" />
      <circle
        r="163"
        fill={`url(#${id}-depth)`}
        stroke="#98e3dc"
        strokeWidth="2.8"
      />
      <circle
        r="155"
        fill="none"
        stroke="#fade99"
        strokeOpacity=".68"
        strokeDasharray="1 6"
        strokeWidth="1.8"
      />
      <path
        d="M-149-46A156 156 0 0 1-59-144M70 140A157 157 0 0 0 151 38"
        fill="none"
        stroke="#ccfff1"
        strokeLinecap="round"
        strokeWidth="3"
        opacity=".6"
      />
      <g strokeLinecap="round">
        {channels.map(([a, b]) => {
          const [, x1, y1] = tree[a],
            [, x2, y2] = tree[b];
          return (
            <g key={a + "-" + b}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#f8bf68"
                strokeOpacity=".82"
                strokeWidth="2"
              />
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#fff6d5"
                strokeWidth="3.5"
                pathLength="100"
                strokeDasharray="19 110"
                className="channel-light"
                style={{ animationDelay: (y1 + 121) * 0.021 + "s" }}
              />
            </g>
          );
        })}
      </g>
      {tree.map(([name, x, y], i) => {
        const size = i === 5 ? 20 : i === 0 || i === 9 ? 18 : 15;
        return (
          <g key={name} transform={`translate(${x} ${y})`}>
            <circle
              r={size + 24}
              fill={`url(#${id}-aura)`}
              className="sefirah-glow"
              style={{ animationDelay: (y + 121) * 0.021 + "s" }}
            />
            <circle
              r={size + 4}
              fill="#613923"
              stroke="#ffc77c"
              strokeWidth="1.1"
            />
            <circle
              r={size}
              fill={`url(#${id}-amber)`}
              stroke="#ffe79f"
              strokeWidth="1.7"
            />
            <circle
              cx={-size * 0.3}
              cy={-size * 0.32}
              r={size * 0.24}
              fill="#fffecc"
            />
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
    <g>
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
    <g>
      <circle r="77" fill="#ec704d" opacity=".16" />
      <circle
        r="70"
        fill={`url(#${id}-membrane)`}
        stroke="#ffa376"
        strokeWidth="3"
      />
      <circle
        r="62"
        fill="none"
        stroke="#ffdf94"
        strokeDasharray="1 6"
        strokeWidth="2"
      />
      <path
        className="quark-bond"
        fill="none"
        stroke="#fff1b7"
        strokeWidth="3"
        strokeDasharray="5 5"
        d="M-32 0Q10-4 16-28Q-2 0 16 28Q9 3-32 0"
      />
      {[-28, 28].map((y) => (
        <circle
          key={y}
          cx="16"
          cy={y}
          r="22"
          fill={`url(#${id}-violet)`}
          stroke="#ffedab"
          strokeWidth="1.6"
        />
      ))}
    </g>
  );
}

export function Depths({ portrait = false }: { portrait?: boolean }) {
  const atom: Lens = portrait ? [123, 99, 21] : [424, 104, 21];
  const nucleus: Lens = portrait ? [270, 225, 67] : [556, 217, 67];
  const proton: Lens = portrait ? [118, 368, 70] : [467, 359, 70];
  const quark: Lens = [
    proton[0] - (portrait ? 0 : 32),
    proton[1] + (portrait ? 32 : 0),
    22,
  ];
  const magnified: Lens = portrait ? [182, 661, 163] : [177, 218, 163];
  const id = useId();
  const colors = [
    ["pearl", "#fffdd1", "#b5d0ce", "#668598"],
    ["coral", "#ffe29b", "#ef8357", "#9d3740"],
    ["membrane", "#ffc882", "#d36a50", "#8f3c46"],
    ["violet", "#f5e0fe", "#a99dea", "#584891"],
    ["amber", "#fffac3", "#f7b445", "#b35129"],
  ] as const;
  return (
    <g>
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
        <radialGradient id={id + "-depth"}>
          <stop stopColor="#29243d" />
          <stop offset=".78" stopColor="#162642" />
          <stop offset=".96" stopColor="#205264" />
          <stop offset="1" stopColor="#4e9e9f" />
        </radialGradient>
        <radialGradient id={id + "-aura"}>
          <stop stopColor="#fff3a7" />
          <stop offset=".57" stopColor="#fd973f" stopOpacity=".6" />
          <stop offset="1" stopColor="#b65b20" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id + "-mist"}>
          <stop stopColor="#45afa9" stopOpacity=".6" />
          <stop offset="1" stopColor="#378492" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="#f9ce77">
        {(portrait
          ? [
              [285, 49],
              [39, 248],
              [321, 371],
              [42, 476],
              [308, 506],
              [35, 804],
              [329, 815],
            ]
          : [
              [30, 80],
              [287, 27],
              [605, 68],
              [599, 336],
              [362, 403],
              [49, 363],
              [217, 20],
              [320, 113],
            ]
        ).map(([x, y], i) => (
          <path
            key={i}
            transform={`translate(${x} ${y}) scale(${i % 3 === 0 ? 0.67 : 1})`}
            d="M0-11Q1-1 8 0 1 1 0 11-1 1-8 0-1-1 0-11"
          />
        ))}
      </g>
      <Magnification from={atom} to={nucleus} />
      <g transform={`translate(${atom[0]} ${atom[1]})`}>
        <Atom id={id} />
      </g>
      <g transform={`translate(${nucleus[0]} ${nucleus[1]})`}>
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
      </g>
      <Magnification from={[nucleus[0], nucleus[1], 24]} to={proton} />
      <circle
        cx={nucleus[0] + 1.5}
        cy={nucleus[1] - 1.5}
        r="24"
        fill={`url(#${id}-coral)`}
        stroke="#fff0af"
        strokeWidth="2"
      />
      <g
        transform={`translate(${proton[0]} ${proton[1]}) rotate(${portrait ? -90 : 0})`}
      >
        <Proton id={id} />
      </g>
      <Magnification from={quark} to={magnified} />
      <g transform={`translate(${quark[0]} ${quark[1]})`}>
        <circle
          r="22"
          fill={`url(#${id}-depth)`}
          stroke="#fff4c4"
          strokeWidth="2.2"
        />
        {tree.map(([key, x, y]) => (
          <circle
            key={key}
            cx={x * 0.128}
            cy={y * 0.128}
            r="1.85"
            fill="#ffdb81"
          />
        ))}
      </g>
      <g transform={`translate(${magnified[0]} ${magnified[1]})`}>
        <Sefirot id={id} />
      </g>
    </g>
  );
}
