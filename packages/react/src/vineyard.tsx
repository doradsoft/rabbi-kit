import { useId } from "react";

function Olive() {
  return (
    <g>
      <path d="M-29 0q14-7 43-4l23 4-23 3Z" fill="#403843" opacity=".65" />
      <path
        fill="#493c3c"
        d="M-11 0Q2-5-5-19l-16-11 1-6 14 9-2-18 7 5 1 12 17-15-3 11-12 10 16-4-5 6Q-2-13 9 0Z"
      />
      <path fill="#d68b50" d="M-8 0Q1-8-6-20l-9-6q17 8 12 20Z" />
      <path
        fill="#264547"
        d="M-15-22q-11 4-12-3-16-2-8-14-1-8 11-9 0-13 15-10 4-10 14-5 11-4 15 10 11-3 13 9 8 5 0 13-4 13-20 5l-3-3 6-8Q3-30-6-32l1-7Z"
      />
      <path
        fill="#66805b"
        d="M-36-31q-8-16 12-17 1-15 15-10 5-9 14-5 12-3 15 11l-9 6 7 4-9 6-14-2-1-6-8 13-8-4Z"
      />
      <path
        fill="#aebb72"
        d="M-37-37q-1-12 13-11 0-15 15-10 5-10 14-5l3 6-13 3 5 4-19 2-6 8-3-3Z"
      />
      <path
        fill="#78905d"
        d="M16-49q16-6 17 7l-5-2-7 9 1-7ZM-32-27l6-6 6 4-4 3z"
      />
      <path
        fill="#f3c469"
        d="M-21-50q3-8 11-5zM-8-60q5-6 10-2zM-33-42l5-6 5 2Z"
      />
    </g>
  );
}

function Watchtower() {
  return (
    <g transform="translate(422 130)">
      <path fill="#684547" d="M-35 91 12 77l80 2 50 10-82 8Z" />
      <path
        fill="#af5d44"
        d="M-8 88 3 37 12 32 16 0Q35-13 77-4L84 28 94 32 106 85Q68 100-8 88Z"
      />
      <path
        fill="#edab67"
        d="M-8 88 3 37 12 32 16 0Q31-9 54-7l2 39 9 4 8 53q-45 6-81-1Z"
      />
      <path
        fill="#f8cb80"
        d="M-8 88 4 37 13 32 16 0Q29-7 42-6L37 34 28 36 22 91Z"
      />
      <path
        fill="#813f3a"
        d="M2 33Q37 37 94 29v11Q66 49 1 42ZM15 6Q52 11 79 4l-1 6q-33 8-64 1Z"
      />
      <path
        fill="#f4b464"
        d="M12 5l1-10q36-8 67-2v10Q50 11 12 5ZM0 37l3-8q40 7 93-2v8Q60 43 0 37Z"
      />
      <path
        fill="#ffe19b"
        d="M12 5l1-10 14-2v3l4-1v-3l16-1 2 9 9-1v7Q34 9 12 5ZM0 37l3-8 12 1v4h4v-3l17 1v3h4v-3l17-1 3 7q-38 3-60-1Z"
      />
      <path fill="#86483a" d="M52 92V64c0-17 24-19 25-1l2 27Z" />
      <path fill="#273344" d="M56 92V65c0-14 16-15 17-1l1 26Z" />
      <path fill="#ffe5a4" d="M44 91l2-27q2-19 18-17l1 6q-12 0-13 12l-1 26Z" />
      <path fill="#623f42" d="M32 16h8v12h-8Zm32-1 8-2v12l-8 2Z" />
      <path
        fill="#ad6244"
        d="M14 19h11v3H14zm31 0h11v3H45zM4 47l16 1v4l-17-1zm25 2h14v4H29zm-9 9h13v4H20zM0 67l15 1-1 5-15-1Zm25 4h12v6H24zm-14 9h12v4H10Z"
      />
      <path
        fill="#e38b50"
        d="M59-5l15-2v5L59 0Zm9 37 19-3v4l-19 3ZM78 46l15-3 1 5-15 2zm5 13 14-3 1 5-14 2ZM85 77l18-4 1 4-18 4Z"
      />
      <path fill="#c88250" d="M-37 89V78h9V67h8V57h9V47h8V36h12l-4 57Z" />
      <path
        fill="#ffdb8b"
        d="M-38 78h14v4h-14Zm9-11h14v4h-14zm9-10h13v4h-13zm9-10H1v4h-12zm8-11H8v4H-3Z"
      />
      <path fill="#884d3c" d="M-24 82v-4h7v-7h5v-9h6v-9h4L-7 91h-17Z" />
    </g>
  );
}

function VineLeaf({ light, dark }: { light: string; dark: string }) {
  return (
    <g>
      <path
        fill={light}
        d="M0 0Q-5-12-18-6l-9-3-13 1 3-8-13-5 3-5-14-12 16-3 12 3-14-12 2-7-5-12 14 1-2-8 21 13-3-21 4 3L0-113l9 23 6-2 2 26 21-16-1 9 15-2-5 13 5 4-21 23 20-11-1 7 14 5-13 10 3 3-18 6 1 6-20 1Q3-14 0 0Z"
      />
      <path
        fill={dark}
        d="M0 0V-113l9 23 6-2 2 26 21-16-1 9 15-2-5 13 5 4-21 23 20-11-1 7 14 5-13 10 3 3-18 6 1 6-20 1Q3-14 0 0ZM-4-14l-44-21 20 1-12-25Z"
      />
      <path
        d="M0 6V-94M0-5l-41-55m41 54 40-57M0-8l-45-24m45 24 44-22M0-47l12-15m-12 7-12-20"
        fill="none"
        stroke="#ffce73"
        strokeWidth="2.5"
      />
    </g>
  );
}

function Grapes() {
  return (
    <g>
      <path
        d="M662 199q-32-3-69 45-20 25-61 32-43 8-87 50l-37 35 54-31q43-29 81-40 42-12 57-40 31-45 62-51Z"
        fill="#a26040"
      />
      <g fill="none" stroke="#e9a64f" strokeLinecap="round">
        <path
          d="M635 207q-17 5-41 38-14 21-47 28-48 10-66 26m39-15q20 10 10 41"
          strokeWidth="5"
        />
        <path
          d="M558 276c53-17 94-12 85 35s-40 44-42 23c-1-15 21-15 14-1m-97-51c-34-11-57-4-61 11s15 20 20 8q4-14-9-10"
          strokeWidth="3"
        />
      </g>
      <g transform="translate(560 276) rotate(38) scale(.78)">
        <VineLeaf light="#a5b454" dark="#677d49" />
      </g>
      <g transform="translate(577 267) rotate(103) scale(.8)">
        <VineLeaf light="#8c9f4f" dark="#516a49" />
      </g>
      <g transform="translate(504 301) rotate(-122) scale(1.08)">
        <VineLeaf light="#aaba5f" dark="#607c4b" />
      </g>
      <g transform="translate(518 302) rotate(-162) scale(.98)">
        <VineLeaf light="#547858" dark="#285751" />
      </g>
      <g transform="translate(529 317) rotate(-7)">
        <path
          fill="#392944"
          d="M-42-1Q-31-25-3-12q48-15 53 18l-34 100-27 10-35-76Z"
        />
        {[
          [0, 113, 14],
          [13, 92, 15],
          [-11, 90, 16],
          [22, 68, 16],
          [-24, 65, 16],
          [36, 38, 17],
          [-38, 37, 17],
          [0, 70, 17],
          [29, 9, 17],
          [-28, 9, 17],
          [12, 45, 17],
          [-14, 40, 18],
          [1, 7, 18],
        ].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r={r} fill="#402e4d" stroke="#34263d" strokeWidth="2" />
            <circle
              r={r - 2}
              cx="-1"
              cy="-2"
              fill={i % 3 === 0 ? "#744263" : "#604477"}
            />
            <path
              d="M-14 3Q-17-12-4-15 6-17 10-9-6-9-14 3Z"
              fill={i % 3 === 0 ? "#c47672" : "#9574a1"}
            />
            <ellipse
              cx="-7"
              cy="-10"
              rx="4.5"
              ry="2.5"
              fill="#f4b989"
              transform="rotate(-30 -7 -10)"
            />
          </g>
        ))}
      </g>
    </g>
  );
}

export function Vineyard() {
  const sun = useId();
  return (
    <svg viewBox="0 0 680 460" aria-hidden="true">
      <defs>
        <linearGradient id={sun} x2="0" y2="1">
          <stop stopColor="#ffdf83" />
          <stop offset=".74" stopColor="#f4843d" />
        </linearGradient>
      </defs>

      {/* Morning light on the distant ridge. */}
      <g className="night-sky">
        <path d="M271 48a56 56 0 1 0 42 63 62 62 0 1 1-42-63" fill="#fff1bd" />
        {[
          [132, 80],
          [179, 40],
          [322, 65],
          [389, 29],
          [97, 99],
          [345, 112],
          [312, 22],
        ].map(([x, y]) => (
          <path
            key={x}
            transform={`translate(${x} ${y})`}
            d="M0-6 1-1 4 0 1 1 0 6 -1 1 -4 0 -1-1Z"
            fill="#fff4ba"
          />
        ))}
      </g>
      <g className="day-sky" transform="translate(247 152)">
        <circle r="102" fill={`url(#${sun})`} />
        {Array.from({ length: 21 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 9 - 90})`}
            d={i % 2 ? "M-1-111h2l-1-14Z" : "M-2-111h4l-2-32Z"}
            fill="#e5ab56"
          />
        ))}
      </g>
      <g className="orchards">
        <path
          fill="#ffe5ac"
          d="M51 127q11-5 30-5 6-17 31-12 26-36 58 4 15-12 29 3l31 10ZM296 103l25-7q20-25 48-7 16-12 34 7l35 7ZM62 136h104l-90 3Z"
        />
        <path
          fill="#d68d52"
          d="M390 48q17-1 22 12 8-11 25-10-16 2-25 17-4-12-22-19Zm49-20q11-4 19 4 4-9 17-12-13 8-15 18-8-9-21-10Zm17 47q11-4 17 2 7-9 19-8-13 4-18 14-6-8-18-8Z"
        />
        <path
          fill="#f8b975"
          d="M53 199q75-58 129-41l62 13 70-25q39-12 78 5l75 15q52-18 117 9l33 20-65 17-79 38-246 9Z"
        />
        <path
          fill="#d97857"
          d="M28 207l113-38 55 13 53-10 44 5 63-17 30 7 77 10 94 23 69 13-173 39-209 12Z"
        />
        <path
          fill="#a75b51"
          d="M55 207l57-17 48-5 53 13 91-16 36 8 66-8 72-18 75 17-77 30-168 59Z"
        />

        {/* Stone houses and orchards. */}
        {[
          [266, 177, 1],
          [285, 181, 0.8],
          [307, 169, 1.2],
          [326, 174, 0.84],
          [344, 173, 0.95],
          [360, 179, 0.7],
        ].map(([x, y, s]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M0 0 14-2l9 4v16H0Z" fill="#a15b41" />
            <path d="M0 0 14-2v18H0Z" fill="#ffdc97" />
            <path d="M-2 0 7-7l9 5Z" fill="#b8523b" />
            <path d="M3 5h3v4H3zm6-1h3v4H9z" fill="#77403d" />
          </g>
        ))}
        <path
          d="M101 238q64-50 201-48 97 1 169 29l73 37-114 78-268-28Z"
          fill="#e4a84e"
        />
        <path
          d="M129 224q114-48 275-17-116-11-275 17Zm52 11q116-33 244-16-108-6-244 16Zm57 10q95-21 185-14-77 1-185 14Z"
          fill="#98663a"
        />
        {Array.from({ length: 9 }, (_, i) => (
          <g
            key={i}
            transform={`translate(${207 + i * 20} ${199 + (i - 4) ** 2 * 0.34}) scale(${0.17 + (i % 3) * 0.02})`}
          >
            <Olive />
          </g>
        ))}
        <path
          fill="#df8a41"
          d="M139 296C256 269 315 200 474 206q82 4 138 39l-44 46-174 60-222 6Z"
        />
        <path fill="#f6bc59" d="M316 238q173-68 301 6-128-36-301-6Z" />
        {[
          [386, 220, 0.45],
          [407, 219, 0.78],
          [538, 223, 1.16],
          [562, 228, 0.83],
          [583, 234, 0.58],
        ].map(([x, y, s]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M-3 0v-27h6V0Z" fill="#604340" />
            <path d="M0-129C-10-113-24-14 0-11S9-111 0-129Z" fill="#253f44" />
            <path d="M0-129Q-22-41-7-20L-6-54l3 9Z" fill="#80935a" />
          </g>
        ))}
        <Watchtower />

        {/* Limestone terraces and a track leading to the shomera. */}
        <path
          d="M141 317q79-32 152-62 142-61 319-16l-47 75-111 56-195 3Z"
          fill="#9c693e"
        />
        <path
          d="M252 272q149-83 369-37l-30 23q-169-35-339 14Z"
          fill="#768141"
        />
        <path d="M270 272q117-54 341-23l-5 10q-194-34-336 13Z" fill="#e3a355" />
        <path d="M304 283q124-56 298-22l-4 9q-162-24-294 13Z" fill="#485f46" />
        <path d="M295 290q132-48 300-17l-12 18q-137-26-288-1Z" fill="#a0a049" />
        <path
          d="M274 302q143-37 310-12l-18 27q-160-20-292-15Z"
          fill="#435641"
        />
        <path d="M318 310q100-15 253-1l-32 59-272 9Z" fill="#c47e3f" />
        <g
          fill="none"
          stroke="#ffd477"
          strokeWidth="3"
          strokeDasharray="11 2 6 1 12 3"
        >
          <path d="M327 254q97-31 264-2M307 290q124-28 245-8M301 309q111-20 241-5" />
        </g>
        {[
          [339, 236, 0.31],
          [378, 229, 0.38],
          [406, 225, 0.3],
          [535, 229, 0.4],
          [565, 234, 0.36],
          [370, 261, 0.39],
          [411, 254, 0.45],
          [448, 253, 0.43],
          [491, 253, 0.48],
          [602, 241, 0.5],
        ].map(([x, y, s]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
            <Olive />
          </g>
        ))}
        <path
          d="M488 219C387 233 247 263 312 275S427 273 394 315L294 344C422 285 166 304 271 266Q380 228 488 219Z"
          fill="#ffcd74"
        />
        {/* Vines fan out towards the viewer, following the slope. */}
        <path
          d="M69 210Q52 205 71 144q13 54 1 66Zm24-7q-11-12 3-83 19 70 1 84Z"
          fill="#274747"
        />
        <path
          d="M64 204q-6-21 7-60l-3 44-2-5Zm25-6q-6-21 7-78l-2 49-2-3Z"
          fill="#7e854b"
        />
        <path
          d="M17 218Q111 174 223 233L366 322 204 340l-90-25-17-22-62-26 36-9-22-16 23-12Z"
          fill="#c68340"
        />
        <path
          d="M18 218Q111 174 223 233L330 298Q110 202 18 218Z"
          fill="#f8c75e"
        />
        <path
          d="M60 218q46-31 109-12-72-5-109 12Zm29 21q49-42 98-27-48-4-98 27Zm-31 29q93-64 143-50-58 3-105 61Zm65 23q53-70 95-65-49 30-67 79Zm49 17q44-78 65-67l-28 72Zm56 3 26-62 12 59Zm54-48 17 51 14-29Z"
          fill="#3a5744"
        />
        <path
          d="M47 265q91-62 154-47-64-4-128 51Zm59 28q72-76 112-67-49 11-94 68Zm47 17q55-79 84-69-27 3-63 78Zm59 7 42-68-22 70Zm56-52 14-2 17 60h-20Z"
          fill="#92973b"
        />
        <path
          d="M64 258q64-45 121-41m-68 68q41-49 92-57m-34 60q30-42 56-47m-7 58 29-49"
          fill="none"
          stroke="#cebf56"
          strokeWidth="4"
          strokeDasharray="9 3 6 2 3 2"
        />
        <path
          d="M68 272v-16m36-2v-15m36-2v-11m30 3v-9m-41 69v-17m26-9v-13m28-6v-9m16 43v-12m16-2v-11m27 21v-11"
          fill="none"
          stroke="#5e493a"
          strokeWidth="2.6"
        />
        <path
          d="M29 269Q172 279 284 333L317 359 194 363l-83-19-24-21 11-4-54-22 37-2Z"
          fill="#324d46"
        />
        <path
          d="M45 286q120-9 263 60-122-37-201-37Zm27 27q78 0 199 28L140 333Z"
          fill="#be733d"
        />
        <path
          d="M100 300q71-1 151 24m-112 4 64 9"
          stroke="#f6b763"
          strokeWidth="5"
          fill="none"
          strokeDasharray="21 2 10 2"
        />
        <path
          d="M95 350q154-29 274-55l198-3-46 64-32 44-239 3-60-19-75-3 29-12Z"
          fill="#354d42"
        />
        <path
          d="M132 352q140-1 281-54-92 51-204 72Zm49 21q109-7 232-62l-98 64Z"
          fill="#b3793d"
        />
        {[
          [110, 305, 0.56, 0],
          [155, 312, 0.67, -14],
          [210, 321, 0.77, -3],
          [278, 327, 0.87, 8],
          [375, 307, 0.66, 0],
          [437, 301, 0.7, -7],
          [91, 354, 1.48, -9],
          [167, 359, 1.06, 6],
          [235, 366, 1.13, 10],
        ].map(([x, y, s, tilt]) => (
          <g
            key={x}
            transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}
          >
            <Olive />
          </g>
        ))}
        <path
          fill="#203c40"
          d="M19 365q80-51 165-9 63 33 131 6l169-46 70 10-35 74-146 16 21 6-107-8 22 13-128-40-21 4-62-19Z"
        />
        <path
          fill="#496652"
          d="M56 366q48-28 86 0l-17 1 50 15-66-9Zm222 29q71-51 159-45l-32 17-69 5-36 23Z"
        />
        <path
          fill="#b59c4c"
          d="M139 372q33 0 74 13l-58-4Zm106 21 29 6-18-1Zm53-13 60-23-28 15Z"
        />
        <g fill="#cc9945">
          {[
            [50, 361, 0.7],
            [136, 370, 0.96],
            [197, 393, 0.65],
            [280, 390, 0.74],
            [359, 416, 0.95],
          ].map(([x, y, s]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
              <path d="M0 0q-8-20-29-24Q-7-26 0 0Zm1 0-10-38Q3-28 1 0Zm2 0q2-27 24-29Q14-19 3 0Z" />
              <path
                d="M2 0q2-33 14-47M-2 0q-11-27-28-34"
                stroke="#edb95c"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M14-42q-4-7 9-16 2 12-9 16ZM-27-32q-2-11-15-10 4 10 15 10Z"
                fill="#ffc566"
              />
            </g>
          ))}
        </g>
      </g>
      <Grapes />
    </svg>
  );
}
