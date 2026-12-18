export function HeroArchitectureDiagram() {
  return (
    <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-6 sm:p-8">
      <svg
        viewBox="0 0 480 340"
        className="h-auto w-full"
        role="img"
        aria-labelledby="hero-diagram-title hero-diagram-desc"
      >
        <title id="hero-diagram-title">CYFRA three-pillar security architecture</title>
        <desc id="hero-diagram-desc">
          Interlocking diagram connecting Guard assessments, Academy capability building, and Shield posture tracking.
        </desc>

        {/* Subtle structural grid */}
        <line x1="40" y1="70" x2="440" y2="70" stroke="#E2E8F0" strokeWidth="1" />
        <line x1="40" y1="170" x2="440" y2="170" stroke="#E2E8F0" strokeWidth="1" />
        <line x1="40" y1="270" x2="440" y2="270" stroke="#E2E8F0" strokeWidth="1" />

        {/* Central hexagonal core */}
        <polygon
          points="240,46 312,88 312,172 240,214 168,172 168,88"
          fill="#FFFFFF"
          stroke="#091426"
          strokeWidth="2.5"
        />
        <polygon
          points="240,68 292,98 292,162 240,192 188,162 188,98"
          fill="#F5F7FA"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <text
          x="240"
          y="124"
          textAnchor="middle"
          fill="#091426"
          fontSize="14"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          CYFRA CORE
        </text>
        <text
          x="240"
          y="144"
          textAnchor="middle"
          fill="#475569"
          fontSize="11"
          fontFamily="monospace"
        >
          Evidence + Controls
        </text>

        {/* Guard node (Crimson) */}
        <rect x="28" y="96" width="116" height="68" rx="10" fill="#FFFFFF" stroke="#B51235" strokeWidth="2" />
        <text x="86" y="125" textAnchor="middle" fill="#B51235" fontSize="13" fontWeight="700" fontFamily="sans-serif">
          GUARD
        </text>
        <text x="86" y="144" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="sans-serif">
          VAPT &amp; ISO Readiness
        </text>
        <line x1="144" y1="130" x2="168" y2="130" stroke="#B51235" strokeWidth="2" />

        {/* Academy node (Royal Blue) */}
        <rect x="336" y="96" width="116" height="68" rx="10" fill="#FFFFFF" stroke="#1755B8" strokeWidth="2" />
        <text x="394" y="125" textAnchor="middle" fill="#1755B8" fontSize="13" fontWeight="700" fontFamily="sans-serif">
          ACADEMY
        </text>
        <text x="394" y="144" textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="sans-serif">
          Workshops &amp; Labs
        </text>
        <line x1="312" y1="130" x2="336" y2="130" stroke="#1755B8" strokeWidth="2" />

        {/* Shield node (Midnight Navy — Planned) */}
        <rect x="148" y="236" width="184" height="72" rx="10" fill="#091426" />
        <text x="240" y="266" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="sans-serif">
          SHIELD (PLANNED)
        </text>
        <text x="240" y="286" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontFamily="sans-serif">
          ISO 27001 &amp; DPDP Posture Tracker
        </text>
        <line x1="240" y1="214" x2="240" y2="236" stroke="#091426" strokeWidth="2" />
      </svg>
    </div>
  );
}
