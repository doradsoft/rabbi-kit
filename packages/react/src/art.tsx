// The two plates share a horizon. On the right the curves converge into a
// beam, on the left they trace a stepped arcade.
export function Optics() {
  return (
    <svg
      aria-hidden="true"
      className="rk-art"
      viewBox="0 0 800 900"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <pattern
          id="rk-grid"
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
        >
          <path d="M80 0H0V80" stroke="currentColor" opacity=".17" />
          <path
            d="M0 5V0H5M75 0h5v5M80 75v5h-5M5 80H0v-5"
            stroke="currentColor"
            opacity=".36"
          />
        </pattern>
      </defs>
      <rect width="800" height="900" fill="url(#rk-grid)" />
      <g className="rk-light">
        <g className="rk-rays" stroke="currentColor">
          {Array.from({ length: 25 }, (_, i) => (
            <path
              key={i}
              d={`M-120 ${70 + i * 11} Q ${385 + i * 9} ${940 - i * 16} 915 ${435 + i * 18}`}
              opacity={0.78 - i * 0.019}
            />
          ))}
        </g>
        <path
          className="rk-beam"
          d="M-40 190 860 743"
          strokeWidth="2"
          stroke="white"
        />
        <g fill="white">
          <circle cx="160" cy="313" r="4" />
          <circle cx="640" cy="608" r="4" />
        </g>
      </g>
    </svg>
  );
}

export function Hebron() {
  return (
    <svg
      aria-hidden="true"
      className="rk-art"
      viewBox="0 0 800 900"
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d="M-100 950V732a282 282 0 0 1 564 0v218Z"
        fill="#870e0b"
        opacity=".32"
      />
      <path
        d="M-90 900V780a196 196 0 0 1 392 0v120Z"
        fill="#650604"
        opacity=".38"
      />
      <g className="rk-arches" stroke="currentColor" strokeWidth="1.25">
        {Array.from({ length: 20 }, (_, i) => {
          const r = 123 + i * 12;
          return (
            <path
              key={i}
              opacity={0.83 - i * 0.033}
              d={`M${87 - r} 905V760a${r} ${r} 0 1 1 ${r * 2} 0v145`}
            />
          );
        })}
      </g>
      <path d="M390 0 800 368V0Z" fill="#9b1008" opacity=".34" />
      <path d="M800 277 498 0h-74l376 344Z" fill="#ff9984" opacity=".2" />
      <path
        d="M547 0 800 231M572 0 800 209M597 0 800 187M622 0 800 165M647 0 800 143"
        stroke="currentColor"
        opacity=".42"
      />
    </svg>
  );
}

export function Brand() {
  return (
    <span className="rk-brand" dir="ltr">
      <svg aria-hidden="true" viewBox="0 0 42 34" fill="currentColor">
        <path d="m0 6 6 2.5V24l13 5.5V34L0 26zM42 6l-6 2.5V24l-13 5.5V34l19-8z" />
        <path d="m9 0 10 4.5V26L9 21.5zM33 0 23 4.5V26l10-4.5z" />
      </svg>
      harav.fans
    </span>
  );
}
