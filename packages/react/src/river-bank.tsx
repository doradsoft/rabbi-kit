import { useId } from "react";

function DatePalm() {
  const leaf = useId();
  const fruit = useId();
  return (
    <g>
      <defs>
        <g id={leaf}>
          <path
            fill="currentColor"
            d="M0 0Q14-20 31-23l-3 4 9-5 13-1-6 4 13-4 9 2-8 3 11-1Q84-16 97 3L81-8l7 10-16-13 8 15-18-18 6 15-15-16 1 12-8-11-3 14-5-12-7 15-1-14-12 16 3-13Z"
          />
          <path fill="#41625b" d="M0 0Q49-45 92-2 47-36 0 0Z" />
        </g>
        <g id={fruit}>
          <path
            d="M0 0q-15 1-18 19m18-19q-9 3-11 20"
            fill="none"
            stroke="#c47c49"
            strokeWidth="2"
          />
          <path
            fill="#924837"
            d="M-22 16q0-9 11-5 9 2 6 10l-3 7-2-3-4 6-2-6-4 3Z"
          />
          <path
            fill="#e49753"
            d="M-22 22q-4-8 4-10l-1 7zm6-4q-1-7 4-6l-1 6Zm-2 8-1-5 3-1Z"
          />
        </g>
      </defs>
      <path fill="#16283a" d="M-9 2Q27 116 12 202L46 199Q29 87 7-3Z" />
      <path fill="#405353" d="M-8 3Q22 97 14 202l14-6Q30 106 0 4Z" />
      <path fill="#ce8055" d="M-9 9Q15 97 15 189l5-23Q17 77-9 9Z" />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${6 + i * 3 - i * i * 0.12} ${32 + i * 13}) rotate(${-13 + i}) scale(${0.63 + i * 0.035})`}
          fill="#16283a"
          d="M-12-6 0 0 11-5 11 1 1 8-8 4-3 3-12 0Z"
        />
      ))}
      <g color="#203d46">
        <use href={`#${leaf}`} transform="rotate(-90) scale(.76 .58)" />
        <use href={`#${leaf}`} transform="rotate(-57) scale(.92 .72)" />
        <use href={`#${leaf}`} transform="rotate(47) scale(.77 .95)" />
        <use
          href={`#${leaf}`}
          transform="scale(-1 1) rotate(-39) scale(.9 .73)"
        />
        <use
          href={`#${leaf}`}
          transform="scale(-1 1) rotate(57) scale(.71 .83)"
        />
      </g>
      <g color="#16283a">
        <use
          href={`#${leaf}`}
          transform="scale(-1 1) rotate(-10) scale(1.06 1.05)"
        />
        <use href={`#${leaf}`} transform="rotate(-15) scale(.99 1.09)" />
        <use
          href={`#${leaf}`}
          transform="scale(-1 1) rotate(21) scale(.99 1.12)"
        />
        <use href={`#${leaf}`} transform="rotate(24) scale(.91 1.08)" />
        <path
          d="M-24 10 0-13 23 7 13 11 21 24 8 18 10 33-3 24-6 32-9 20-18 26-15 14Z"
          fill="#16283a"
        />
      </g>
      <path
        d="M-96-23Q-61-57-14-18-61-50-96-23ZM-67-53q16-5 41 12-24-13-41-12Zm56 4 4-25-7 20Zm24 5q7-23 31-30-20 11-31 30ZM-76 10q19-21 47-18-31 2-47 18Z"
        fill="#cb8257"
      />
      <use href={`#${fruit}`} transform="translate(-6 9) rotate(10)" />
      <use href={`#${fruit}`} transform="translate(10 7) scale(-.9 .84)" />
    </g>
  );
}

function Reeds() {
  return (
    <g fill="#16283a">
      <path d="M-13 4q0-17-24-31 19 2 29 20-11-19-6-38L-2-9Q-1-32 18-46L6-9q12-17 25-14L11 4Z" />
      <path
        d="M-5 2q-3-30-20-42M2 2q3-32-4-57M10-3q9-22 21-30"
        fill="none"
        stroke="#203d46"
        strokeWidth="2.5"
      />
      <path
        fill="#b9704a"
        d="M-23-37q-8-1-10-13 8 2 10 13Zm20-13q-7-6-2-17 6 5 2 17Zm30 20q2-10 12-12-4 10-12 12Z"
      />
    </g>
  );
}

export function RiverBank() {
  const id = useId();
  return (
    <g>
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="#2d504d" />
          <stop offset=".35" stopColor="#203d46" />
          <stop offset=".94" stopColor="#16283a" />
        </linearGradient>
      </defs>
      <g fill="#98543f" opacity=".7">
        <path d="M621 660l105-25-39 13Zm111-31 45-13-17 8Zm61-29 91-26-14 7Zm118-36 41-10-17 7Z" />
        <path d="M20 567l59 13 33 13Zm98 30 48 19-14-3Zm108 56 72 21-23-2Z" />
      </g>
      <g transform="translate(850 485) scale(-.66 .68)">
        <DatePalm />
      </g>
      <g transform="translate(975 395)">
        <DatePalm />
      </g>
      <path
        fill={`url(#${id})`}
        d="M610 672Q683 649 739 637L818 607l27-3 16-10Q951 562 1101 552V702H723Z"
      />
      <path
        fill="#be7553"
        d="M610 672q76-25 129-35l79-30-43 21 28-6-50 14-19 8-19-1Zm254-79q63-24 153-32l-67 13 15 1-62 8Z"
      />
      <path
        fill="#446258"
        d="M707 661q128-51 244-65l-40 11 64-4-180 36Zm232-76 161-19-69 13Z"
      />
      <path
        fill="#16283a"
        d="M610 672l106-19-49 19 108-20 79-3 67-15 31-18 48 5 27-13 74-9v103H684l-57-10 33-5Z"
      />
      <path
        fill="#203d46"
        d="M790 658l48-9 55 2-99 13Zm113-16 96-17 102-6v6l-83 10-47-2Z"
      />
      <g transform="translate(775 640) scale(.66)">
        <Reeds />
      </g>
      <g transform="translate(906 618) scale(-.76 .8)">
        <Reeds />
      </g>
      <g transform="translate(1057 599)">
        <Reeds />
      </g>
      <path
        fill="#16283a"
        d="M0 570l27 8 24-2 17 15 25 3 32 24 18-2 26 17 32 8 14 18 56 11 29 14-49 5 23 5-67 8H0Z"
      />
      <path
        fill="#aa6050"
        d="M0 570l27 8 24-2 17 15 25 3 32 24-14-2-14-8-26-4-17-15-33-4Zm96 60 35-13 12-1 25 17 33 8 14 18-34-12-14 3-30-22Zm109 30 66 10 29 14-32-7Z"
      />
      <path
        fill="#d78d55"
        d="M1 571l50 5 13 14-13-9-22-1Zm69 22 23 1 21 15-22-10Zm70 24 26 13-13-2Zm26 16 35 8 9 10Z"
      />
      <path
        fill="#315054"
        d="M0 579l53 12-16 18-37 5Zm69 24 25 7-9 14-44 14 20-19Zm34 29 31-4 14 10-13 17-71 1Zm40 28 15-18 27 11 19 15-32-6Zm73 16 57 7-31 2Z"
      />
      <g transform="translate(41 596) scale(.76)">
        <Reeds />
      </g>
      <g transform="translate(162 644) scale(-.47 .45)">
        <Reeds />
      </g>
    </g>
  );
}
