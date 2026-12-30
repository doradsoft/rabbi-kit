import { useId } from "react";

export function Evening() {
  const id = useId();
  const houses = `#${id}-homes`;
  const trees = `#${id}-trees`;
  return (
    <svg viewBox="0 0 1440 260" aria-hidden="true">
      <defs>
        <radialGradient id={id}>
          <stop stopColor="#ffdb9b" stopOpacity=".23" />
          <stop offset="1" stopColor="#ffdb9b" stopOpacity="0" />
        </radialGradient>
        <g id={trees.slice(1)}>
          <path d="M-2 0v-14Q-18-24 0-109 16-29 2-14V0Zm25 4v-10Q10-12 25-77 37-11 27-6V4Z" />
          <path
            d="M0-109Q12-26 4-17q14-13-4-92Zm25 32q10 66 3 69 9-10-3-69Z"
            fill="#385056"
          />
        </g>
        <g id={houses.slice(1)}>
          <path
            fill="#4d505a"
            d="M0 47V19l29-3 8 3V6l26-3 10 5v16l19-3 14 6v20Z"
          />
          <path
            fill="currentColor"
            d="M0 47V19l29-3v31Zm37-4V6l26-3v40Zm22 4V25l33-4v26Z"
          />
          <path
            fill="#a88a70"
            d="M-1 18l30-3v3l-30 3Zm36-14 29-3v3L35 7Zm23 20 35-4v3l-35 4Z"
          />
          <path
            fill="#263644"
            d="M6 26h5v7H6zm12 13q4-9 8 0v8h-8Zm26-25h5v7h-5zm12-1h4v7h-4zm20 17h5v6h-5zm8-1h4v6h-4Z"
          />
          <path fill="#ffc073" d="M17 25h5v7h-5zm28 3h5v7h-5zm21 3h5v6h-5Z" />
        </g>
      </defs>

      <g fill="#ffdfa6">
        <circle cx="1069" cy="80" r="115" fill={`url(#${id})`} />
        <path d="M1072 46A35 35 0 1 0 1103 91 31 31 0 0 1 1072 46Z" />
        <path d="M357 31q1 9 7 10-6 0-7 10-1-10-7-10 6-1 7-10Zm480 23q1 7 6 8-5 0-6 8-1-8-6-8 5-1 6-8Zm416-23 2 6 5 1-5 1-2 6-1-6-5-1 5-1Z" />
        {Array.from({ length: 37 }, (_, i) => (
          <circle
            key={i}
            cx={11 + ((i * 419) % 1389)}
            cy={14 + ((i * i * 19 + i * 13) % 89)}
            r={i % 4 ? 1 : 1.6}
            opacity={i % 3 ? 0.5 : 0.87}
          />
        ))}
      </g>

      <path
        fill="#374654"
        d="M0 96Q121 110 220 92T431 118q67 33 148 1 53-23 123 1l91 26q113-15 148-6t145-13q94-35 166-12t188-24v169H0Z"
      />
      <path
        fill="#464953"
        d="M0 124 149 89l110 13 77 31 94 13 148-18 55 18 77 7 110-25q53-11 106 8l86 16 157-36 124 14 147-33v163H0Z"
      />
      <path
        fill="#645755"
        d="M392 152q91-26 199 1l81 7 165-24-98 31 203-14 97 8-283 45Z"
      />

      <g color="#736558" fill="#203541">
        <use href={houses} transform="translate(947 122) scale(-.68 .68)" />
        <use href={houses} transform="translate(859 137) scale(.6)" />
        <use href={trees} transform="translate(950 154) scale(.42)" />
      </g>
      <path
        fill="#213b43"
        d="M0 129q138-55 283-3l242 48 119 3q100-4 234-27t235 13q169-56 327-77v174H0Z"
      />
      <g fill="#625852">
        <path d="M0 128q132-55 279-2l232 46-198-30Q129 85 0 135Zm48 10q116-42 251 6L526 186l-241-34Q142 99 48 138Z" />
        <path d="M702 175q190-46 341-28-133-7-341 28Zm-48 17q251-52 405-29-157-10-405 29Zm-17 13q217-34 364-32-187 9-364 32Z" />
      </g>
      <g fill="#182f36" color="#92755e">
        <use href={trees} transform="translate(216 136) scale(-.74 .74)" />
        <use href={houses} transform="translate(226 93) scale(1.05)" />
        <use href={houses} transform="translate(395 112) scale(-.85 .85)" />
        <use href={trees} transform="translate(415 170) scale(.65)" />
        <use href={houses} transform="translate(351 125) scale(.95)" />
        <use href={houses} transform="translate(464 145) scale(.68)" />
        <use href={houses} transform="translate(1267 91) scale(-1.18 1.18)" />
        <use href={trees} transform="translate(1133 157) scale(.74)" />
        <use href={houses} transform="translate(1085 122) scale(1.03)" />
        <use href={houses} transform="translate(1104 140) scale(-.87 .87)" />
        <use href={houses} transform="translate(1295 115) scale(-.9 .9)" />
      </g>
      <path
        fill="#152e37"
        d="M0 140q170-35 334 4l129 24q146 14 328 43l172-24q117-38 214-39l117-16 146-32v160H0Z"
      />
      <path
        fill="#395055"
        d="M0 136q107-32 298 2l158 32q161 14 307 42l-352-40-129-31Q144 115 0 145Zm113 5q116-4 264 35l-129-22ZM1440 110l-231 38q-136 10-252 47 173-34 300-43Zm-70 41q-199 14-344 51l102-16Z"
      />
      <path
        fill="#293f45"
        d="M0 156q133-17 284 11t269 27l152 28-220-19-184-24Q145 148 0 165Zm25 20q166-16 301 18-116-17-301-18Zm841 33q129-40 241-42-122 11-241 42Z"
      />

      <g fill="#0e1c2a">
        <use href={trees} transform="translate(94 200) scale(-1.54 1.54)" />
        <use href={trees} transform="translate(161 205) scale(.99)" />
        <use href={trees} transform="translate(534 223) scale(-.52 .52)" />
        <use href={trees} transform="translate(880 229) scale(.56)" />
        <use href={trees} transform="translate(1272 202) scale(-.92 .92)" />
        <use href={trees} transform="translate(1350 182) scale(1.55)" />
        <path d="M0 159q56 0 96 28l28-4 67 15q101-19 208 2t200 17q97-11 212 2 106 15 225-7l76-15q78-18 137-5 119-35 191-35v103H0Z" />
      </g>
    </svg>
  );
}
