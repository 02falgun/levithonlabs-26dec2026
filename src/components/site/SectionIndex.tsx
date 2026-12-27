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
    <div
      className={`flex items-center justify-between gap-4 pb-6 mb-12 border-b text-sm uppercase tracking-[0.04em] ${
        dark
          ? "border-white/12 text-[#919191]"
          : "border-[var(--hp-border)] text-[var(--hp-eyebrow)]"
      }`}
    >
      <div className="flex items-center gap-3">
        <span>{label}</span>
        <span className="flex items-center gap-0.5 text-xs tracking-tighter" aria-hidden="true">
          <span className="text-[#F12602] font-bold">///</span>
          <span className={dark ? "text-white/25" : "text-black/20"}>///</span>
        </span>
      </div>
      <span className={`font-medium tabular-nums ${dark ? "text-[#E2E2E2]" : "text-[var(--hp-ink)]"}`}>
        ( + {index} )
      </span>
    </div>
  );
}
