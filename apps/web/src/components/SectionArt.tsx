/** Static isometric plates for secondary pages. No client runtime. */
export function SectionArt({ education }: { education: boolean }) {
  return (
    <svg viewBox="0 0 400 300" aria-hidden="true" className="section-art">
      <defs>
        <linearGradient id="plate" x2="1" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#b6d5ff" />
        </linearGradient>
        <linearGradient id="rim">
          <stop stopColor="#2563eb" />
          <stop offset=".5" stopColor="#1551c2" />
          <stop offset=".51" stopColor="#103f99" />
          <stop offset="1" stopColor="#0b1933" />
        </linearGradient>
      </defs>
      <g stroke="#679df2" fill="none" opacity=".65">
        <path d="m0 170 200 112 200-112M0 145 200 33l200 112M200 0v300" strokeDasharray="5 6" />
        <path d="m0 110 200 112 200-112M0 210 200 98l200 112" />
        <circle cx="42" cy="134" r="5" fill="#1551c2" />
        <circle cx="358" cy="186" r="5" fill="#bc1237" />
      </g>
      {[175, 136, 97].map((y, i) => (
        <g key={y} transform={`translate(200 ${y})`}>
          <path d="M-130 0v15L0 87l130-72V0Z" fill="url(#rim)" />
          <path
            d="M-130 0 0-72 130 0 0 72Z"
            fill={i === 1 ? "#60a5fa" : "url(#plate)"}
            stroke="#fff"
          />
          <path d="m-110 17 18 10" stroke={i === 1 ? "#ff4567" : "#fff"} strokeWidth="4" />
        </g>
      ))}
      <g
        transform="matrix(1 .55 -1 .55 200 97)"
        stroke="#1551c2"
        strokeWidth="5"
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {education ? (
          <path d="M0-22Q-20-33-41-25V28Q-20 20 0 32Q20 20 41 28V-25Q20-33 0-22V32M-30-11l18 3M-30 2l18 3M30-11 12-8M30 2 12 5" />
        ) : (
          <path d="M0-38 -33-26V-5Q-33 21 0 39Q33 21 33-5V-26ZM-15 0 -4 11 16-11" />
        )}
      </g>
    </svg>
  );
}
