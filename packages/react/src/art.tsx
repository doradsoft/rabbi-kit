import type { Edition } from "./types";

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

export function Seal({ theme }: { theme: Edition["theme"] }) {
  return (
    <svg
      aria-hidden="true"
      className="rk-seal"
      viewBox="0 0 80 68"
      fill="currentColor"
    >
      {theme === "orchard" ? (
        <>
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          >
            <path d="M40 53V16m0 26Q37 31 21 25m19 12Q42 27 58 21" />
            <path d="M40 57C31 49 22 45 9 45v11q15-2 31 7 16-9 31-7V45Q53 44 40 57Z" />
            <path d="M3 50v11q20-1 37 5 17-6 37-5V50" />
          </g>
          <path d="M40 2q-10 12 0 19Q50 12 40 2M14 13q0 13 13 13Q27 15 14 13m52-5Q52 9 53 22 65 22 66 8M25 6q-2 13 10 18 2-14-10-18m27-2Q41 9 45 21q10-5 7-17M8 29q7 12 21 6Q21 26 8 29m64-4q-9-3-20 6 15 5 20-6M25 38q2 10 12 11-2-11-12-11m32-4q-13 0-13 13 10-3 13-13" />
        </>
      ) : (
        <>
          <path
            d="m7 15 6-3v27l11-4V22l30-9v14l11-4V9l6-2v44L7 61zm10 25v12l3-1V39zm10-3v12l3-1V36zm10-3v13l3-1V33zm10-3v14l3-1V30zm10-3v15l3-1V27z"
            fillRule="evenodd"
          />
          <path d="M6 12 9 5l5 4zm58-6 3-6 5 4zM1 65l78-14v5L1 68z" />
        </>
      )}
    </svg>
  );
}

export function Flourish() {
  return (
    <svg
      aria-hidden="true"
      className="rk-flourish"
      viewBox="0 0 220 26"
      fill="currentColor"
    >
      <path d="M0 13 93 12v2zm220 0-93-1v2zM110 1q-9 7 0 14 9-7 0-14m0 24q-6-5 0-9 6 4 0 9M95 6q0 11 12 10Q106 8 95 6m30 0q0 11-12 10 1-8 12-10" />
    </svg>
  );
}
