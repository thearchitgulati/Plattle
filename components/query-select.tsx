"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

// A dropdown that moves to another view of the page. The server builds the links.
export function QuerySelect({ label, value, options }: {
  label: string;
  value: string;
  options: { value: string; label: string; href: string }[];
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <label className="block min-w-0">
      <span className="label">{label}</span>
      <span className="relative mt-1 block">
        <select
          value={value}
          aria-busy={pending}
          onChange={(e) => {
            const next = options.find((o) => o.value === e.target.value);
            if (next) startTransition(() => router.push(next.href, { scroll: false }));
          }}
          className="h-11 w-full cursor-pointer appearance-none border-[1.5px] border-ink bg-paper pl-3 pr-9 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">▾</span>
      </span>
    </label>
  );
}
