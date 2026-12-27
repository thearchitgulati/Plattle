"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { MenuItem } from "@/lib/types";

type Place = { id: number; name: string; area: string; city: string };
type Hit = { key: string; href: string; title: string; note: string };

// One box for both questions: "what's good to eat" and "what do I order here".
// Both lists arrive already narrowed to the selected city.
export function Search({ dishes, places, city }: { dishes: MenuItem[]; places: Place[]; city: string | null }) {
  const router = useRouter();
  const [typed, setTyped] = useState("");
  const wanted = typed.trim().toLowerCase();
  const hits: Hit[] = wanted
    ? [
        ...places.filter((p) => `${p.name} ${p.area}`.toLowerCase().includes(wanted)).slice(0, 4)
          .map((p) => ({ key: `p${p.id}`, href: `/restaurant/${p.id}`, title: p.name, note: `What to order · ${p.area}, ${p.city}` })),
        ...dishes.filter((d) => d.dish.toLowerCase().includes(wanted)).slice(0, 5)
          .map((d) => ({ key: `d${d.placeId}${d.dish}`, href: `/restaurant/${d.placeId}`, title: d.dish, note: `at ${d.place}, ${d.city} · ${d.liked} of ${d.total} liked it` })),
      ]
    : [];

  return (
    <form
      role="search"
      className="relative"
      onSubmit={(e) => {
        e.preventDefault();
        if (hits[0]) router.push(hits[0].href);
      }}
      onKeyDown={(e) => e.key === "Escape" && setTyped("")}
    >
      <input
        type="search"
        value={typed}
        onChange={(e) => setTyped(e.target.value)}
        aria-label="Search a dish or a restaurant"
        placeholder="Search a dish or a restaurant"
        className="h-14 w-full rounded-full border border-field bg-paper pl-12 pr-5 text-base shadow-lg"
      />
      <svg aria-hidden className="pointer-events-none absolute left-5 top-[1.15rem] text-muted" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="8" cy="8" r="6" /><path d="m12.5 12.5 4 4" /></svg>
      {wanted && (
        <div className="absolute inset-x-0 top-16 z-30 max-h-80 overflow-y-auto rounded-3xl border border-rule bg-paper p-2 shadow-2xl">
          {hits.map((h) => (
            <Link key={h.key} href={h.href} className="row block rounded-2xl px-4 py-2">
              <span className="block font-display text-lg font-black">{h.title}</span>
              <span className="block text-sm text-muted">{h.note}</span>
            </Link>
          ))}
          <p role="status" className={hits.length ? "sr-only" : "px-4 py-3 text-sm text-muted"}>
            {hits.length ? `${hits.length} results` : `Nothing for that ${city ? `in ${city} ` : ""}yet.`}
          </p>
        </div>
      )}
    </form>
  );
}
