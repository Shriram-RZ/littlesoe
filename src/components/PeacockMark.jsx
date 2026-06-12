// Animated peacock emblem used by the preloader and spinner.
// Tail feathers fan out in a staggered sequence, then the body settles in.
const FEATHERS = Array.from({ length: 9 }, (_, i) => ({
  i,
  angle: -64 + i * 16, // -64deg .. +64deg
  delay: 0.12 + i * 0.075,
}));

export default function PeacockMark({ className = "" }) {
  return (
    <svg
      className={`peacock ${className}`}
      viewBox="0 0 200 210"
      role="img"
      aria-label="Little Soe peacock"
    >
      <defs>
        <linearGradient id="ls-feather" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a9279" />
          <stop offset="1" stopColor="#0e4a3d" />
        </linearGradient>
        <radialGradient id="ls-eye" cx="0.5" cy="0.42" r="0.6">
          <stop offset="0" stopColor="#0a3a30" />
          <stop offset="0.45" stopColor="#0a3a30" />
          <stop offset="0.5" stopColor="#c9a24b" />
          <stop offset="0.8" stopColor="#c9a24b" />
          <stop offset="0.82" stopColor="#2a9279" />
          <stop offset="1" stopColor="#0e4a3d" />
        </radialGradient>
      </defs>

      {/* Tail fan */}
      <g>
        {FEATHERS.map(({ i, angle, delay }) => (
          <g
            key={i}
            style={{
              transform: `rotate(${angle}deg)`,
              transformOrigin: "100px 150px",
              transformBox: "view-box",
            }}
          >
            <g
              className="peacock__feather"
              style={{
                transformOrigin: "100px 150px",
                transformBox: "view-box",
                animationDelay: `${delay}s`,
              }}
            >
              <line
                x1="100"
                y1="150"
                x2="100"
                y2="72"
                stroke="url(#ls-feather)"
                strokeWidth="3.4"
                strokeLinecap="round"
              />
              <ellipse cx="100" cy="62" rx="10" ry="17" fill="url(#ls-eye)" />
            </g>
          </g>
        ))}
      </g>

      {/* Body */}
      <g className="peacock__body">
        <path
          d="M100 156 C78 126 82 100 100 92 C118 100 122 126 100 156 Z"
          fill="url(#ls-feather)"
        />
        <circle cx="100" cy="86" r="6.4" fill="#0e4a3d" />
        <path
          d="M100 80 q-3 -7 -8 -9 M100 80 q0 -8 0 -11 M100 80 q3 -7 8 -9"
          stroke="#c9a24b"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M104 87 l7 2 -7 2 Z" fill="#c9a24b" />
      </g>
    </svg>
  );
}
