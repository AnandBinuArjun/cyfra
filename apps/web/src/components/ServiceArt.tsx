const icons = [
  "M32 5 53 13v17q0 16-21 26Q11 46 11 30V13Z M23 30l6 6 12-13",
  "M18 47a12 12 0 0 1-2-24 17 17 0 0 1 33 3A11 11 0 0 1 48 47Z M32 38V24m-6 6 6-6 6 6",
  "M14 7h27l9 9v41H14Z M22 21h15M22 30h18M23 42l6 6 12-12",
  "M32 26a9 9 0 1 0 0-18 9 9 0 1 0 0 18ZM14 52v-5a18 14 0 0 1 36 0v5Z",
  "M5 33h13l8-21 11 40 8-19h14M11 16h4m35 34h4",
  "M19 17 4 32l15 15M45 17l15 15-15 15M38 8 26 56",
];
export function ServiceArt({ index }: { index: number }) {
  const color = [
    "#bc1237",
    "#1551c2",
    "#1551c2",
    "#4338ca",
    "#0f766e",
    "#2563eb",
  ][index];
  return (
    <svg
      className="service-art"
      aria-hidden="true"
      viewBox="0 0 168 126"
      fill="none"
      style={{ color }}
    >
      {[38, 20, 2].map((y, i) => (
        <g key={y} transform={"translate(0 " + y + ")"}>
          <path
            d="M7 42 84 3l77 39v8L84 89 7 50Z"
            fill="currentColor"
            opacity={0.26 + i * 0.23}
          />
          <path
            d="M7 42 84 3l77 39-77 39Z"
            fill="var(--background)"
            stroke="currentColor"
            strokeOpacity=".4"
          />
          <path d="M7 42 84 3l77 39-77 39Z" fill="currentColor" opacity=".1" />
        </g>
      ))}
      <path
        transform="translate(84 44) scale(1 .57) rotate(35) translate(-32 -32)"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
        d={icons[index]}
      />
    </svg>
  );
}
