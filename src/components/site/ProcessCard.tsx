export default function ProcessCard({
  logo,
  title,
  content,
}: {
  logo: string;
  title: string;
  content: string;
}) {
  return (
    <div className="p-8 xl:px-10 xl:py-11 rounded-2xl border border-border flex flex-col items-center text-center">
      <img
        src={logo}
        alt={`${title} icon`}
        width={48}
        height={48}
        loading="lazy"
        decoding="async"
        className="mb-6"
      />
      <h3 className="text-h5-sm font-bold font-secondary">{title}</h3>
      <div className="w-px h-11 my-4 bg-text-dark/30" />
      <p>{content}</p>
    </div>
  );
}
