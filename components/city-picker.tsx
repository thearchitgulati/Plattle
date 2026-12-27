"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { CENTRES, CITY_COOKIE } from "@/lib/cities";

const remember = (city: string) => {
  document.cookie = `${CITY_COOKIE}=${encodeURIComponent(city)}; path=/; max-age=31536000; samesite=lax`;
};

// Rough distance in kilometres, good enough to tell which city someone is in.
const km = ([a, b]: [number, number], [c, d]: [number, number]) =>
  111 * Math.hypot(a - c, (b - d) * Math.cos((a * Math.PI) / 180));

// Changing the city, from anywhere on the site. The whole home page follows it.
function useCity() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return {
    pending,
    pick(city: string) {
      remember(city || "all");
      startTransition(() => {
        router.push("/");
        router.refresh();
      });
    },
  };
}

export function CityPicker({ cities, city }: { cities: string[]; city: string }) {
  const { pick, pending } = useCity();
  const asked = useSearchParams().get("city");
  const [note, setNote] = useState("");
  const value = asked && cities.includes(asked) ? asked : city;
  // The pointer would cover the page once it scrolls, so it only shows at the top.
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    const check = () => setAtTop(window.scrollY < 40);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  // Only runs when asked for. The position never leaves the browser.
  function locate() {
    setNote("Finding you…");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const here: [number, number] = [coords.latitude, coords.longitude];
        const near = cities.filter((c) => CENTRES[c]).map((c) => [c, km(here, CENTRES[c])] as const).sort((a, b) => a[1] - b[1])[0];
        if (near && near[1] < 80) {
          setNote("");
          pick(near[0]);
        } else setNote("We’re not in your city yet.");
      },
      () => setNote("Location is off. Pick a city instead."),
      { timeout: 10000 },
    );
  }

  return (
    <span className="relative">
      <span aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-tomato">
        <svg width="14" height="16" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 15s6-4.6 6-9A6 6 0 0 0 1 6c0 4.4 6 9 6 9Z" /><circle cx="7" cy="6" r="2" /></svg>
      </span>
      <select
        aria-label="City"
        aria-busy={pending}
        value={value}
        onChange={(e) => (e.target.value === "locate" ? locate() : (setNote(""), pick(e.target.value)))}
        className="h-10 cursor-pointer appearance-none rounded-full border border-rule bg-paper pl-9 pr-8 text-sm font-bold"
      >
        <option value="">All cities</option>
        {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        <option value="locate">Use my location</option>
      </select>
      <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">⌄</span>
      {!value && !note && atTop && (
        <span aria-hidden className="nudge pointer-events-none absolute right-6 top-10 flex items-end gap-1 whitespace-nowrap text-tomato">
          <span className="font-display text-base font-black italic">Choose your city</span>
          <svg width="30" height="34" viewBox="0 0 30 34" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="mb-2">
            <path d="M2 31C16 31 24 22 23 5M15 11l8-8 6 9" />
          </svg>
        </span>
      )}
      {note && <span role="status" className="absolute right-0 top-12 w-52 rounded-xl border border-rule bg-paper p-2 text-xs shadow-lg">{note}</span>}
    </span>
  );
}
