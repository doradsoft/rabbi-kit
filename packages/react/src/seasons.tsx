const ink = "#203e45";
const wine = "#a63d32";
const gold = "#e99942";
const ivory = "#fff4d4";

function Olive({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d="M0 0Q-4-23 0-48" fill="none" stroke={ink} strokeWidth="2" />
      <path
        d="M0-5Q-12-7-16-25Q-5-21 0-5M-1-11Q12-13 14-35Q1-26-1-11M-2-24Q-13-29-14-45Q-3-40-2-24M-1-32Q-5-48 6-58Q10-47-1-32"
        fill={ink}
      />
      <path
        d="M-1-11Q7-20 14-35Q12-13-1-11M-2-24Q-4-35-14-45Q-3-40-2-24"
        fill={ivory}
        opacity=".25"
      />
      <path d="M-1-29l6-6m-7 17-6-5" stroke={ink} strokeWidth="1.5" />
      <circle cx="6" cy="-35" r="3" fill={wine} />
      <circle cx="-8" cy="-23" r="3.5" fill={wine} />
    </g>
  );
}

function Well() {
  return (
    <>
      <Olive x={163} y={136} angle={37} />
      <Olive x={176} y={143} angle={64} />
      <Olive x={59} y={143} angle={-45} />
      <path fill={gold} d="M13 147l81-16 113 10-19 7 39 3-74 8H67l13-4z" />
      <path fill={ink} d="M26 148l62-6 110 5-18 5-67 4-59-4z" />
      <path
        fill={ink}
        d="M51 100Q61 76 122 77Q176 77 188 98L184 137Q171 154 119 154T53 137Z"
      />
      <path
        fill={gold}
        d="M54 106Q110 128 183 107L181 137Q165 151 119 151T56 136Z"
      />
      <path
        fill={ivory}
        d="M56 108Q85 118 125 116L122 151Q69 151 56 136Z"
        opacity=".73"
      />
      <path
        fill={wine}
        opacity=".64"
        d="M155 112Q178 109 185 103L181 137Q167 148 126 151L157 141L144 139L161 132L145 127Z"
      />
      <path
        stroke={ink}
        strokeWidth="2"
        fill="none"
        d="M54 120Q61 128 88 131Q147 138 183 122M72 128l2-16m31 21-1-15m34 14 2-15m27 11 2-17m-108 14 1 15m26-9-1 17m34-14v18m32-22-2 19m24-24-1 17"
      />
      <path
        fill={ink}
        d="M48 95C56 69 177 70 190 94V107C177 129 60 129 48 106Z"
      />
      <path
        fill={gold}
        d="M50 95C63 73 172 73 188 95L187 105C172 126 62 125 51 105Z"
      />
      <path fill={ivory} d="M50 95q18-17 68-17t70 17c-13 19-124 21-138 0" />
      <path fill={ink} d="M65 95C83 80 157 80 173 95C157 108 82 109 65 95Z" />
      <path
        fill={ivory}
        opacity=".55"
        d="M89 95l15-1 14 1-11 1zm17 4 25-2-4 2zm25-6 15-1-4 2z"
      />
      <path
        fill={gold}
        d="M78 119l10 2-3 1-7-1zm17 5 6 1-3 2zm-25 9 8 2-4 1zm22 6 13 1-5 2-9-1zm24-12 8-1-3 2z"
      />
      <path
        stroke={ink}
        strokeWidth="2"
        fill="none"
        d="M52 97Q71 113 122 111T187 97M71 108l4-7m-4 7v7m32-4v10m0-10 1-6m34 5-2-6m2 6v10m26-14-3-5m3 5v9"
      />
      <path
        fill={ink}
        d="M62 93L58 31L72 30L78 94ZM156 92L161 23L175 22L171 95Z"
      />
      <path fill={wine} d="M60 31L68 29L72 93H64ZM163 26H170L166 93L158 91Z" />
      <path stroke={gold} strokeWidth="2" d="M63 42L66 82M165 36L162 79" />
      <path fill={ink} d="M47 29L187 19L191 32L49 43Z" />
      <path fill={wine} d="M49 31L186 21L187 28L51 39Z" />
      <path fill={gold} d="M49 31L186 21L181 24L50 34Z" />
      <path
        fill="none"
        stroke={ink}
        strokeWidth="5"
        d="M188 26l6 18 9-2M116 30L117 54"
      />
      <path stroke={gold} strokeWidth="2" d="M116 31L117 54" />
      {[103, 109, 115, 121].map((x) => (
        <path key={x} d={`M${x} 26l4 13`} stroke={gold} strokeWidth="4" />
      ))}
      <path
        fill="none"
        stroke={ink}
        strokeWidth="3"
        d="M101 67Q112 37 132 65"
      />
      <path fill={ink} d="M98 64q15-8 37-1l-3 24q-15 6-29 1z" />
      <path fill={wine} d="M101 67q11 4 29 0l-2 18q-15 4-23 1z" />
      <path fill={gold} d="M104 68l9 1 1 18-8-1zm13 1h3v18h-3z" />
      <path
        fill="none"
        stroke={ink}
        strokeWidth="3"
        d="M101 72q16 4 32-1m-29 11q12 3 28-1"
      />
      <path fill={ivory} d="M103 65q11-5 27-1-13 4-27 1" />
      <path
        fill={ink}
        d="M50 151q-19-6-24-21 16 5 21 14-4-13 2-18 5 9 3 16 3-8 12-9l-7 12 13-5-10 11zm117 1q3-12 14-13l-3 7 12-14 2 11q8-10 20-8l-16 12 8 1z"
      />
    </>
  );
}

function Scroll() {
  return (
    <>
      <path fill={gold} d="M19 149l115-18 80 13-52 4 49 7-119 5z" />
      <g transform="translate(0 8) rotate(-11 109 89)">
        <path
          fill={ink}
          d="M49 33Q73 25 103 36Q139 47 162 34L165 126Q131 140 102 129Q76 119 50 127Z"
        />
        <path
          fill={gold}
          d="M51 35Q72 28 103 39Q138 50 160 38L163 124Q134 137 104 126Q73 116 52 124Z"
        />
        <path
          fill={ivory}
          d="M53 35Q72 28 103 39Q133 49 155 41L151 126Q128 132 104 123Q76 114 54 121Z"
        />
        <path fill={gold} d="M53 35L80 32Q64 80 80 118L54 121Z" opacity=".55" />
        <path
          fill="none"
          stroke={wine}
          strokeWidth="2.5"
          d="M59 43Q76 38 102 47T151 50M61 112Q78 109 102 117T154 119"
        />
        {[0, 1, 2].map((i) => (
          <g
            key={i}
            transform={`translate(${72 + 26 * i} ${52 + i * 5})`}
            fill={ink}
          >
            <path d="M0 0l20 2v3L0 4zm0 9 16 1 3 4L0 12zm0 9 20 2-1 3L3 22zm0 9 20 2v3L0 30zm0 9 16 2 4 4L0 39zm0 9 20 1v4L0 48z" />
          </g>
        ))}
        <path fill={ink} d="M51 32q-13-1-15 12l-2 71q2 18 27 13l3-94z" />
        <path fill={gold} d="M50 35q-10 0-11 9l-2 70q1 12 19 12l3-89z" />
        <path d="M44 45l-2 69 6 7 2-75z" fill={ivory} />
        <ellipse cx="51" cy="36" rx="13" ry="6" fill={ink} />
        <path
          d="M42 36q8-7 18 0-7 6-12 0l7-1"
          fill="none"
          stroke={ivory}
          strokeWidth="2"
        />
        <path
          fill={ink}
          d="M153 34v-8q-8-9 5-15 15 7 6 15v7q12 1 13 8l-1 83q-1 8-10 8v13q6 11-6 13-12-3-6-13v-13q-10-1-10-9l1-82z"
        />
        <path
          fill={wine}
          d="M152 20l6-6 5 6-5 7zm-4 24 25 1-1 74-24 2zm8 89h7v14h-7z"
        />
        <path
          fill={gold}
          d="M149 44h11l-2 76h-10zm-1 79q10 5 24 0l-3 4h-18zm-1-83q8-8 25 0-6 4-25 0"
        />
        <path d="M152 45l-1 70" stroke={ivory} strokeWidth="3" />
      </g>
    </>
  );
}

function Purim() {
  return (
    <>
      <Scroll />
      <g transform="translate(122 113) rotate(-24)">
        <path d="M-6 0L5-2L8 45q6 12-7 12-14 0-8-12z" fill={ink} />
        <path d="M-4 2L2 2L4 46H-4Z" fill={wine} />
        <path d="M-3 5L0 4V44H-3Z" fill={gold} />
        <ellipse cx="0" cy="49" rx="7" ry="3" fill={gold} />
        <path fill={ink} d="M-15-24L-4-33L81-30L87-23L84 9L-15 11Z" />
        <path fill={gold} d="M-12-20L84-20L80 5L-12 8Z" />
        <path fill={ink} d="M-8-15L77-16L75 0L-8 3Z" />
        <path fill={wine} d="M-11-23L-3-30L80-27L83-23Z" />
        <path fill={ivory} d="M11-13L70-12L71-9L11-6Z" />
        <path fill={wine} d="M20-6L73-8L73-2L20 0Z" />
        <path
          fill={ink}
          d="M-7-21L-3-27L4-23L11-27L14-17L21-13L17-5L20 4L11 7L7 15L-1 12L-8 16L-12 7L-19 3L-15-7L-20-14Z"
        />
        <circle r="14" cy="-6" fill={wine} />
        <path d="M1-18L4-10L13-7L4-3L0 6L-4-3L-12-6L-4-10Z" fill={gold} />
        <circle r="3" cy="-6" fill={ivory} />
      </g>
      <path
        d="M197 37l9-19 2 4zm7 9 18-12v6zm2 8 16 2-3 4zM28 66L13 52l2 7zm-4 7L9 71l3 5z"
        fill={wine}
      />
    </>
  );
}

function Matzah({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path
        fill={ink}
        d="M-63 0L-62-8L-53-16L-45-18C-24-29 23-28 41-20L51-19L61-12L64-3L62 8L49 17L35 20Q18 26-16 23L-38 20L-48 15L-60 9Z"
      />
      <path
        fill={gold}
        d="M-61-1L-59-9L-52-13L-41-18C-25-26 27-25 42-17L51-16L59-10L61-2L59 6L48 14L33 18Q14 23-15 20L-38 17L-48 12L-58 7Z"
      />
      <path
        fill={wine}
        opacity=".65"
        d="M-55 6Q-25 19 10 16L40 12L59 1L56 8L39 16L13 21L-17 20L-40 15Z"
      />
      <path
        fill={ivory}
        d="M-58-1Q-58-9-43-14L-29-19Q-8-22 8-20L32-18L50-12L57-5Q58 0 49 4L37 9L17 13L-4 14L-27 11L-46 7Z"
      />
      <path
        fill={gold}
        d="M-53-3L-44-9L-35-8L-30-14L-18-16L-23-10L-15-5L-25-5L-28 1L-42-2L-42 3L-51 1ZM-19 7L-12 0L-5 4L2 1L14 7L5 11ZM0-17L18-17L23-11L34-11L40-6L24-4L19-7L4-8L11-11ZM29 6L31 0L37-2L47-2L44 2Z"
        opacity=".78"
      />
      {[5, 8, 10, 11, 10, 8].map((count, row) => (
        <path
          key={row}
          stroke={wine}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1.5 8"
          d={`M${-4.6 * count + (row % 2) * 4} ${row * 5 - 16}h${count * 9.5 - 5}`}
        />
      ))}
    </g>
  );
}

function Seder() {
  return (
    <>
      <path fill={gold} d="M14 145l48-22 78 7 83 20-48 9-116-5z" />
      <path fill={wine} d="M20 113l84-37 91 48-51 43-115-21 24-15z" />
      <path
        d="M32 112l43 15-29 16 96 18 26-20M49 139l94 17 14-12"
        fill="none"
        stroke={ivory}
        strokeWidth="2.5"
      />
      <path fill={ink} d="M40 124l95-22 70 42-43 9-87-7z" />
      <g>
        <path
          fill={ink}
          d="M138 35C140 7 220 9 218 36L207 79Q204 94 185 101L185 109Q192 114 185 119L187 130Q190 133 202 135Q225 148 181 151Q137 149 153 137L169 131L172 120Q163 114 172 109L172 101Q153 96 148 79Z"
        />
        <path
          fill={ivory}
          d="M142 39Q177 55 214 39L204 77Q199 94 177 98Q155 93 151 76ZM175 101L181 100L182 110H175ZM173 114Q176 110 184 114L179 117H174ZM175 120H181L183 133L193 136Q178 141 160 137L174 132ZM154 141Q182 147 204 139Q202 152 156 145Z"
        />
        <path
          fill={ink}
          opacity=".3"
          d="M142 40Q176 59 214 40L204 79Q200 91 178 98L171 95L177 86L169 57L148 58Z"
        />
        <path
          fill={ink}
          d="M197 47L210 43L200 77L191 88L195 65L189 68ZM149 52L154 54L159 75L153 71ZM184 56L188 55L185 84L180 91Z"
        />
        <path
          fill={ivory}
          d="M156 48L167 51L169 84L163 80ZM174 55L180 54L178 69Z"
        />
        <path
          fill="none"
          stroke={ink}
          strokeWidth="2"
          d="M151 69Q179 85 205 68M154 78Q178 92 201 77"
        />
        <path
          fill={gold}
          d="M177 71L183 79L177 86L172 79ZM161 69L166 75L165 81L160 76ZM195 69L196 75L191 81L190 76Z"
        />
        <ellipse cx="178" cy="34" rx="38" ry="14" fill={ivory} />
        <ellipse cx="178" cy="35" rx="34" ry="11" fill={wine} />
        <path
          fill={ink}
          opacity=".6"
          d="M145 35Q156 17 208 30Q178 27 171 36Q151 31 145 35"
        />
        <path
          d="M181 41Q195 42 204 36M166 40L172 41"
          fill="none"
          stroke={ivory}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
      <Matzah x={88} y={127} angle={3} />
      <Matzah x={91} y={116} angle={-2} />
      <Matzah x={86} y={104} angle={4} />
      <path
        fill={gold}
        d="M24 69l7 6 9 2-9 3-2 8-4-7-9-2 7-3zM128 20l3 8 7 3-8 2-3 8-2-8-8-2 8-3z"
      />
    </>
  );
}

function Ear({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path fill="none" stroke={gold} strokeWidth="3" d="M0 62Q-3 8 0-38" />
      <path
        fill="none"
        stroke={gold}
        strokeWidth="1.5"
        d="M-7-19l-7-26M-6-27l-4-27M0-39V-60M5-27l5-27M7-19l7-26"
      />
      <path fill={gold} d="M0-29Q-9-36 0-50Q8-35 0-29" />
      {[0, -9, -18, -27].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path
            fill={gold}
            d="M-1 6Q-13 5-11-9Q-3-6-1 6M1 6Q0-5 11-10Q13 1 1 6"
          />
          <path fill={wine} d="M-1 6Q-8 5-10-4L-2 3ZM2 6L11-5Q11 2 2 6" />
        </g>
      ))}
    </g>
  );
}

function Blessings() {
  return (
    <>
      <path fill={gold} d="M11 144l84-19 128 24-73 9-93-4 11-3z" />
      <path fill={ink} d="M22 145L78 130L209 147L167 153L68 150Z" />
      <path
        fill={ink}
        d="M92 124Q27 104 12 61Q39 71 56 91Q36 62 40 37Q63 55 70 95Q70 64 123 34Q114 74 92 89Q122 66 143 70L113 117Z"
      />
      <Ear x={54} y={84} angle={-34} />
      <Ear x={76} y={70} angle={-8} />
      <Ear x={92} y={79} angle={21} />
      <Ear x={113} y={79} angle={38} />
      <path fill={gold} d="M41 113L86 94L97 101L52 121Z" />
      <path stroke={wine} strokeWidth="3" d="M44 114l44-18M50 119l44-19" />
      <path
        fill={ink}
        d="M149 98Q166 58 183 59L180 71Q208 50 218 61L207 76L229 82Q220 97 193 97L205 105L173 109Z"
      />
      <path
        fill={ivory}
        opacity=".4"
        d="M164 97L210 66L188 87L217 83L189 92Z"
      />
      <g transform="translate(144 106) rotate(9)">
        <path
          fill={ink}
          d="M-62 11Q-68-7-47-20Q-33-39-12-36Q3-46 25-34Q50-31 56-12C78 13 51 33 25 35Q-57 39-62 11Z"
        />
        <path
          fill={wine}
          d="M-59 7Q-60-7-45-18Q-33-35-12-34Q6-42 22-31Q46-30 54-10Q73 10 43 26Q-35 46-59 7Z"
        />
        <path
          fill={gold}
          d="M-59 3Q-58-8-46-16Q-38-33-12-32Q0-40 22-29Q40-29 51-12Q65 4 46 16C19 28-48 29-59 3Z"
        />
        <path
          fill={ivory}
          d="M-50-8Q-37-28-21-26L-35-18L-28-16ZM-15-30Q5-38 19-28Q8-30-3-23ZM26-24Q42-20 44-10L32-17L18-15Z"
        />
        <path
          fill={wine}
          d="M-40-22Q-15-12-18 13Q-23-2-45-16ZM-12-33Q11-17 8 13Q1-11-21-31ZM19-30Q41-15 34 10Q30-10 10-31Z"
        />
        <path
          d="M-37-12Q-25-7-22 3M-14-25Q-2-18 3-5M17-26Q28-18 31-7"
          fill="none"
          stroke={ivory}
          strokeWidth="3"
        />
        <path
          fill={ivory}
          d="M-47-2l5-4-1 4zm8 2 5 2-4 2zm21-11 5-3-1 4zm6 6 6 2-5 2zm25-11 5 4-5-1zm8 14 4 4-5-1zm25-3 4 4-5-1z"
        />
      </g>
      <path
        fill={ink}
        d="M43 89L48 86Q50 102 66 109C99 127 74 158 42 150C20 145 19 124 33 111Q45 102 43 89Z"
      />
      <path
        fill={wine}
        d="M45 98Q51 110 62 113C85 123 72 153 43 147Q17 137 39 114Z"
      />
      <path
        fill={gold}
        d="M43 110Q39 118 39 139Q29 129 43 110M48 109Q46 125 51 137Q42 132 48 109"
      />
      <g transform="translate(83 136) rotate(28)">
        <path
          d="M0-39C1-22 26-21 26-1C26 24-22 27-23 1C-24-17-6-22-5-39Z"
          fill={ink}
        />
        <path
          d="M-2-29C3-20 23-16 22-1C22 20-20 22-20 2Q-21-9-2-29Z"
          fill={ivory}
        />
        <path
          d="M-2-20C1-14 17-11 17 0C17 15-16 16-16 2Q-15-10-2-20Z"
          fill={wine}
        />
        <path
          stroke={gold}
          strokeWidth="2"
          d="M-8-6l3 3m-6 4 4 1m4 6 1-4m4-11 1-4m5 8 3-2m-5 9 4-2M0-2v3"
        />
      </g>
    </>
  );
}

export function Season({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 240 180"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      strokeLinejoin="round"
    >
      {id === "toldot" && <Well />}
      {id === "purim" && <Purim />}
      {id === "seder" && <Seder />}
      {id === "blessings" && <Blessings />}
    </svg>
  );
}
