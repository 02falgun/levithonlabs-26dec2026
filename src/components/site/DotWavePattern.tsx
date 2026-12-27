export default function DotWavePattern({
  className = "",
}: {
  className?: string;
  variant?: "orange" | "subtle" | "teal-orange";
}) {
  const dots: Array<{ cx: number; cy: number; r: number; fill: string; opacity: number }> = [];
  const cols = 16;
  const rows = 8;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const wave = Math.sin((col / cols) * Math.PI * 1.8 + row * 0.45);
      const yOffset = wave * 12;
      const isAccent = (col + row) % 6 === 0;
      dots.push({
        cx: 16 + col * 24,
        cy: 20 + row * 22 + yOffset,
        r: isAccent ? 3 : 2,
        fill: isAccent ? "#F12602" : "#919191",
        opacity: isAccent ? 0.55 : 0.2,
      });
    }
  }

  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.cx}
          cy={d.cy}
          r={d.r}
          fill={d.fill}
          fillOpacity={d.opacity}
        />
      ))}
    </svg>
  );
}
