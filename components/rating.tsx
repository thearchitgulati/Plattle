// Display only: every number here arrives already worked out.
export function Stamp({ value, large = false }: { value: number | null; large?: boolean }) {
  return (
    <span className={`stamp shrink-0 ${large ? "size-20 text-3xl" : "size-16 text-xl"}`}>
      {value === null ? "new" : value.toFixed(1)}
      {value !== null && <span className="mt-1 font-ticket text-[0.6rem] uppercase tracking-widest">of 5</span>}
    </span>
  );
}

export const VERDICTS = ["Never again", "Not great", "It was okay", "Liked it", "Loved it"];

export function SampleTag() {
  return <span className="whitespace-nowrap border border-dashed border-muted px-1.5 text-[0.8rem] font-semibold text-muted">Sample</span>;
}
