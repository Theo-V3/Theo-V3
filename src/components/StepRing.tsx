export default function StepRing({
  current,
  goal,
  size = 140,
}: {
  current: number;
  goal: number;
  size?: number;
}) {
  const pct = Math.min(current / goal, 1);
  const r = (size - 16) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct);
  const cx = size / 2;

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={cx} cy={cx} r={r} fill="none" stroke="#E5E5EA" strokeWidth={8} />
      <circle
        cx={cx}
        cy={cx}
        r={r}
        fill="none"
        stroke="#007AFF"
        strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        className="transition-all duration-700"
      />
    </svg>
  );
}
