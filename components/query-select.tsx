"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { NudgeArrow } from "./nudge-arrow";

// A dropdown that moves to another view of the page. The server builds the links.
export function QuerySelect({ label, hideLabel, value, options, hint }: {
  label: string;
  hideLabel?: boolean; // kept for screen readers only
  value: string;
  options: { value: string; label: string; href: string }[];
  hint?: string; // pointed out until something other than the "" option is chosen
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <label className="block min-w-0">
      <span className={hideLabel ? "sr-only" : "label"}>{label}</span>
      <span className={`relative block ${hideLabel ? "" : "mt-1"}`}>
        <select
          value={value}
          aria-busy={pending}
          onChange={(e) => {
            const next = options.find((o) => o.value === e.target.value);
            if (next) startTransition(() => router.push(next.href, { scroll: false }));
          }}
          className="h-11 w-full cursor-pointer appearance-none rounded-none border border-rule bg-paper pl-4 pr-9 font-semibold"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
          {/* The up and down chevrons Apple uses on menus. */}
          <svg width="10" height="14" viewBox="0 0 10 14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m1.5 5 3.500-3.500L8.500 5M1.500 9l3.500 3.500L8.500 9" /></svg>
        </span>
        {hint && !value && (
          <span aria-hidden className="nudge pointer-events-none absolute right-6 top-10 z-10 flex items-end gap-1 whitespace-nowrap text-tomato">
            <span className="font-display text-base font-black italic">{hint}</span>
            <NudgeArrow className="mb-2" />
          </span>
        )}
      </span>
    </label>
  );
}
