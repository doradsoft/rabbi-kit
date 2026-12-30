import { useId } from "react";

function Bookshelf() {
  const colors = [
    "#6f3f41",
    "#2e595c",
    "#454469",
    "#8d4c44",
    "#222944",
    "#314162",
  ];
  return (
    <g>
      <path fill="#241e30" d="M0 26H161V512H0z" />
      {[139, 252, 365, 478].map((y, row) => (
        <g key={row} transform={`translate(0 ${y})`}>
          {Array.from({ length: 8 }, (_, i) => {
            const h = 74 + ((i * 13 + row * 7) % 25);
            return (
              <g
                key={i}
                transform={`translate(${i * 18 - 3} 0) rotate(${i === 6 && row === 1 ? 9 : 0})`}
              >
                <rect
                  y={-h}
                  width="17"
                  height={h}
                  fill={colors[(row * 3 + i + (i < 3 ? -i : 2)) % 6]}
                  rx="2"
                />
                <path
                  stroke="#f6b869"
                  opacity=".7"
                  strokeWidth="1.6"
                  d={`M1 ${6 - h}h15m-15 4h15M1 -10h15m-15 4h15`}
                />
                <path
                  fill="#edbd78"
                  opacity=".7"
                  d={`M5 ${17 - h}h7v2H5zm0 4h7v1H5zm2 5h3v3H7z`}
                />
                <path fill="#131629" opacity=".25" d={`M0 0v-${h}h4V0z`} />
              </g>
            );
          })}
          <path fill="#533442" d="M0 0h148v10H0z" />
          <path fill="#956349" d="M0 0h148v3H0z" />
        </g>
      ))}
      <path d="M0 24H163V500H146V42H0Z" fill="#563849" />
      <path d="M0 24H165v4H0zM155 31h3v409h-3z" fill="#a06848" />
      <path d="M0 20H172v8H0z" fill="#795144" />
    </g>
  );
}

function WindowScene() {
  return (
    <>
      <path
        d="M225 425V217a174 174 0 0 1 348 0v208Z"
        fill="#12172f"
        stroke="#343451"
        strokeWidth="27"
      />
      <path
        d="M225 425V217a174 174 0 0 1 348 0v208Z"
        stroke="#a46c49"
        fill="var(--sky)"
        strokeWidth="4"
      />
      <g className="night-sky">
        {Array.from({ length: 37 }, (_, i) => {
          const x = 258 + ((i * 71) % 282),
            y =
              130 +
              ((i * 23) % 156) -
              ((i * 71) % 282 > 60 && (i * 71) % 282 < 215 ? 55 : 0);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i % 3 === 0 ? 1.85 : 0.96}
              fill="#ffeab4"
            />
          );
        })}
        <path fill="#ffe9ac" d="M475 95a29 29 0 1 0 38 38 33 33 0 1 1-38-38" />
      </g>
      <circle className="day-sky" cx="481" cy="128" r="34" fill="#fce3a4" />
      <path d="M226 295Q300 232 387 277T572 263V424H226Z" fill="#836075" />
      <path d="M226 335Q354 266 474 299T572 282V423H226Z" fill="#49496d" />
      {Array.from({ length: 14 }, (_, i) => {
        const h = 77 + ((i * 17) % 48);
        return (
          <g key={i} transform={`translate(${228 + i * 24} 420)`}>
            <path d={`M0 0v-${h}h24V0`} fill={i % 3 ? "#343654" : "#54455e"} />
            <path
              fill="#ffc27c"
              d={`M4 ${7 - h}h4v7H4zm10 0h4v7h-4zm-8 14h4v7H6Z`}
            />
          </g>
        );
      })}
      <path
        d="M222 368h350v57H222zM457 360v-71a31 28 0 0 1 62 0v71M536 361V237l8-14 8 14v124"
        fill="#292b4c"
      />
      <path
        d="M483 315v23m-14-23v23m28-23v23M544 249v9"
        stroke="#f5a764"
        strokeWidth="5"
      />
      <path d="M399 46v377m-170-222h340" stroke="#242543" strokeWidth="10" />
      <path d="M401 48v375m-172-218h340" stroke="#76515a" strokeWidth="2" />
      <path d="M206 417h390v14H206z" fill="#5e434c" />
    </>
  );
}

// The figure sits behind the lectern. His fingers rest on the nearer page.
function Teacher() {
  return (
    <g>
      <path
        d="M154 499V327q0-42 38-42h96l56 215"
        fill="#663942"
        stroke="#a0694d"
        strokeWidth="6"
      />
      <path
        d="M172 508l9-110q4-57 56-73l66-23 77 31 44 36 39 126"
        fill="#121626"
      />
      <path d="M262 326l42-12 77 35-19 136-69-135" fill="#f2dfbe" />
      <path d="M306 353l28 6-4 19 27 60-20 27-20-83z" fill="#823c42" />
      <path
        fill="#303049"
        d="M259 315l-24 46 34 7-16 17 81 83-40-98zm132 34 18 39-14 5 9 11-45 72z"
      />
      <g transform="rotate(7 318 262)">
        <path
          d="M254 215Q249 167 299 156Q360 132 391 199Q410 229 389 277L267 296Z"
          fill="#c3afb0"
        />
        <path
          fill="#efb17d"
          d="M270 218Q264 184 328 171Q375 160 390 204L396 243 385 295 326 317 278 281Q251 288 247 257Q242 235 266 241Z"
        />
        <path
          d="M267 255q-17-14-12 5l7 6"
          fill="none"
          stroke="#b26957"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          fill="#fff1d4"
          d="M265 239q3-51 31-48l-7 50-3 22 14 19 18 1 14-11 39 1 14 12 9-25 4-14q14 31 7 47 10 11 1 24 5 15-6 23-1 29-23 37-5 17-24 17-11 11-27-5-17 2-32-19-15-6-16-30-14-8-12-32-11-9 0-39z"
        />
        <path
          d="M278 276q10 38 23 41-3 30 14 41l4-17q13 35 41 42l-6 10q-15 12-31-6-17 0-26-17-17-2-20-29-14-8-12-32-10-8 0-38l6-22z"
          fill="#d3b5a2"
        />
        <path fill="#13182a" d="M216 202l6-54q1-68 90-68 70-1 75 62l4 44Z" />
        <path fill="#0c1020" d="M215 167q89-36 173-8l3 24-172 22Z" />
        <path
          fill="#0c1020"
          d="M174 204q-1-28 116-40 114-10 150 21 21 22-43 39l-11-26q-66-15-108 17l-10 21q-90-1-94-32z"
        />
        <path
          d="M180 197q53-34 156-35 79 0 104 22M245 106q46-40 108-14"
          stroke="#50506a"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M317 219q9-8 24-3m33 0q10-4 17 1"
          fill="none"
          stroke="#fff3cf"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M299 231l-38-2m45-4q20-6 42 0l-1 14q-1 13-18 15-21 3-24-10l-2-13zM347 231q10-6 21 0m0-6q15-6 32-1l-2 17q-2 11-15 11t-15-12z"
          fill="none"
          stroke="#494352"
          strokeWidth="3.5"
        />
        <path
          d="M358 236l10 21q2 7-13 6"
          fill="none"
          stroke="#ad5d49"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g fill="#493239">
          <ellipse cx="333" cy="239" rx="3.5" ry="5" />
          <ellipse cx="385" cy="237" rx="3.5" ry="5" />
        </g>
        <path
          d="M337 286q17 14 35-2"
          fill="#8a5144"
          stroke="#954f42"
          strokeWidth="3"
        />
        <path
          d="M352 268q-18-7-34 23 7-5 19-4 12 2 17-7 8 8 31 6-15-25-33-18z"
          fill="#fff5de"
        />
        <path
          d="M334 310q3 12 10 15m41-18q3 12-4 22m-25 23q2 7 0 13"
          stroke="#e6cbb3"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <path
        d="M207 387q-32 7-34 58l-1 37q5 44 53 40l92-32-13-41-67 6 6-36"
        fill="#23273f"
      />
      <path
        d="M231 456l70-7m-81-11 11 18-13 4"
        fill="none"
        stroke="#4d4455"
        strokeWidth="3"
      />
      <path d="M287 451l22-6 15 43-24 6z" fill="#edd4ab" />
      <path d="M310 453l36-10q10-1 22 10l15 14-12 12-48 5z" fill="#ecab79" />
    </g>
  );
}

function Book() {
  return (
    <g>
      <path
        d="M192 539l47-67 136 6 145-4 55 62-1 10-162 5q-16 13-42 10t-32-10l-146-3z"
        fill="#6e2e34"
        stroke="#44232b"
        strokeWidth="4"
      />
      <path
        d="M202 539l38-71 141 15 133-15 50 69-162 7q-23 11-47 1z"
        fill="#d59555"
      />
      <path
        d="M203 534l29-76q104-12 146 17 68-31 150-14l35 71q-115-13-185 17-65-23-175-15Z"
        fill="#ffe5a7"
      />
      <path
        className="pages"
        d="M211 528l26-76q80-16 141 23l-1 68q-49-22-166-15Z"
        fill="#fff2c5"
      />
      <path
        className="pages"
        d="M377 544l1-69q45-39 147-24l34 75q-94-19-182 18Z"
        fill="#fff4d1"
      />
      <path d="M338 459q36 14 40 16l-1 68-27-11z" fill="#e5ba78" />
      <path d="M378 475q15-13 42-20l-16 79-27 10z" fill="#f3cf8e" />
      {Array.from({ length: 8 }, (_, i) => (
        <g
          key={i}
          stroke="#bc8451"
          strokeWidth={i === 0 ? 3 : 1.9}
          fill="none"
          opacity=".72"
          transform={`translate(0 ${i * 7})`}
        >
          <path d={`M${245 - i * 2} 464q44-6 91 5${i === 4 ? "" : "l17 5"}`} />
          <path d={`M406 477q53-19 ${i === 7 ? "84" : "110"}-13`} />
        </g>
      ))}
      <path d="M395 493q-22 21-22 48l-1 59h15l2-56q-1-33 6-51" fill="#ef5b3b" />
      <path d="M375 555h11v27h-11z" fill="#bf342d" />
    </g>
  );
}

// The paired triplets of glass panels and the diagonal wood inlay at Machon Lev.
function StudyHall() {
  return (
    <g>
      <path d="M134 24H609V489H134Z" fill="#67433e" />
      <path d="M159 24H611v18H159zM159 331H611v13H159z" fill="#92604b" />
      <path d="M159 24H611M159 334H611" stroke="#c98c59" strokeWidth="4" />
      <path d="M167 344h442v145H167z" fill="#905641" />
      <path
        d="M240 344L167 469v20h23l72-145M406 489l151-145h28L450 489M522 489l87-68v27l-48 41"
        fill="#623c3a"
      />
      {Array.from({ length: 6 }, (_, i) => (
        <g
          key={i}
          transform={`translate(${186 + 65 * i + (i > 2 ? 25 : 0)} 54)`}
        >
          <rect
            width="52"
            height="255"
            fill="var(--sky)"
            stroke="#372c39"
            strokeWidth="8"
          />
          <g stroke="#22233b" strokeWidth="2" fill="none">
            <path d="M0 19L52 57V0H26Z" fill={i % 2 ? "#297980" : "#823f53"} />
            <path d="M0 110L52 50V100L0 151Z" fill="#317482" />
            <path d="M0 119Q52 126 52 170V200L0 164Z" fill="#ad5948" />
            <path d="M0 236L52 154V255H19Z" fill="#506493" />
            <circle
              cx={i % 2 ? 20 : 32}
              cy={i % 2 ? 54 : 98}
              r="13"
              fill="#e59b4e"
            />
            <path d="M26 0V255M0 84H52M0 170H52M0 19L52 80M0 196L52 246" />
          </g>
          <path
            className="day-sky"
            d="M0 0h52v255H0z"
            fill="#ffe891"
            fillOpacity=".32"
            style={{ mixBlendMode: "screen" }}
          />
          <path d="M-7 261h66" stroke="#b17f54" strokeWidth="4" />
        </g>
      ))}
      <path d="M376 42h37v289h-37z" fill="#b4815b" />
      <path d="M376 42h12v289h-12z" fill="#865147" />
      <path d="M611 22v467" stroke="#563849" strokeWidth="14" />
    </g>
  );
}

function StudyBooks() {
  return (
    <g
      transform="translate(0 411)"
      textAnchor="middle"
      fontFamily="var(--book)"
      fontWeight="750"
      fontSize="21"
    >
      {(
        [
          ["תלמוד בבלי", "#612a32", 187, 77],
          ["מדרש רבה", "#193e53", 164, 37],
          ["מי השילוח", "#214b45", 173, 0],
        ] as const
      ).map(([name, color, width, y]) => (
        <g key={name} transform={`translate(-6 ${y})`}>
          <rect
            width={width}
            height={40}
            rx="5"
            fill={color}
            stroke="#251f2e"
            strokeWidth="2"
          />
          <path
            d={`M0 4H${width - 4} M0 35H${width - 4} M19 2v36m4-36v36 M${width - 20} 2v36m4-36v36`}
            stroke="#d8a261"
            strokeWidth="1.5"
          />
          <path d={`M0 30H${width}v7H0Z`} fill="#000" opacity=".14" />
          <text x={width / 2 + 1} y="26" fill="#ffdc94">
            {name}
          </text>
        </g>
      ))}
    </g>
  );
}

export function Study({ profile = false }: { profile?: boolean }) {
  const id = useId();
  return (
    <svg className="study" viewBox="0 0 820 600" aria-hidden="true">
      <defs>
        <radialGradient id={id}>
          <stop stopColor="#ffe29b" stopOpacity=".62" />
          <stop offset="1" stopColor="#ec9355" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "cone"} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#ffdd77" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffe59c" stopOpacity=".1" />
        </linearGradient>
      </defs>
      {profile ? <StudyHall /> : <WindowScene />}
      <Bookshelf />
      <path d="M0 489H659L792 568H0Z" fill="#a85e3c" />
      <path d="M0 504h680l64 39H0z" fill="#bb7546" />
      <path d="M0 566H793v20H0z" fill="#633441" />
      <path d="M0 566H793v5H0z" fill="#e89356" />
      <ellipse
        cx="354"
        cy="531"
        rx="276"
        ry="23"
        fill="#623038"
        opacity=".65"
      />
      {profile ? (
        <image
          href="/figures/barhaim.webp"
          x="116"
          y="43"
          width="366"
          height="458"
        />
      ) : (
        <Teacher />
      )}
      <g className="lamp">
        <ellipse cx="615" cy="500" rx="72" ry="14" fill="#73403a" />
        <path
          d="M612 495q11-42 10-101t-38-78"
          fill="none"
          stroke="#a97044"
          strokeWidth="13"
        />
        <path
          d="M612 473q10-41 7-98-5-48-33-56"
          fill="none"
          stroke="#f5bc64"
          strokeWidth="4"
        />
        <path
          d="M563 497q3-14 32-16l10-23h19l11 22q32 3 33 17z"
          fill="#cc8541"
        />
        <path d="M563 497h105v5H563z" fill="#ffd375" />
        <circle cx="615" cy="451" r="14" fill="#e5a759" />
        <circle cx="614" cy="448" r="5" fill="#ffdb8a" />
        <g className="lamp-light">
          <circle cx="540" cy="342" r="224" fill={`url(#${id})`} />
          <path
            d="M454 327L335 516Q468 560 660 517L601 326Z"
            fill={`url(#${id}cone)`}
          />
          <ellipse
            cx="502"
            cy="512"
            rx="171"
            ry="33"
            fill="#fff8af"
            opacity=".32"
          />
        </g>
        <g transform="rotate(-7 533 321)">
          <path
            d="M530 262v-20m-6-3h12v11h-12"
            fill="#e7b461"
            stroke="#e7b461"
            strokeWidth="5"
          />
          <path d="M440 326q5-67 44-67h86q36 0 45 67z" fill="var(--lamp)" />
          <path
            d="M478 270h87q16 0 22 19H456q6-17 22-19"
            fill="#faffdb"
            opacity=".27"
          />
          <path d="M443 322h173v8H442z" fill="#e8a44c" />
          <ellipse cx="529" cy="329" rx="88" ry="8" fill="var(--bulb)" />
          <g className="cord">
            <path d="M583 331v54" stroke="#cf9149" strokeWidth="2.5" />
            <circle cx="583" cy="387" r="6" fill="#ffc960" />
          </g>
        </g>
      </g>
      <Book />
      {profile ? (
        <StudyBooks />
      ) : (
        <g transform="translate(-14 430)">
          {(
            [
              ["#713845", 65, 182],
              ["#205152", 31, 156],
              ["#964534", 0, 171],
            ] as const
          ).map(([color, y, w], i) => (
            <g key={i} transform={`translate(0 ${y})`}>
              <rect width={w} height="33" rx="4" fill={color} />
              <path d={`M${w - 11} 5H36v23h${w - 47}z`} fill="#e9bd7c" />
              <path
                stroke="#ac7144"
                strokeWidth="2"
                d={`M39 13h${w - 52}M39 20h${w - 52}`}
              />
            </g>
          ))}
        </g>
      )}
      <g transform="translate(660 460)">
        <ellipse cx="27" cy="74" rx="54" ry="8" fill="#744238" />
        <path
          d="M46 21q36-4 25 22-6 11-24 11"
          fill="none"
          stroke="#d6b59d"
          strokeWidth="8"
        />
        <path d="M-3 9h59l-7 54q-2 13-43 7z" fill="#ffdfb5" />
        <ellipse cx="26" cy="10" rx="30" ry="6" fill="#dba677" />
        <ellipse cx="26" cy="12" rx="24" ry="4" fill="#64373b" />
        <path
          className="steam"
          d="M15 0C34-23-3-21 18-47M34-7C54-32 18-37 39-66"
          fill="none"
          stroke="#ffe9ca"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
