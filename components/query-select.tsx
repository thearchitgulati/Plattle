"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

// A dropdown that moves to another view of the page. The server builds the links.
export function QuerySelect({ label, value, options, hint }: {
  label: string; // read by screen readers; the icon says it for everyone else
  value: string;
  options: { value: string; label: string; href: string }[];
  hint?: string; // pointed out from the left until something other than the "" option is chosen
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <label className="relative block min-w-0">
      <span className="sr-only">{label}</span>
      <span aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-tomato">
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 1h14M1 6h9M1 11h4" /></svg>
      </span>
      <select
        value={value}
        aria-busy={pending}
        onChange={(e) => {
          const next = options.find((o) => o.value === e.target.value);
          if (next) startTransition(() => router.push(next.href, { scroll: false }));
        }}
        className="h-11 w-full cursor-pointer appearance-none rounded-none border border-rule bg-paper pl-11 pr-8 text-sm font-bold"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m1 1.5 5 5 5-5" /></svg>
      </span>
      {hint && !value && (
        // Level with the menu, in the empty space to its left, so it takes no room of its own.
        // Phones only have room for the arrow, and the narrowest not even that.
        <span aria-hidden className="nudge-side pointer-events-none absolute right-full top-0 mr-2 flex h-full items-center gap-1.5 whitespace-nowrap text-tomato max-[374px]:hidden">
          <span className="hidden font-display text-base font-black italic sm:inline">{hint}</span>
          <svg width="34" height="20" viewBox="0 0 36 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 5C9 16 23 17 34 9M25 9.2 34 9l-2.900 8.500" />
          </svg>
        </span>
      )}
    </label>
  );
}
