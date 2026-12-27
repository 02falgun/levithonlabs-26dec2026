export function SlashLoader({
  count = 5,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  return (
    <span className={`hp-slash-loader ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="hp-slash-bar"
          style={{ animationDelay: `${i * 0.16}s` }}
        />
      ))}
    </span>
  );
}

export default function SectionIndex({
  label,
  index,
  dark = false,
}: {
  label: string;
  index: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-12">
      <div
        className={`flex items-center justify-between gap-4 pb-5 text-sm uppercase tracking-[0.04em] ${
          dark ? "text-[var(--hp-band-muted)]" : "text-[var(--hp-eyebrow)]"
        }`}
      >
        <div className="flex items-center gap-3.5">
          <span>{label}</span>
          <SlashLoader />
        </div>
        <span
          className={`font-medium tabular-nums ${
            dark ? "text-[var(--hp-band-ink)]" : "text-[var(--hp-ink)]"
          }`}
        >
          ( + {index} )
        </span>
      </div>
      <div
        data-index-line
        className={`h-[1px] w-full ${
          dark ? "bg-[var(--hp-band-border)]" : "bg-[var(--hp-border)]"
        }`}
      />
    </div>
  );
}
