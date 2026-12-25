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
    <div className="text-center group">
      <div className="relative overflow-hidden rounded-3xl mb-6 bg-light border border-border">
        {image ? (
          <img
            src={image}
            alt={name}
            loading="lazy"
            decoding="async"
            className="w-full aspect-square object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full aspect-square flex flex-col items-center justify-center bg-linear-to-br from-primary/20 via-primary-light/15 to-body relative transition-transform duration-500 group-hover:scale-105"
            aria-hidden="true"
          >
            <span className="font-secondary font-bold text-5xl text-white/90 tracking-tight">
              {initials}
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-primary mt-3">
              Levithon Labs
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-primary-light/30 via-transparent to-transparent pointer-events-none" />
      </div>
      <h4 className="text-h5-sm font-bold text-white mb-1">{name}</h4>
      <p className="text-primary text-sm font-medium mb-2">{role}</p>
      {bio && <p className="text-text-dark text-sm leading-relaxed">{bio}</p>}
    </div>
  );
}
