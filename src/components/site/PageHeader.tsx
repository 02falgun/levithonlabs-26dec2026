export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="section-ph pb-16 relative overflow-hidden">
      <div className="container relative">
        <div className="absolute top-0 left-0 w-full pointer-events-none">
          <div className="h-100 w-full overflow-hidden -translate-y-10">
            <canvas className="heroSporeCanvas w-full opacity-70" />
          </div>
        </div>
        <div className="lg:max-w-4xl mx-auto text-center relative z-10">
          <h1
            className="hasHighlight mb-6"
            dangerouslySetInnerHTML={{ __html: title }}
          />
          {subtitle && (
            <p className="text-lg text-text max-w-2xl mx-auto">{subtitle}</p>
          )}
        </div>
      </div>
      <div
        className="absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2 size-160 xl:size-300 -z-20 blur-2xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, var(--color-primary) 0%, color-mix(in srgb, var(--color-primary) 78%, transparent) 20%, transparent 70%)",
        }}
      />
    </section>
  );
}
