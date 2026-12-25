export default function GradientBlob() {
  return (
    <div
      className="size-160 xl:size-260 absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 blur-3xl -z-10 pointer-events-none"
      style={{
        background:
          "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 55%, transparent) 0%, color-mix(in srgb, var(--color-primary-light) 35%, transparent) 30%, transparent 70%)",
      }}
    />
  );
}
