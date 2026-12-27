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
    <div className="ll-card ll-card-hover overflow-hidden flex flex-col">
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
          className="w-full aspect-4/3 ll-monogram-panel flex flex-col items-center justify-center relative border-b border-[var(--ll-border)]"
          aria-hidden="true"
        >
          <div className="h-[3px] w-full bg-[var(--ll-orange)] absolute top-0 left-0" />
          <span className="font-secondary font-bold text-4xl ll-monogram-ink tracking-tight">
            {initials}
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] ll-monogram-sub mt-2 font-semibold">
            Levithon Labs
          </span>
        </div>
      )}
      <div className="p-5 flex-1">
        <h4 className="text-lg font-bold text-[var(--ll-ink)] mb-1">{name}</h4>
        <p className="text-[var(--ll-orange)] text-xs font-semibold uppercase tracking-wide mb-2.5">
          {role}
        </p>
        {bio && (
          <p className="text-[var(--ll-body)] text-sm leading-relaxed">{bio}</p>
        )}
      </div>
    </div>
  );
}
