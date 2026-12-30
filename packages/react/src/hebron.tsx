import { useId } from "react";

function Cypress({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M-3 0v-32h6V0z" fill="#4b3642" />
      <path d="M0-155C-8-129-41-12 0-12S8-129 0-155" fill="#203e45" />
      <path d="M1-154C5-135 38-22 1-14q9-31 5-64l-4 15z" fill="#426055" />
    </g>
  );
}

function Sanctuary({ cover }: { cover: boolean }) {
  return (
    <g
      className={cover ? undefined : "sanctuary"}
      transform="translate(434 241)"
    >
      <path d="M19 210V92L219 45L338 97V218z" fill="#8e5550" />
      <path d="M7 96l202-49v182L7 236z" fill="#f8c07b" />
      <path d="M209 47L329 98v141l-120-10z" fill="#b4644c" />
      <path d="M0 90l209-49 126 51v14L209 57 0 107z" fill="#f5a860" />
      <path d="M0 108l209-51v8L0 115M209 57l126 49v8L209 65z" fill="#814d4b" />
      <path
        fill="#ce754a"
        d="M29 91V52l41-13 22 9v31m30-10V28l41-11 24 11v32"
      />
      <path fill="#ed9755" d="M29 92V52l41-12v42m52-12V28l41-10v41" />
      <path
        d="M25 54L52 26l44 22-26-6zm93-24 26-28 47 27-28-10z"
        fill="#8c4740"
      />
      {Array.from({ length: 14 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${1 + i * 15} ${91 - i * 3.45})`}
          fill="#ffcf83"
          d="M0 2v-9l8-2v9z"
        />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${i * 13 + 214} ${45 + i * 5.15})`}
          fill="#d8864e"
          d="M0 1v-9l8 3v9z"
        />
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} transform={`translate(${11 + i * 19} ${121 - i * 4.65})`}>
          <path fill="#a35944" d="M0 71V0l10-2v72Z" />
          <path fill="#db854f" d="M0 71V0l4-1v71Z" />
          <path stroke="#ffdd93" d="M11 0v70" strokeWidth="2" />
        </g>
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${221 + i * 16} ${75 + i * 6.5})`}
          fill="#783c3b"
          d="M0 65V0l8 3v67z"
        />
      ))}
      <path d="M0 207l209-53 126 48v11l-126-47L0 218z" fill="#d88652" />
      {[
        [-7, 66],
        [291, 49],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0 150V-26l24-6 18 6v173" fill="#9b5440" />
          <path d="M0 150V-26l24-6v180" fill="#f7ba70" />
          <path
            d="M-4-29l28-7 22 7v8l-22-5-28 7zM-4 21l28-7 22 7v8l-22-6-28 7z"
            fill="#e58549"
          />
          <path d="M6-33v-14h29v14L24-35z" fill="#fbb867" />
          <path d="M22-33v-14h14v15z" fill="#ae6450" />
          <path d="M4-46h34v-4H27l-6-13-6 13H4z" fill="#964934" />
          <path
            d="M8 3v-10q4-8 8-2v10m12 0v-10q4-7 7 2V3M8 58V42l6-2v16"
            fill="#5f4142"
          />
        </g>
      ))}
    </g>
  );
}
function Village() {
  return (
    <g>
      {Array.from({ length: 28 }, (_, i) => {
        const x = i * 52;
        const y =
          (i > 18 ? 492 : 442) +
          Math.round(Math.sin(i * 0.74) * 17) +
          ((i * 41) % 37);
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            {i % 3 === 0 && <path d="M3 0q1-35 38 0" fill="#d2825c" />}
            <path
              d="M0 70V1l34-4L58 3v70"
              fill={i % 2 ? "#ce7350" : "#bf6b52"}
            />
            <path d="M0 70V1l34-4v75" fill={i % 2 ? "#ffc689" : "#e9a76e"} />
            <path
              className="house-lights"
              d="M6 14V8h6v6m6 0V8h6v6m15 0V8h6v6M6 29v-6h6v6m6 0v-6h6v6"
              fill="#864f48"
            />
          </g>
        );
      })}
    </g>
  );
}

// Static ink shapes, with the book tucked under the arm facing the city.
export function Lior() {
  return (
    <g>
      <path
        d="M46 529 65 352Q62 283 126 256L208 229l91 26q48 30 47 93l3 172-17 62-310 7Z"
        fill="#182439"
      />
      <path d="M186 266l72-43 49 46-43 191z" fill="#fff5d5" />
      <path
        d="M246 330l22-7 15 26-9 12 3 72-17 34-12-46 11-63z"
        fill="#963f36"
      />
      <path
        d="M172 233l-55 69 48 8-30 23 128 155-46-178zm112 35 36 56-20 3 18 18-54 138z"
        fill="#344054"
      />
      <path
        d="M97 336q-31 17-35 92L45 539q-5 36 57 37l108-22-11-80-48-5 4-64"
        fill="#24344b"
      />
      <path
        d="M112 480q19-10 60-10M118 498l34-24M103 343q29 24 37 73"
        stroke="#425269"
        strokeWidth="4"
        fill="none"
      />
      <path
        d="M205 352l118-42 32 14 22 174-125 52-28-12z"
        fill="#733f38"
        stroke="#382532"
        strokeWidth="4"
      />
      <path d="M213 357l108-36 26 7-116 40" fill="#f7c486" />
      <path d="M224 367l126-43 27 174-125 52z" fill="#65313b" />
      <path
        d="M240 376l101-36 23 148-103 41z"
        stroke="#de9552"
        fill="none"
        strokeWidth="3"
      />
      <path
        d="M206 368l21 7m-20 2 21 7m-6 133 22 7"
        stroke="#e2a45b"
        strokeWidth="4"
      />
      <text
        className="book-title"
        fontSize="20"
        fontFamily="var(--book)"
        fontWeight="700"
        textAnchor="middle"
        fill="#f7c884"
        transform="translate(297 411) rotate(-20)"
      >
        דבר חברון
      </text>
      <path d="M194 471l26 4 14 64-29 8z" fill="#fff4cd" />
      <path
        d="M215 479q13-9 35-37 12-10 15 1l-9 23 33-9q10-2 12 6 3 7-13 12 13 0 10 12-2 5-12 7 10 1 6 12-3 4-14 5 3 10-9 13l-45 9z"
        fill="#efa677"
      />
      <path
        d="M282 476l-18 6m20 13-15 4m10 12-8 2"
        stroke="#bc6953"
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path d="M118 132l12-36 123-25 38 38-2 55-67 59h-92z" fill="#d7c0a4" />
      <path
        d="M153 132q14-55 70-54 44 2 60 22l16 76q20 66-33 77l-87-18-20-24q-30 15-38-26-3-23 24-22Z"
        fill="#efad7c"
      />
      <path
        d="M134 182q12-12 18 6l-8 9"
        stroke="#bc6d52"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M125 162q-10-31 36-67l28 16-12 70-18-7q0-16-34-12"
        fill="#ffe4bd"
      />
      <path
        d="M169 173q28 53 77 53l20-21 32-13 11 46q18 55-54 116-32-22-42-56-49-28-54-75z"
        fill="#fff2cf"
      />
      <path
        d="M169 175q20 72 61 88l-14 3q12 36 38 61l-5-18q7 15 21 30l-15 15q-33-22-42-56-49-28-54-75z"
        fill="#e4b690"
      />
      <path d="M258 230q15-14 32-5-8 15-21 19z" fill="#79372e" />
      <path
        d="M240 231q10-27 41-27 24-2 26 20-10-5-20-5-23-3-47 12"
        fill="#fff7d2"
      />
      <path
        d="M267 150q-17-13-35-10m49 7 14-6"
        stroke="#ffefd1"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M272 165l21 30q-6 11-21 4"
        fill="#e29466"
        stroke="#ad614d"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M234 161q12-6 21 1m33-3 7 1"
        fill="none"
        stroke="#594448"
        strokeWidth="3"
      />
      <path
        d="M157 174l55-17q18-9 51-1l1 18q-4 14-21 14-19-1-27-14l-4-17m52 6q6-6 16-4m1-6q12-4 27 0l3 16q0 11-10 13-12 1-16-12z"
        stroke="#4a3840"
        strokeWidth="3.6"
        fill="none"
      />
      <g fill="#412d34">
        <circle cx="248" cy="165" r="4" />
        <circle cx="292" cy="163" r="3.6" />
      </g>
      <path
        d="M219 121q23-4 43 1m-35 6 30 1"
        stroke="#cd795d"
        strokeWidth="2"
        fill="none"
      />
      <path
        fill="#172039"
        d="M94 115l12-89q1-18 23-17l119-6q21 2 28 23l22 68Z"
      />
      <path
        fill="#304058"
        d="M111 33q8-25 43-18l83-11q23 5 21 18l-17 21-10-17-29-9-48 8z"
      />
      <path fill="#101a2d" d="M98 86q87-28 191-18l9 26-199 24z" />
      <path
        d="M128 163Q17 158 26 135q24-31 164-49 134-12 169 0 29 17-71 39-15-41-154 15z"
        fill="#111b30"
      />
      <path
        d="M27 134q32-30 168-47 113-11 157-2"
        fill="none"
        stroke="#41485d"
        strokeWidth="4"
      />
    </g>
  );
}

export function Hills({ cover = false }: { cover?: boolean }) {
  const id = useId();
  return (
    <svg viewBox="0 0 1440 760" className="hills" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#f7bd5a" />
          <stop offset="1" stopColor="#ff8844" />
        </linearGradient>
      </defs>
      <g className="far">
        <g className="moon" fill="#ffefa6">
          <path d="M555 112a64 64 0 1 0 62 81 71 71 0 1 1-62-81Z" />
          {Array.from({ length: 49 }, (_, i) => (
            <circle
              key={i}
              cx={52 + ((i * 139) % 790)}
              cy={63 + ((i * 97) % 251)}
              r={1 + (i % 3) * 0.6}
            />
          ))}
        </g>
        <circle
          className="sun"
          cx="529"
          cy="263"
          r="137"
          fill={`url(#${id})`}
        />
        <path
          d="M202 161h205q-6-8-28-9-20-37-63-10-32-69-82 7zM611 206h199l-48-9q-30-20-44-10-51-30-73 11zM59 285h85q10-14 36-11 18-41 59-7l82 17"
          fill="#fff5dc"
          className="clouds"
        />
        <g className="ridges">
          <path
            d="M0 291q120 6 204 49 106-59 229-16t228 31q80-36 148 1Q1050 451 1110 455T1440 424V680H0Z"
            fill="#f1b886"
          />
          <path
            d="M0 352l86-35 88 31 149 38 91-18 203 6 139 33 134-26 116 45 190 48 93-14 151-23v277H0Z"
            fill="#df906d"
          />
          <path
            d="M0 396L86 347l88 31 149 38 91-18 203 6 139 33 134-23 116 45 190 44 93-14 151-24v277H0Z"
            fill="#bd7463"
          />
        </g>
        <g fill="#26364a" className="swifts">
          {[
            [654, 142, 1],
            [719, 111, 0.65],
            [776, 163, 0.56],
            [687, 186, 0.45],
          ].map(([x, y, s], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y}) scale(${s}) rotate(${i % 2 ? 12 : -14})`}
              d="M-29-9Q-10-10 0-1 11-17 32-13 8-7 1 8-6-1-29-9"
            />
          ))}
        </g>
      </g>
      <g className="city">
        <Village />
        <Sanctuary cover={cover} />
        <path
          d="M0 445L211 425l115 38 157 4 124-25 140 18 217 26 128-5 165-13 183-32v260H0z"
          fill="#a85847"
        />
        <path
          d="M85 534l255-28 124-22 136-33 159 28 103 9-212 36-264 29z"
          fill="#ee9861"
        />
        <g fill="#fcbe80">
          {Array.from({ length: 10 }, (_, i) => (
            <path
              key={i}
              d={`M${465 + 19 * i} ${472 - 3 * i}l19-4v11l-19 4z`}
            />
          ))}
        </g>
        {[
          [393, 477, 0.97],
          [431, 477, 0.66],
          [788, 486, 0.8],
          [826, 485, 1.17],
          [861, 499, 0.52],
          [68, 452, 0.62],
          [1029, 513, 0.26],
          [1377, 495, 0.59],
          [1406, 484, 0.77],
          [1432, 473, 1.08],
        ].map(([x, y, size]) => (
          <Cypress key={x} x={x} y={y} size={size} />
        ))}
      </g>
      <g className="fields">
        <path
          d="M1440 438Q1251 451 1026 499T670 541L0 587V760H1440Z"
          fill="#8c5546"
        />
        <path
          d="M1440 457L1108 503 929 549 650 572 482 617 381 660 853 580 1042 562 1224 517 1440 487z"
          fill="#df9653"
        />
        <path
          d="M1440 484Q1168 577 961 564T503 648L0 670V760H1440z"
          fill="#4e6454"
        />
        {Array.from({ length: 7 }, (_, i) => (
          <path
            key={i}
            fill="none"
            stroke="#a19255"
            strokeWidth="4"
            d={`M1440 ${498 + i * 14}Q1250 ${568 + i * 13} 1004 ${575 + i * 10}T637 ${611 + i * 14}`}
          />
        ))}
        <path
          d="M0 529q126-17 242 7t285 72 288 58l365 51v43H0Z"
          fill="#34494b"
        />
        <path d="M1440 537Q1246 594 1040 605T678 723H1440Z" fill="#294248" />
        <path
          d="M675 489C873 506 617 543 612 559S805 586 875 639L712 659C805 612 552 598 575 562S837 514 675 489"
          fill="#f8bd72"
        />
        <Cypress x={63} y={604} size={2.4} />
        <Cypress x={433} y={604} size={0.95} />
        <Cypress x={1366} y={620} size={1.35} />
        <Cypress x={1439} y={634} size={2.3} />
      </g>
      {cover ? (
        <g transform="translate(156 232) scale(.75)">
          <Lior />
        </g>
      ) : (
        <g transform="translate(482 94) scale(.382)">
          <image
            href="/figures/lior.webp"
            width="1086"
            height="1448"
            transform="scale(-1 1)"
          />
          <g
            transform="matrix(1 -.19 .19 1 -540 985)"
            fill="#ffe39b"
            textAnchor="middle"
            fontFamily="var(--book)"
            fontWeight="780"
            fontSize="39"
          >
            <text>תלמוד</text>
            <text y="38">בבלי</text>
          </g>
        </g>
      )}
      <path
        d="M0 569Q215 652 399 629T790 670Q995 691 1150 642T1440 574V760H0Z"
        fill="var(--deep)"
      />
      {[
        [34, 625, 1.7],
        [66, 642, 0.86],
        [520, 658, 0.92],
        [574, 660, 0.6],
        [767, 698, 0.45],
        [1210, 665, 1.2],
        [1310, 640, 1.68],
        [1389, 609, 0.7],
      ].map(([x, y, size]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${size})`}>
          <path
            d="M0 0Q-13-18-45-23-23-29-4-10q-8-19-18-31Q0-38 4-5q4-30 28-38Q19-28 14-12q13-14 32-13Q21-14 13 0"
            fill="#355353"
          />
          <path
            d="M4 0q6-40 1-58M8 0q18-32 42-42"
            stroke="#69816a"
            strokeWidth="1.7"
            fill="none"
          />
          <g fill="#d49456">
            <ellipse cx="4" cy="-58" rx="2.6" ry="6" />
            <ellipse
              cx="48"
              cy="-41"
              rx="6"
              ry="2.5"
              transform="rotate(-25 48 -41)"
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
