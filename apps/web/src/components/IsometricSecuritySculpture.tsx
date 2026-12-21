export function IsometricSecuritySculpture() {
  return (
    <div className="relative rounded-[16px] border border-[#E2E8F0] bg-[#F6F8FB] p-4 sm:p-6">
      <svg
        viewBox="0 0 560 440"
        className="h-auto w-full"
        role="img"
        aria-labelledby="iso-sculpture-title iso-sculpture-desc"
      >
        <title id="iso-sculpture-title">
          CYFRA interlocking isometric security architecture
        </title>
        <desc id="iso-sculpture-desc">
          Off-axis isometric geometric sculpture representing CYFRA Guard, CYFRA Shield,
          and CYFRA Academy connected around a central architectural core.
        </desc>

        <defs>
          <linearGradient id="isoBlueGlass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1755B8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1755B8" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="isoCrimsonLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#B51235" />
            <stop offset="100%" stopColor="#1755B8" />
          </linearGradient>
        </defs>

        {/* Isometric technical grid */}
        <g stroke="#CBD5E1" strokeWidth="0.75" opacity="0.55">
          <line x1="60" y1="120" x2="500" y2="320" />
          <line x1="60" y1="220" x2="500" y2="420" />
          <line x1="500" y1="120" x2="60" y2="320" />
          <line x1="500" y1="220" x2="60" y2="420" />
        </g>

        {/* Base Midnight Navy architectural plinth */}
        <polygon
          points="280,250 430,320 280,390 130,320"
          fill="#091426"
          opacity="0.95"
        />
        <polygon
          points="280,242 430,312 280,382 130,312"
          fill="#11213B"
          stroke="#1E293B"
          strokeWidth="1.2"
        />

        {/* Middle translucent Royal Blue plane (CYFRA Shield) */}
        <polygon
          points="280,156 410,218 280,280 150,218"
          fill="url(#isoBlueGlass)"
          stroke="#1755B8"
          strokeWidth="1.8"
        />

        {/* Top matte White plane (CYFRA Guard) */}
        <polygon
          points="280,72 394,126 280,180 166,126"
          fill="#FFFFFF"
          stroke="#091426"
          strokeWidth="1.8"
        />

        {/* Interlocking Crimson & Blue structural ribs */}
        <polyline
          points="166,126 166,226 280,280"
          fill="none"
          stroke="#B51235"
          strokeWidth="2.5"
        />
        <polyline
          points="394,126 394,226 280,280"
          fill="none"
          stroke="#1755B8"
          strokeWidth="2.5"
        />
        <line
          x1="280"
          y1="180"
          x2="280"
          y2="340"
          stroke="url(#isoCrimsonLine)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Interconnected Division Nodes */}
        {/* Top node: Guard */}
        <g transform="translate(280, 126)">
          <circle r="7" fill="#B51235" />
          <rect
            x="22"
            y="-18"
            width="132"
            height="34"
            rx="6"
            fill="#FFFFFF"
            stroke="#E2E8F0"
          />
          <text x="34" y="-3" fill="#B51235" fontSize="10" fontWeight="700" fontFamily="monospace">
            01 // GUARD
          </text>
          <text x="34" y="10" fill="#091426" fontSize="10" fontWeight="600" fontFamily="sans-serif">
            VAPT &amp; Readiness
          </text>
        </g>

        {/* Left node: Shield */}
        <g transform="translate(166, 218)">
          <circle r="6" fill="#1755B8" />
          <rect
            x="-136"
            y="-16"
            width="124"
            height="34"
            rx="6"
            fill="#FFFFFF"
            stroke="#E2E8F0"
          />
          <text x="-124" y="-1" fill="#1755B8" fontSize="10" fontWeight="700" fontFamily="monospace">
            02 // SHIELD
          </text>
          <text x="-124" y="12" fill="#091426" fontSize="10" fontWeight="600" fontFamily="sans-serif">
            Posture &amp; Controls
          </text>
        </g>

        {/* Right node: Academy */}
        <g transform="translate(394, 218)">
          <circle r="6" fill="#091426" />
          <rect
            x="16"
            y="-16"
            width="132"
            height="34"
            rx="6"
            fill="#FFFFFF"
            stroke="#E2E8F0"
          />
          <text x="28" y="-1" fill="#091426" fontSize="10" fontWeight="700" fontFamily="monospace">
            03 // ACADEMY
          </text>
          <text x="28" y="12" fill="#475569" fontSize="10" fontWeight="600" fontFamily="sans-serif">
            Isolated Labs
          </text>
        </g>
      </svg>
    </div>
  );
}
