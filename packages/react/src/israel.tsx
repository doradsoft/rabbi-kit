import { useId } from "react";
import { RiverBank } from "./river-bank";

function WesternSky({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id + "-sky"} x2="0" y2="1">
          <stop stopColor="#16283a" />
          <stop offset=".33" stopColor="#664057" />
          <stop offset=".7" stopColor="#e16f4a" />
          <stop offset="1" stopColor="#ffbc68" />
        </linearGradient>
        <radialGradient id={id + "-dusk"}>
          <stop stopColor="#ffdf82" />
          <stop offset=".36" stopColor="#ffac45" stopOpacity=".85" />
          <stop offset="1" stopColor="#de4b31" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "-sea"} x2="0" y2="1">
          <stop stopColor="#dd895e" />
          <stop offset=".27" stopColor="#9f6571" />
          <stop offset=".71" stopColor="#425778" />
          <stop offset="1" stopColor="#1d5365" />
        </linearGradient>
        <linearGradient id={id + "-glint"}>
          <stop stopColor="#ff874a" stopOpacity="0" />
          <stop offset=".48" stopColor="#ffab49" />
          <stop offset="1" stopColor="#ff874a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id + "-twilight"} x2="0" y2="1">
          <stop stopColor="#16283a" />
          <stop offset=".47" stopColor="#424568" />
          <stop offset="1" stopColor="#aa6774" />
        </linearGradient>
      </defs>
      <g className="day-sky">
        <path fill={`url(#${id}-sky)`} d="M0 0H1100V164H0Z" />
        <ellipse
          cx="318"
          cy="154"
          rx="365"
          ry="155"
          fill={`url(#${id}-dusk)`}
        />
        <circle cx="318" cy="151" r="74" fill="#ffefaf" />
        <path fill="#ffba59" d="M204 123h103l-39 3ZM278 145l150-6-5 4Z" />
        <path
          fill="#874356"
          d="M0 94l39-9q34-16 80-4l24-3 48 11 53 7-80 1-15 5-85-4ZM457 56l51-14 16 3 69-9 40 5 45 15 48 5-109 6-35-5-41 2ZM734 119l71-15 60 7 82-21 56 8 46-14 61 6v32l-188-2-16-4-66 6Z"
        />
        <path
          fill="#fda15a"
          d="M4 97l64-1 78 5 85-3-20 4-68 3-65-5ZM429 59l76 3 18 4 54-2-71 7ZM742 124l156-5-35 6-33-2ZM41 124l172-7 45 6-58-2Z"
        />
        <path
          fill="#ee8a48"
          d="M360 113l47-6 42-12 41 6 16-5 26 7 80 3-154 4-26-3Z"
        />
        <path fill="#ffcf72" d="M382 114l183-4-119 7Zm157 26 189-5-88 6Z" />
      </g>
      <g className="night-sky">
        <path d="M0 0H1100V164H0Z" fill={`url(#${id}-twilight)`} />
        {Array.from({ length: 48 }, (_, i) => (
          <circle
            key={i}
            cx={20 + ((i * 271) % 1056)}
            cy={14 + ((i * 53) % 132)}
            r={(i % 3) * 0.65 + 1}
            fill="#fff8d6"
          />
        ))}
        <path d="M319 58a46 46 0 1 0 41 61 42 42 0 0 1-41-61Z" fill="#ffe2a0" />
      </g>
      <g className="sea">
        <path fill={`url(#${id}-sea)`} d="M0 163H1100V319H0Z" />
        <path d="M0 163H1100" stroke="#ffdc8e" strokeWidth="2" />
        <path fill={`url(#${id}-glint)`} d="M59 164H591L500 310H159Z" />
        <g stroke="#ecae76" strokeWidth="2" opacity=".64">
          {Array.from({ length: 32 }, (_, i) => {
            const x = (i * 271) % 1080,
              y = 169 + ((i * 83) % 107);
            return <path key={i} d={`M${x} ${y}h${18 + ((i * 19) % 108)}`} />;
          })}
        </g>
        <g className="afterglow" fill="#ffeb9c">
          <path d="M222 164h204l-31 3-123 1ZM256 172l154-1-42 4-116 1ZM228 181l160-2 32 3-56 2-4 3h-65l23-4ZM210 193l194-3-15 4-91 1 15 4h-68l37-5ZM253 209l146-7-40 6 52 1-160 3ZM272 221l83-3-8 3 42 1-96 3ZM249 235l100-5 42 2-100 5ZM275 251l133-9-52 7ZM339 257l-27 6 54-2Z" />
        </g>
      </g>
      <g fill="#592f41" className="distant-birds">
        {[
          [104, 144, 1],
          [151, 121, 0.68],
          [175, 148, 0.45],
          [684, 110, 0.73],
          [726, 93, 0.55],
          [769, 99, 0.4],
        ].map(([x, y, s]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) scale(${s})`}
            d="M-29-8Q-6-10 0 1 13-13 28-9 7-5 1 8-8-4-29-8"
          />
        ))}
      </g>
    </>
  );
}

// In this view south is at the left. The two arms of the Red Sea recede
// on either side of Sinai, to the south of the delta.
function EgyptAndSinai() {
  return (
    <g>
      <path
        fill="#d78e5e"
        d="M0 164l71 9 54 14 83 7 39 18-19 21 34 1 33 18 87 17 87 9 107 73-576 86Z"
      />
      <path
        fill="#876a48"
        d="M0 233l90-15 39-33 30-1 12 6 35 2 22 18-4 11-33-2-94 14-97 14Z"
      />
      <path
        fill="#c1a34d"
        d="M16 233l110-27-7 8 55-25-14 19 51-8-22 12 40-1-31 8-99 9Z"
      />
      <path
        d="M0 241Q71 221 85 226C112 219 91 210 149 185M86 226q53-4 68-17t46-19M101 218q34 3 68 0t59-12"
        stroke="#5d6072"
        strokeWidth="5"
        fill="none"
      />
      <path
        d="M0 243Q71 223 85 227C112 220 91 211 149 186M87 227q53-4 68-17t45-18M102 220q34 3 68 0t59-12"
        stroke="#ffeea2"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M0 267Q81 282 164 262L258 288 348 282 489 333 525 389 0 433Z"
        fill="#eba15a"
      />
      <path
        d="M0 281l128-9 74-18 19 7-78 18-92 29L0 330Zm0 81q117-14 176 8l103-4-49 12-54 7L0 388Z"
        fill="#436075"
      />
      <path
        d="M0 286l112-9 93-20-102 25-62 21 50-16ZM0 371l169-1 50 2-63 3Z"
        fill="#deb06c"
      />
      <path
        fill="#a44f3d"
        d="M0 357l43-34 30 4 25-21 12 5 19-11 52 22 33-7 33-31-15 23 23 13 68-27-19 19 26 8 41 8 13 32-102 27-24-6-34-18-39 3-16-10-79 6-41-13Z"
      />
      <path
        fill="#f8c060"
        d="M22 339l49-20 20 6 7-19 55 22-34-4-16 12-26-9ZM88 351l40-15 41-6 84 25-87-17-46 18ZM206 315l48-33-16 22 44 15-30-6-6 7ZM292 330l52-36 31 24-35-8Z"
      />
      <path
        d="M10 358l54-23 28 6 16-10 48 4-72 19 29-14-71 19Zm189-15 69-15 50 16-43-8 23 18-24 2Z"
        fill="#633f46"
      />
    </g>
  );
}

function Highlands() {
  return (
    <g>
      {/* Inland ridgeline backing the coast and the promontory at Carmel. */}
      <path
        d="M248 354L281 290 294 249Q351 263 438 267L663 261 733 250 767 240 777 247 798 247 808 256 930 235 1011 221 1100 211V405H348Z"
        fill="#eea54f"
      />
      <path
        d="M216 321l94-59 62 7 70 5 187-7 71-9-32 6-85 16-147 2-85-8Z"
        fill="#ffce70"
      />
      <path
        fill="#844454"
        d="M683 294l85-47 39 21 36-14 18 5 63-25 58 22-16 42Z"
      />
      <path
        fill="#9c5a4d"
        d="M295 305l76-11 48-13 10 8 64-21 18 9 19-3 23 8 14-3 33-11 13 5 35-7 42 16 44-3 17-8 20 6 96-11 4 79-399 22-182-46Z"
      />
      <path
        fill="#ffa855"
        d="M304 300l114-23-55 22-32 4ZM419 293l74-24-45 24ZM562 283l43-19 30 14-29-6-17 12ZM669 264l69 12 32-12-33 17Z"
      />
      <path
        fill="#444154"
        d="M721 293l100-38 40 1 23-22 33-54 29 30 34 9 24 19 41-10 55-7v102l-263 33Z"
      />
      <path
        fill="#b66e61"
        d="M753 291l67-37 28-10 18-21 21-12 28-37 14 14 13 24 22-7 29 28 67 14-76-1-25-19-13 18-25-41-17 25 12 14-23 15-25-9-30 22-11-10Z"
      />
      <path
        fill="#ffe5ac"
        d="M834 251l33-32 18-9 30-36 28 38 11 2 9-11 28 28-29-15-15 8-12-21-5 7-14-23-5 16-11 2-11 22-13-3Z"
      />
      <path
        fill="#e69559"
        d="M730 297l96-22-5 15 55-30 61-12 9 18 71-27-18 24 101-12v75Z"
      />
      <path
        fill="#663848"
        d="M298 320l93-12 63-20 32 11 20-7 17 6 42-9 23-6 35 9 28-2 38-12 22 10 18-2 58 13 105-13 32-8 55 19 121-32v92H363Z"
      />
      <path
        fill="#9f6842"
        d="M319 335q91-52 165-30l29-4 37 5 36-15 22 9 49 8 30-14 103 20 82-12 15-14 42 19 90-33 81-4v81l-129 26-598-14Z"
      />
      {/* Terraces west of the rift. */}
      <path
        fill="#414647"
        d="M253 363l107-29 33-5 65-26 55 19 18-3 34 4 67-21 76 12 61-2 63 10 49-16 101-9 118 4v84l-695-14Z"
      />
      <path
        fill="#d98744"
        d="M318 334l137-33 57 22-57-9ZM418 338l122-17 35 7-24-1ZM529 334l102-33 19 4-37 8ZM630 327l135-16 55 18-27 6-22-12-41-4ZM855 322l41-17 37 4-16 7Z"
      />
      <path
        fill="#857642"
        d="M325 351l114-22-15 9 63-5 61 4 66-5 36 3 95-12 52 17 89-19 54-5 41 7 119-11v69L384 398Z"
      />
      <path
        fill="#f8b456"
        d="M364 347l111-11 20 3-83 9ZM502 324l49-14 30-15-12 13ZM550 344l66-13 44 6-12 4-46-2ZM725 333l47-8 17 4Z"
      />
      {/* Village lights along the distant mountain ridge. */}
      {[388, 409, 427, 549, 571, 601, 629, 658, 716, 770, 847, 866].map(
        (x, i) => {
          const y = [
            319, 313, 309, 303, 297, 303, 304, 308, 309, 309, 314, 310,
          ][i];
          return (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d="M-6-4l10-3 2 2 6 1v7H-6Z" fill="#ffdc85" />
              <path d="M4-7l8 3v7H4ZM0-1h2v4H0Z" fill="#914637" />
            </g>
          );
        },
      )}
    </g>
  );
}

function Rift() {
  return (
    <g>
      <path
        d="M278 372L398 344Q472 350 505 340L681 342 733 336 770 350 819 347 864 341 970 335 1033 324 1100 329V455H247Z"
        fill="#e6a44b"
      />
      <path
        d="M438 387l45-28 73-6 46 5 75-5 84-11 47-3 32 9 98-14-44 11 21 17-85 17-75-17-36 17-82 3-36 18Z"
        fill="#546349"
      />
      <path
        d="M902 329q-20 19-59 17t-47 12M753 361c-23-7-30 11-52 2-25-10-17 7-47 0s-56 15-92 8"
        stroke="#ffda77"
        strokeWidth="9"
        fill="none"
      />
      <path
        d="M902 329q-20 19-59 17t-47 12M753 361c-23-7-30 11-52 2-25-10-17 7-47 0s-56 15-92 8"
        stroke="#459ba5"
        strokeWidth="5"
        fill="none"
      />
      <path
        fill="#246d87"
        stroke="#ffdc8e"
        strokeWidth="3"
        d="M745 362l21-10 19-10q18 0 19 12t-21 19l-22-8ZM451 390l21-16-5-6 57-14 35 2 17 6 7 17-20 8-42 4-10-5-11 8-29 2ZM402 393l24-13 33-3-14 16-12 4-10-4Z"
      />
      <path
        fill="#72c8c2"
        d="M747 362l33-18 16 4-29 8 7 3 18 2-24 4ZM468 386l16-15 43-12 33 3-53 9 13 3-23 5 59-1-35 7-8-4-23 8ZM415 389l29-9-9 7Z"
      />
      <path
        d="M751 361l26-5-5 4ZM484 375l35-10-20 9 49-1-30 3Z"
        fill="#ffe397"
      />
    </g>
  );
}

function EasternDesert() {
  return (
    <g>
      <path
        d="M0 386l123 3 76-22 46 14 78 5 47 12 75 4 37 9 73-8 41-13 88-7 57 11 79-14 32-27 67 15 53-8 128-17v362H0Z"
        fill="#bd6243"
      />
      <path
        d="M0 407l131 11 92-48 22 12 133 35-13 20 107-31 105 12 83-14 138-9 48-39 29 21 48 14 48-12 67 11-169 32-26-15-55 15-57-13-91 15-139 18-80 28H0Z"
        fill="#77414a"
      />
      <path
        d="M0 431l130-29 38 12 63-25 96 22-84 11-61 30 85-16 89-7-29 17 159-21 47 11 31-14 70-25 18 11 37-3-111 51-153 8-135 39-91 4-114 17-85 3Z"
        fill="#eca15a"
      />
      <path
        d="M0 477l73-30 54 1 38-20 22 14-54 26-15 27 100-20 48-23 42-10 23 9-51 15-15 29 85 10-163 58H0Z"
        fill="#9b4e3e"
      />
      <path
        d="M0 478l77-38 48 7-43 4-29 24ZM111 485l83-45-20 25ZM222 453l75-19-41 21ZM280 469l18-12 30-6-4 8 52-4ZM430 445l85-5-135 17ZM572 428l45-25 12-5-32 22Z"
        fill="#ffd07b"
      />
      <path
        d="M0 514q107-32 194-24l86-17 88 6 74-23 118 3 38-14 10-11 67-15 37-21 43 6 82-6 91 13 172-35v267L327 704H0Z"
        fill="#d37b3e"
      />
      <path
        d="M0 519l114-23 82-5-65 41 38-9 86-36 149-6-74 14-82 31-146 39L0 546ZM297 463l62 5 98-19 53 4-109 10ZM399 524l75-33 64-25 99-24 80 3-125 15-56 22Z"
        fill="#f2ae54"
      />
      <path
        d="M0 528l88-15 23 7-29 13 61 16-117-2ZM244 504l32-15 55-3-26 11ZM344 499l100-33 142-6-60 9-59 4-54 22ZM584 447l63-23 98-13-60 22ZM578 517l160-71 66-19 42 24 103-36 151 5v51l-120-17-80 33-86-24-76 11Z"
        fill="#984635"
      />
      <path
        d="M189 572l166-62 52-6 39-20 121-15-116 28-85 16Zm233-45 63-20 92-9-64 8ZM608 492l77-31 165-50-123 47ZM571 534l154-34 52-26 13 18 77-11-115 34Z"
        fill="#ffc461"
      />
      <path
        d="M270 533l89-15-29 10 37 2-132 28ZM0 551l114 7 100-8-84 23-130-7ZM694 460l40-23 72-9-33 17ZM753 494l154-61-34 26 42 4-95 11Z"
        fill="#b4573a"
      />
    </g>
  );
}

function Euphrates({ id }: { id: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={id + "-river"} x2=".1" y2="1">
          <stop stopColor="#53435a" />
          <stop offset=".44" stopColor="#1b6276" />
          <stop offset=".8" stopColor="#53828b" />
          <stop offset="1" stopColor="#17354b" />
        </linearGradient>
      </defs>
      <path
        fill="#76413c"
        d="M0 581l126-10 127 18 109-35 101-6 120-29 138 2 146-25 93-29 140-13v251H0Z"
      />
      <path
        fill="#4c5643"
        d="M0 597l182-28 63 17 119-46 104 26 137-47 47 21 171-23 121-33 78 9 78-25v239H0Z"
      />
      <path
        fill="#d7884a"
        d="M0 593l141-29 99 11-62 3 54 7-97 9ZM138 599l247-55 105 20-95-4-109 37ZM387 574l215-57 38 5-141 43 129-14 83-23 110-5-207 44ZM775 515l89-27 58 17 34-30 68 12-78 11-18 12-162 22Z"
      />
      <path
        fill="#273e40"
        d="M0 582l129 16 154-11 99 6 142-30 108 3 81-22 159-31 127-1 101-23v220H0Z"
      />
      <path
        stroke="#fbb464"
        strokeWidth="4"
        fill={`url(#${id}-river)`}
        d="M1110 488q-33 37-138 26c-79-8-152 22-226 46-56 18-193-4-240 20s74 30-20 39c-115 12-291-32-244 28 28 36 83 22 23 58H514c60-58-175-36-119-51s344-3 309-39c-28-30-66-22 22-38s185-70 259-43 116-16 125-21Z"
      />
      <path
        fill="#e58c4c"
        d="M1110 509l-93 21 55 3ZM782 554l75-27 34 1-64 19ZM519 592q8-26 181-15l-136 6 20 6ZM334 632l156-4 87-8-17 8-173 10-111 6ZM297 664l102 16 26 9-96-13Z"
      />
      <path
        fill="#ffa852"
        d="M402 634l100-10 109 1-40 7ZM525 644l135-20-17 10 40 1ZM749 575l60-14-27 8Z"
      />
      <path
        fill="#fff2a6"
        d="M256 639l95-10 13 5 89-3-45 7ZM283 647l128-4-48 7-70 1ZM340 679l91 6-23 4ZM535 585l66-5-35 6Z"
      />
      <path
        fill="#866439"
        d="M688 602l122-39 119-18-59 22-38 3-46 25-61-2ZM504 679l156-27 96-18-47 20-148 25Z"
      />
      {/* A line of trees in silhouette marks the far bank. */}
      {[
        [151, 584],
        [179, 589],
        [207, 583],
        [254, 584],
        [326, 578],
        [378, 580],
        [408, 578],
        [476, 565],
        [625, 549],
        [653, 554],
        [715, 538],
        [764, 532],
        [807, 513],
      ].map(([x, y], i) => (
        <path
          key={x}
          transform={`translate(${x} ${y + 8}) scale(${0.8 + (i % 4) * 0.21})`}
          d="M-2 0v-12q-7-11 2-16 8 3 4 14L2-12V0Z"
          fill="#283b3d"
        />
      ))}
    </g>
  );
}

export function LandOfIsrael() {
  const id = useId();
  return (
    <svg
      viewBox="0 0 1100 700"
      className="promised-land"
      role="img"
      aria-labelledby={id}
    >
      <title id={id}>
        הארץ המובטחת במבט ממזרח. מנהר פרת בחזית ועד נהר מצרים משמאל. מעבר לכנרת
        ולים המלח, אלומת אור עולה מחברון אל מערת המכפלה על רקע הים התיכון.
      </title>
      <defs>
        <linearGradient id={id + "-edge"} x1="0" x2="0" y2="1">
          <stop stopColor="var(--deep)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--deep)" />
        </linearGradient>
        <linearGradient id={id + "-east"}>
          <stop stopColor="var(--deep)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--deep)" />
        </linearGradient>
      </defs>
      <WesternSky id={id} />
      <g className="terrain">
        <EgyptAndSinai />
        <Highlands />
        <Rift />
        <EasternDesert />
        <Euphrates id={id} />
      </g>
      <path d="M0 636H1100V700H0Z" fill={`url(#${id}-edge)`} />
      <path d="M870 0H1095V700H870Z" fill={`url(#${id}-east)`} />
      <RiverBank />
      <path fill="var(--deep)" d="M1094 0h7v700h-7z" />
      <g
        fill="#fff1b5"
        stroke="#482936"
        strokeWidth="5"
        paintOrder="stroke"
        fontFamily="var(--book)"
        fontWeight="600"
        fontSize="34"
        textAnchor="middle"
        direction="rtl"
      >
        <text transform="translate(112 201) rotate(-10)">נהר מצרים</text>
        <text transform="translate(487 660) rotate(-4)">נהר פרת</text>
      </g>
      <g transform="translate(500 296)">
        <circle
          className="hebron-point"
          r="15"
          fill="#53273a"
          stroke="#ffdb89"
          strokeWidth="3"
        />
        <circle r="6" fill="#ffed9c" />
        <text
          x="-24"
          y="10"
          textAnchor="start"
          direction="rtl"
          fontFamily="var(--book)"
          fontSize="37"
          fontWeight="720"
          fill="#fff6c3"
          stroke="#482936"
          strokeWidth="5"
          paintOrder="stroke"
        >
          חברון
        </text>
      </g>
    </svg>
  );
}
