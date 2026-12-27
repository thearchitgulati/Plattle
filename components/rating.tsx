// Display only: every number here arrives already worked out.
export function RatingBadge({ value }: { value: number | null }) {
  if (value === null) return <span className="rounded-md bg-line px-2 py-1 text-sm font-semibold">New</span>;
  const tone = value >= 3.5 ? "bg-good" : value >= 2.5 ? "bg-mid" : "bg-bad";
  return <span className={`${tone} shrink-0 rounded-md px-2 py-1 text-sm font-bold text-white`}>{value.toFixed(1)} ★</span>;
}

export function Stars({ percent }: { percent: number }) {
  return (
    <span aria-hidden className="relative inline-block whitespace-nowrap text-xl leading-none text-line">
      ★★★★★
      <span className="absolute inset-y-0 left-0 overflow-hidden text-gold" style={{ width: `${percent}%` }}>★★★★★</span>
    </span>
  );
}

export function SampleTag() {
  return <span className="rounded-md border border-line bg-white px-2 py-0.5 text-xs font-semibold text-muted">Sample</span>;
}
