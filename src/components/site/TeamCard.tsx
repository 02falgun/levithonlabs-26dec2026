export default function TeamCard({
  image,
  name,
  role,
  bio,
}: {
  image?: string;
  name: string;
  role: string;
  bio?: string;
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="hp-card overflow-hidden flex flex-col">
      {image ? (
        <img
          src={image}
          alt={name}
          className="w-full aspect-square object-cover object-top"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div
          className="w-full aspect-4/3 bg-[var(--hp-peach)] flex flex-col items-center justify-center relative"
          aria-hidden="true"
        >
          <span className="font-secondary font-bold text-4xl text-[var(--hp-ink)] tracking-tight">
            {initials}
          </span>
          <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--hp-accent-text)] mt-2 font-semibold">
            Levithon Labs
          </span>
        </div>
      )}
      <div className="p-5 flex-1">
        <h4 className="text-lg font-bold text-[var(--hp-ink)] mb-1">{name}</h4>
        <p className="text-[var(--hp-accent-text)] text-xs font-semibold uppercase tracking-wide mb-2.5">
          {role}
        </p>
        {bio && (
          <p className="text-[var(--hp-body)] text-sm leading-relaxed">{bio}</p>
        )}
      </div>
    </div>
  );
}
