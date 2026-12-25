export default function ValueCard({
  logo,
  title,
  list,
}: {
  logo: string;
  title: string;
  list?: string[];
}) {
  return (
    <div className="p-8 rounded-2xl bg-white/5">
      <img
        src={logo}
        alt={`${title} icon`}
        width={48}
        height={48}
        loading="lazy"
        decoding="async"
        className="mb-6"
      />
      <h3 className="text-h5-sm font-bold">{title}</h3>
      <ul className="stars-list mt-5 text-text-dark">
        {list?.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
