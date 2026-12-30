// Two-colour printers' ornaments on facing pages.
const prints: Record<string, React.ReactNode> = {
  synagogue: (
    <>
      <path d="M29 85h90v-5H29zM34 80V37h80v43M30 37h88L74 13Z" />
      <path d="M39 35h70L74 18Z" fill="#c49c62" />
      <path
        d="M41 78V45h14v33m39 0V45h14v33M58 80V54a16 16 0 0 1 32 0v26"
        fill="currentColor"
      />
      <path
        stroke="#ebcb93"
        d="M62 77V56a12 12 0 0 1 24 0v21m-12 0V45m-30 4v24m54-24v24m-48 0V49m55 24V49"
      />
      <path
        d="M14 85h120M20 80Q6 69 16 40q4-14 8 2t-4 38m107-6q-9-12 2-43 11 42-2 43m0-9v20M20 65v20"
        fill="currentColor"
      />
    </>
  ),
  protection: (
    <>
      <path d="M15 80h122M18 51l39-7v36H18zM91 44l44 8v28H91z" fill="#d1ad72" />
      <path d="M24 64h9m4 0h17m-29 9h16m3 0h10m57-11h13m-23 0h7m-7 9h20m4 0h8M48 80l6-46h40l6 46z" />
      <path d="M47 24h9v5h8v-5h14v5h10v-5h12v14H47Z" fill="#d1ad72" />
      <path d="M58 45h32M61 80V66a13 13 0 0 1 26 0v14Z" fill="currentColor" />
      <path d="M76 23V9l19 5-19 4M21 36q8-2 10 3 3-6 11-6m71-6q6-1 9 4 3-6 8-6" />
    </>
  ),
  sanhedrin: (
    <>
      <path d="M48 85h54L86 79H64ZM76 12v65M72 12v65M74 14l-9 11-34 4-11-3m54-12 9 11 34 4 11-3" />
      {[32, 117].map((x) => (
        <g key={x} transform={`translate(${x} 29)`}>
          <path d="M-20 32L0 0l20 32M0 0v31" />
          <path d="M-21 32a22 20 0 0 0 42 0Z" fill="#c59c5f" />
        </g>
      ))}
      <circle cx="74" cy="13" r="6" fill="currentColor" />
    </>
  ),
  kiddush: (
    <>
      <path
        d="M54 26q-2 28 18 32v16L51 83h49L80 74V58q19-4 18-32Z"
        fill="#cca76c"
      />
      <ellipse cx="76" cy="25" rx="22" ry="5" fill="#823922" />
      <path d="M58 39q19 9 35 0M58 34q19 7 35 0m-20 25h6M15 83h121M65 49l-4-5m23 5 5-5" />
      <path
        d="M31 71q10-18-9-30M28 61Q7 58 9 47q11 3 19 14m4 5q1-15 11-19 1 15-11 19M118 72q-4-24 11-35m-10 20q-16-1-14-22 9 7 14 22m-1 6q10-14 23-12-4 9-23 12"
        fill="currentColor"
      />
    </>
  ),
  "rosh-hashanah": (
    <>
      <path
        d="M17 23q47 62 75 13 24-35 41-6l-5 44Q98 55 83 67 42 92 10 27Z"
        fill="#d2a968"
      />
      <path d="M28 37l-7 6m13 0-7 6m14-3-8 9m23-4-5 14m15-13-3 13m18-18-2 13m10-19v13m9-23v18m9-26v24m8-22v23" />
      <ellipse
        cx="129"
        cy="52"
        rx="8"
        ry="23"
        transform="rotate(7 129 52)"
        fill="currentColor"
      />
    </>
  ),
  confession: (
    <>
      <path
        d="M26 80V33a24 24 0 1 1 48 0v47zm48 0V33a24 24 0 1 1 48 0v47z"
        fill="#d3b581"
      />
      <path d="M21 82h107M15 87h119M30 78V34a20 20 0 1 1 40 0v44M79 78V34a19 20 0 1 1 38 0v44" />
      {[32, 41, 50, 59, 68].map((y) => (
        <path key={y} d={`M41 ${y}h17m32 0h17`} strokeWidth={3} />
      ))}
    </>
  ),
  "eighth-candle": (
    <>
      <path d="M57 83h38L75 73zM75 30v49" strokeWidth={4} />
      {Array.from({ length: 4 }, (_, i) => (
        <path
          key={i}
          d={`M${23 + i * 13} 40 Q75 ${99 - 12 * i} ${127 - i * 13} 40`}
        />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} transform={`translate(${23 + i * 13} ${i === 4 ? 24 : 36})`}>
          <path d="M-5 -4h10v5h-10z" fill="currentColor" />
          <path d="M0 -9q-6-3 0-13 7 13 0 13" fill="#b25230" stroke="none" />
        </g>
      ))}
    </>
  ),
  "hanukkah-5787": (
    <>
      <path d="M86 40q25-20 25-2 0 10-18 22m-4-11q16-8 15-11-2-5-17 7" />
      <path
        d="M58 28q10 12 1 16-31 19 3 39h26q29-25-1-40-5-3 0-15Z"
        fill="#ce995e"
      />
      <path
        d="M54 23h37v6H54zm-3 34q19 8 43 0m-42 5q19 9 43 0M68 37h13M44 84h68M27 79q12-16 8-39m-1 17q-18-4-14-16 13 6 14 16m-3 6Q16 51 8 59q7 11 23 4"
        fill="currentColor"
      />
    </>
  ),
};

export function Woodcut({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 150 96"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {prints[id]}
    </svg>
  );
}
