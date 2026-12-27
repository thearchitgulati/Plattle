// Display only: every number here arrives already worked out.
export function Stamp({ value, large = false }: { value: number | null; large?: boolean }) {
  return (
    <span className={`stamp shrink-0 ${large ? "size-20 text-3xl" : "size-16 text-xl"}`}>
      {value === null ? "new" : value.toFixed(1)}
      {value !== null && <span className="mt-1 font-ticket text-[0.6rem] uppercase tracking-widest">of 5</span>}
    </span>
  );
}

export const STAR = "M10 1.3l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L10 14.7l-5.3 2.9 1.1-5.9L1.4 7.6l6-.8z";

export const VERDICTS = ["Never again", "Not great", "It was okay", "Liked it", "Loved it"];

// One review's score as five stars. Screen readers get the number.
export function Stars({ value, size = 17 }: { value: number; size?: number }) {
  return (
    <span role="img" aria-label={`${value} out of 5`} className="flex shrink-0 gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} aria-hidden width={size} height={size} viewBox="0 0 20 20" className={n <= value ? "fill-[#f0a500]" : "fill-ink/15"}>
          <path d={STAR} />
        </svg>
      ))}
    </span>
  );
}
