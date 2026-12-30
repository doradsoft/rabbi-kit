import { useId } from "react";

function Palm({ frond }: { frond: string }) {
  return (
    <g>
      <path
        fill="#5c3c42"
        d="M323 559Q337 455 337 286L358 291Q349 462 351 561Z"
      />
      <path
        fill="#ae6a43"
        d="M323 559Q337 455 337 286L345 290Q343 442 333 559Z"
      />
      {Array.from({ length: 17 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${339 - i * 0.55} ${339 + i * 12})`}
          d="M-4 0L5 5L14 1L5 10Z"
          fill="#774848"
        />
      ))}
      <path
        d="M294 243L303 320L316 302L318 344L327 327L343 367L350 341L362 356L377 309L380 332L396 258Z"
        fill="#674043"
      />
      <path
        d="M293 247L305 311L313 290L324 328L328 278L344 331L338 245Z"
        fill="#ad613e"
      />
      <path
        d="M335 230L342 326L352 282L359 318L368 264L373 281L383 230Z"
        fill="#7f4b3e"
      />
      <path
        d="M313 250L322 300L326 274L335 306L331 247ZM359 247L363 275L366 250Z"
        fill="#e29850"
      />
      {[-1, 1].map((sign) => (
        <g key={sign} transform={`translate(354 218) scale(${sign} 1)`}>
          <use href={frond} transform="rotate(67) scale(.97)" fill="#363648" />
          <use href={frond} transform="rotate(45) scale(.91)" fill="#194149" />
          <use href={frond} transform="rotate(-52) scale(.9)" fill="#597047" />
          <use
            href={frond}
            transform="rotate(-25) scale(1.01)"
            fill="#326352"
          />
          <use href={frond} transform="rotate(6) scale(.98)" fill="#193f45" />
          <use href={frond} transform="rotate(30) scale(.88)" fill="#47624a" />
        </g>
      ))}
      <use
        href={frond}
        transform="translate(358 217) rotate(-71) scale(1.16)"
        fill="#416d50"
      />
      <use
        href={frond}
        transform="translate(357 220) rotate(-12) scale(.79)"
        fill="#68804a"
      />
      <use
        href={frond}
        transform="translate(353 219) rotate(192) scale(.91 -1)"
        fill="#7b8043"
      />
      <use
        href={frond}
        transform="translate(348 230) rotate(54) scale(.72)"
        fill="#2a4b45"
      />
      <use
        href={frond}
        transform="translate(353 218) rotate(87) scale(.83)"
        fill="#214442"
      />
      <use
        href={frond}
        transform="translate(352 221) scale(-1 1) rotate(81) scale(.84)"
        fill="#52683d"
      />
    </g>
  );
}

function Sapling() {
  return (
    <g>
      <path d="M287 641L314 632L361 642L335 649Z" fill="#686f44" />
      <path
        d="M307 642L318 481L294 451L323 474L329 427L329 471L367 440L326 485L315 642Z"
        fill="#5b3a48"
      />
      <path d="M307 640L319 484L311 639Z" fill="#d99059" />
      <path
        d="M277 456Q262 441 280 428Q272 413 295 411Q294 394 316 399Q332 372 350 403Q371 396 368 423Q389 410 395 438Q416 450 391 458L371 451L356 466L332 453L314 468L295 457Z"
        fill="#344f43"
      />
      <path
        d="M274 448L259 439L274 431Q264 415 288 416Q282 391 307 396L323 379L340 394L356 383L364 407L341 405L346 424L319 410L313 430L300 420L297 451L287 442Z"
        fill="#788943"
      />
      <path
        d="M256 420L276 421L272 432ZM280 402L300 401L294 421ZM294 389L311 404L314 390ZM321 378L324 392L341 397ZM340 419L368 417L356 434ZM362 408L380 420L370 429ZM294 441L307 431L311 444Z"
        fill="#e5b853"
      />
      <path
        d="M321 438L347 445L354 427L367 436L390 430L393 447L375 442L365 455L359 445L344 455Z"
        fill="#63804a"
      />
      <path d="M312 637L420 652L433 655L310 643Z" fill="#704154" opacity=".7" />
    </g>
  );
}

function Students() {
  return (
    <g>
      <path
        d="M-8-2L109 8L116 6L51-1L78 0L42-6L32-5L47-2L10-5Z"
        fill="#66475b"
        opacity=".75"
      />
      <path d="M-9-40L11-40L9-24L15-3H7L-1-29L-5-4H-13Z" fill="#293246" />
      <path d="M-5-35L-10-5H-14L-9-39H-2Z" fill="#475773" />
      <path d="M-13-5L-5-5L1-1L0 1H-14ZM7-4L15-4L21 0L7 1Z" fill="#191d37" />
      <path d="M-4-66V-59L5-58V-65Z" fill="#b76845" />
      <path d="M-7-61L-13-57L-10-37L10-36L12-55L5-61L2-56Z" fill="#ffe6ae" />
      <path d="M2-56L6-61L10-58V-37H1L5-48Z" fill="#c69a80" />
      <path d="M-5-73Q-3-79 5-76L8-66L3-63L-5-66Z" fill="#ffb46b" />
      <path d="M-6-69Q-11-81 3-78L8-74H0L-2-68Z" fill="#523443" />
      <path d="M-6-76Q-4-81 4-78L-1-76Z" fill="#14162a" />
      <path d="M-9-56L-12-46L0-39L3-43L-5-49L-3-56Z" fill="#de8654" />
      <path d="M-8-61Q-15-60-14-50L-6-47L-3-55Z" fill="#fff0cc" />
      <path d="M-2-47L9-54L13-40L2-35Z" fill="#854138" />
      <path d="M2-37L12-41" stroke="#eda64c" strokeWidth="2" />
      <path d="M39-36L37-4H31L29-26L23-5H17L20-39Z" fill="#252942" />
      <path d="M24-37L22-20L19-6L17-5L20-39Z" fill="#5c526b" />
      <path d="M17-6H23V-2H11ZM31-5H38V-1H26Z" fill="#171a32" />
      <path d="M25-64V-60L31-57L32-66Z" fill="#b76746" />
      <path d="M23-74L22-65L28-62L34-66L35-74Z" fill="#f0aa6a" />
      <path d="M21-72Q23-80 34-76Q39-71 32-65L29-72Z" fill="#48303c" />
      <path d="M26-76Q30-81 36-75L30-74Z" fill="#131831" />
      <path d="M19-56L25-61L31-57L36-59L41-51L39-36L20-36Z" fill="#287368" />
      <path d="M31-58L37-58L42-53L40-37H29L34-47Z" fill="#20404d" />
      <path d="M36-59Q29-54 33-38L44-39Q49-53 36-59" fill="#29304b" />
      <path d="M11-49L19-50L24-47L26-34L19-37L11-36Z" fill="#573748" />
      <path d="M9-51H17L19-49L25-51L26-48L19-46L10-48Z" fill="#fff1bc" />
      <path d="M35-55L33-43L21-44L19-40L36-37L40-52Z" fill="#dc8658" />
      <path d="M32-56Q37-61 41-52L39-46L32-48Z" fill="#397d73" />
    </g>
  );
}

/** View from the lawn of Machon Lev's beit midrash, based on the JCT campus3 photograph. */
export function Campus() {
  const id = useId();
  const ref = (name: string) => `#${id}-${name}`;
  const paint = (name: string) => `url(${ref(name)})`;
  return (
    <svg
      viewBox="0 0 680 440"
      x="30"
      y="0"
      width="745"
      height="483"
      className="campus-view"
      overflow="visible"
      role="img"
      aria-labelledby={id + "-title"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id={id + "-title"}>
        בית המדרש של מכון לב בירושלים בשעת בין הערביים, ותלמידים בחברותא ברחבה
      </title>
      <defs>
        <pattern
          id={id + "-ashlar"}
          width="78"
          height="32"
          patternTransform="skewY(-4)"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0H78M0 16H78M23 0V16M62 16V32"
            stroke="#774d51"
            opacity=".3"
            strokeWidth="1.2"
          />
          <path d="M0 1H19M40 17H58" stroke="#fff4bc" opacity=".55" />
          <path d="M23 2H52V14H23Z" fill="#fff0b1" opacity=".09" />
        </pattern>
        <linearGradient id={id + "-sun"} x2=".2" y2="1">
          <stop stopColor="#ffe7a4" />
          <stop offset=".5" stopColor="#fbb876" />
          <stop offset="1" stopColor="#c57958" />
        </linearGradient>
        <linearGradient id={id + "-shade"} x2="0" y2="1">
          <stop stopColor="#a26b68" />
          <stop offset=".7" stopColor="#76566a" />
          <stop offset="1" stopColor="#433b54" />
        </linearGradient>
        <linearGradient id={id + "-glass"} x2="0" y2="1">
          <stop stopColor="#2a3554" />
          <stop offset=".64" stopColor="#745370" />
          <stop offset="1" stopColor="#ffa959" />
        </linearGradient>
        <g id={id + "-pane"}>
          <path d="M0 0L22-2V64L0 65Z" fill="#30273e" />
          <path d="M0 0L22-2V5L4 7V65H0Z" fill="#573c49" />
          <path d="M5 62V8L20 6V61Z" fill="#337382" />
          <path
            d="M5 9Q18 14 18 33Q15 23 5 23ZM20 37Q4 42 6 61L17 54Z"
            fill="#ffac51"
          />
          <path d="M6 30L12 26L17 32L11 37ZM7 57L20 50V60Z" fill="#df6143" />
          <path d="M21 62L0 65" stroke="#e7a56e" strokeWidth="2" />
        </g>
        <g id={id + "-frond"}>
          <path d="M0 0Q54-93 110-36L94-41L102-26L79-42L90-22L68-37L74-20L58-33L61-18L43-31L44-14L33-24L32-8L24-18Z" />
          <path d="M2-2Q60-82 108-37Q61-89 2-2" fill="#ebaa55" />
          <path
            d="M42-33L50-45L57-38L68-48L65-37L87-43L65-51L49-46Z"
            fill="#eab85d"
            opacity=".55"
          />
        </g>
        <g id={id + "-hedge"}>
          <path
            d="M0 0Q-7-24 13-25Q9-46 32-43Q39-71 58-47Q83-53 78-28Q106-26 95 0Z"
            fill="#213e46"
          />
          <path
            d="M1-13Q0-25 14-26Q8-47 33-43Q37-68 57-48L39-44L42-36L23-38L27-22L13-23L16-16Z"
            fill="#6c834e"
          />
          <path
            d="M32-8Q42-26 57-24L54-32Q73-45 78-24Q90-29 93-12Z"
            fill="#365d4c"
          />
        </g>
        <g id={id + "-post"}>
          <path d="M-5 0L-2-230H2L5 0Z" fill="#392c46" />
          <path d="M-3-223L-5 0H-2Z" fill="#efb076" />
          <path d="M-8 0V-42H8V0" fill="#4b3851" />
          <path d="M-9-42H9M-6-38H6" stroke="#edb275" strokeWidth="2" />
        </g>
        <g id={id + "-lamp"}>
          <path d="M-9-241H9L3-228H-3Z" fill="#342c44" />
          <circle cy="-253" r="22" fill="#ffc668" opacity=".14" />
          <circle cy="-253" r="15" fill="#ffd489" />
          <circle cx="-3" cy="-256" r="10" fill="#fff5bd" />
        </g>
      </defs>
      <g transform="translate(18 4) scale(.633)">
        <path d="M-87 538V376L-2 364L100 421V551Z" fill="#48415a" />
        <use
          href={ref("hedge")}
          transform="translate(-80 521) scale(1.5 1.8)"
        />
        <path
          fill="var(--backdrop, #30365b)"
          d="M-12 499L8 409L61 364L92 307L190 287L271 71L425 108L640 198L882 136L971 240L1017 229L998 511Z"
        />
        <path d="M6 441L6 368L33 379L47 360L88 368L111 492H3Z" fill="#ae6860" />
        <path
          d="M8 372L87 391M16 409L16 429M25 411L25 432M56 420L56 440"
          stroke="#f4aa60"
          strokeWidth="5"
        />
        <path
          d="M17 297H120M35 289H88M360 71H424M145 90H195M928 67H985M953 59H1011"
          stroke="#a77a80"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          fill="#f4ba7e"
          d="M176 138l3 9 9 3-9 3-3 9-3-9-9-3 9-3ZM302 36l2 6 6 2-6 2-2 6-2-6-6-2 6-2ZM91 205l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"
        />
        {/* Paving crosses the lawn diagonally at the foot of the stairs. */}
        <path
          d="M-17 515L140 477L664 559L995 563L1022 647L865 663L38 555Z"
          fill="#75834f"
        />
        <path
          d="M-15 536L992 650L875 681L527 667L389 680L63 643L99 626L-11 617Z"
          fill="#b97058"
        />
        <path
          d="M-15 536L992 650L963 657L-5 551ZM518 592L645 609L414 665L327 641ZM2 563L445 665L380 677L-5 587Z"
          fill="#ffce8e"
        />
        <path
          d="M11 605L615 674M75 548L37 570M229 564L54 622M355 581L168 652M805 634L637 671M868 640L720 675"
          stroke="#734358"
          strokeWidth="2"
          opacity=".52"
        />
        {/* Receding western wing and its projecting ribs. */}
        <path d="M56 513L108 251L440 202L389 562Z" fill={paint("sun")} />
        <path d="M56 513L108 251L440 202L389 562Z" fill={paint("ashlar")} />
        {[109, 156, 209, 269, 336].map((x, i) => {
          const y = 250 - i * 8;
          const h = 263 + 16 * i;
          return (
            <g
              key={x}
              transform={`translate(${x} ${y}) skewX(${-11 + i * 1.1})`}
            >
              <path d={`M0 0L8-4V${h}H0Z`} fill="#ffe0a2" />
              <path d={`M8-4L16 1V${h}H8Z`} fill="#9e5960" />
              <path d={`M16 0L27 15V${h}H16Z`} fill="#a45856" opacity=".4" />
            </g>
          );
        })}
        <path
          d="M247 263L350 228L428 307L380 508L296 435L352 410Z"
          fill="#824a56"
          opacity=".45"
        />
        {/* Upper east face with the two groups of three windows. */}
        <path
          d="M623 61L758 39L759 46L779 41L780 33L873 15L874 22L900 15L908 122L975 111L999 618L637 595Z"
          fill={paint("sun")}
        />
        <path d="M665 55L982 181L999 618L636 594Z" fill={paint("shade")} />
        <path
          d="M623 61L900 15L908 122L975 111L999 618L637 595Z"
          fill={paint("ashlar")}
        />
        <path
          d="M757 42L760 48L766 495H758ZM781 34L789 44L796 501H789ZM873 20L882 25L901 509H894ZM899 17L915 122L930 531L919 522Z"
          fill="#5a4260"
          opacity=".6"
        />
        <path
          d="M780 35L789 498M874 23L895 505"
          stroke="#ffce89"
          opacity=".6"
          strokeWidth="2"
        />
        {[678, 706, 733, 796, 825, 855].map((x, i) => (
          <use
            key={x}
            href={ref("pane")}
            transform={`translate(${x} ${247 - 3 * i}) skewX(${i * 0.4})`}
          />
        ))}
        {/* Glazed doorways sit behind the shallow stone arches. */}
        {[414, 518, 663, 793].map((x, i) => (
          <g
            key={x}
            transform={`translate(${x} ${486 + i * 6}) scale(${i === 0 ? 0.84 : 1} 1)`}
          >
            <path d="M0 0Q47-29 93 2L96 112L-5 103Z" fill="#332a43" />
            <path d="M4 4L28 22L26 87L-3 102Z" fill="#885159" />
            <path d="M29 12H94V85H27Z" fill="#aa6141" />
            <path d="M31 16H90V83H30Z" fill="#f2a555" />
            <path d="M32 42L86 19H90V84H31Z" fill="#c35e46" />
            <path
              d="M30 21H92M48 15V83M69 15V83"
              fill="none"
              stroke="#3d3048"
              strokeWidth="4"
            />
            <path d="M0 0Q44-27 95 2H86Q43-15 2 5Z" fill="#54384a" />
          </g>
        ))}
        <path
          d="M400 318L435 87L455 84L456 78L526 62L546 63L546 56L626 40L647 42L634 596L606 591L608 491Q560 466 520 490L514 585L486 582L491 486Q450 459 411 484L403 578L376 574Z"
          fill={paint("sun")}
        />
        <path
          d="M400 318L435 87L455 84L456 78L526 62L546 63L546 56L626 40L647 42L634 596L606 591L608 491Q560 466 520 490L514 585L486 582L491 486Q450 459 411 484L403 578L376 574Z"
          fill={paint("ashlar")}
        />
        <path d="M647 42L669 48L665 598L634 596Z" fill={paint("shade")} />
        <path
          d="M624 41L645 43L631 592L619 591Z"
          fill="#ffe1a1"
          opacity=".59"
        />
        <path
          d="M453 82L460 79L407 482L397 554ZM546 62L557 68L513 482L502 479Z"
          fill="#c07156"
        />
        <path
          d="M428 139L638 243L632 479L398 361Z"
          fill="#87546a"
          opacity=".28"
        />
        <path d="M524 100L546 95L521 415L497 417Z" fill="#945552" />
        <path d="M531 108L544 105L521 392H508Z" fill={paint("glass")} />
        {Array.from({ length: 7 }, (_, i) => (
          <path
            key={i}
            stroke="#f8ad68"
            strokeWidth="2.5"
            d={`M${528 - i * 3} ${139 + i * 36}l14-1`}
          />
        ))}
        <path d="M508 392H522L518 413L497 417Z" fill="#f0a964" />
        <path d="M416 570L601 579L617 605L397 583Z" fill="#925763" />
        <path
          d="M416 571L601 580M410 576L606 588M403 582L611 596"
          stroke="#f6b47d"
          strokeWidth="3"
        />
        {[1, 70, 141, 214, 279, 652, 731, 854, 924].map((x, i) => (
          <use
            key={x}
            href={ref("hedge")}
            transform={`translate(${x} ${516 + x * 0.11}) scale(${i % 3 === 0 ? 0.83 : 1} ${1 + (i % 3) * 0.6})`}
          />
        ))}
        <g transform="translate(-352 -59)">
          <Palm frond={ref("frond")} />
        </g>
        <g fill="none" stroke="#27384a" strokeWidth="3">
          <path d="M231 567V539L392 555V584M562 606V578L709 592V623" />
          {[233, 566].map((x) =>
            Array.from({ length: 18 }, (_, i) => (
              <path
                key={x + i}
                d={`M${x + 8 * i} ${515 + 0.11 * x + 0.8 * i}v27`}
              />
            )),
          )}
        </g>
        <g transform="translate(77 543) skewX(-6) scale(.58)">
          <use href={ref("post")} />
          <use href={ref("lamp")} />
        </g>
        <use href={ref("post")} transform="translate(939 650) skewX(1)" />
        <path
          d="M889 413V422H977V413"
          stroke="#392c46"
          strokeWidth="5"
          fill="none"
        />
        <path d="M890 420H977" stroke="#e1a271" strokeWidth="1.5" />
        <use href={ref("lamp")} x="889" y="641" />
        <use href={ref("lamp")} x="977" y="641" />
        <g transform="translate(461 605) scale(1.1)">
          <Students />
        </g>
        <g transform="translate(190 577) scale(-.81 .81)">
          <Students />
        </g>
        <Sapling />
      </g>
    </svg>
  );
}
