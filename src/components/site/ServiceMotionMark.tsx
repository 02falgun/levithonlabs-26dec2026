export default function ServiceMotionMark({
  variant,
}: {
  variant: 0 | 1 | 2 | 3;
}) {
  if (variant === 0) {
    return (
      <svg
        viewBox="0 0 88 44"
        fill="none"
        aria-hidden="true"
        className="w-22 h-11 hp-motion-spin-slow"
      >
        <ellipse
          cx="44"
          cy="22"
          rx="32"
          ry="13"
          stroke="var(--hp-accent)"
          strokeOpacity="0.65"
          strokeWidth="1.25"
        />
        <ellipse
          cx="44"
          cy="22"
          rx="20"
          ry="18"
          stroke="var(--hp-accent-text)"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          transform="rotate(24 44 22)"
        />
        <circle cx="76" cy="22" r="2.75" fill="var(--hp-accent-text)" />
        <circle cx="44" cy="22" r="2.5" fill="var(--hp-accent)" />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg
        viewBox="0 0 88 44"
        fill="none"
        aria-hidden="true"
        className="w-22 h-11"
      >
        <circle
          cx="44"
          cy="22"
          r="18"
          stroke="var(--hp-accent)"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          className="hp-motion-pulse"
        />
        <circle
          cx="44"
          cy="22"
          r="12"
          stroke="var(--hp-accent-text)"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <circle
          cx="44"
          cy="22"
          r="5"
          fill="var(--hp-accent)"
          fillOpacity="0.3"
        />
        <g className="hp-motion-orbit">
          <circle cx="62" cy="22" r="3" fill="var(--hp-accent-text)" />
        </g>
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg
        viewBox="0 0 88 44"
        fill="none"
        aria-hidden="true"
        className="w-22 h-11"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M10 ${10 + i * 6} Q28 ${2 + i * 6}, 44 ${10 + i * 6} T78 ${10 + i * 6}`}
            stroke={i === 2 ? "var(--hp-accent-text)" : "var(--hp-accent)"}
            strokeOpacity={i === 2 ? 0.9 : 0.45}
            strokeWidth={i === 2 ? 1.5 : 1.15}
            strokeLinecap="round"
            className="hp-motion-wave"
            style={{ animationDelay: `${i * 0.16}s` }}
          />
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 88 44"
      fill="none"
      aria-hidden="true"
      className="w-22 h-11"
    >
      <rect
        x="24"
        y="6"
        width="16"
        height="14"
        rx="3"
        stroke="var(--hp-accent-text)"
        strokeOpacity="0.7"
        strokeWidth="1.25"
        className="hp-motion-float-a"
      />
      <rect
        x="46"
        y="6"
        width="16"
        height="14"
        rx="3"
        stroke="var(--hp-accent)"
        strokeOpacity="0.55"
        strokeWidth="1.25"
        className="hp-motion-float-b"
      />
      <rect
        x="24"
        y="24"
        width="16"
        height="14"
        rx="3"
        stroke="var(--hp-accent)"
        strokeOpacity="0.55"
        strokeWidth="1.25"
        className="hp-motion-float-b"
      />
      <rect
        x="46"
        y="24"
        width="16"
        height="14"
        rx="3"
        fill="var(--hp-accent)"
        fillOpacity="0.22"
        stroke="var(--hp-accent-text)"
        strokeWidth="1.25"
        className="hp-motion-float-a"
      />
    </svg>
  );
}
