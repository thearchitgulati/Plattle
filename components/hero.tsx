import Link from "next/link";
import type { MenuItem, RestaurantCard } from "@/lib/types";
import { dishPhoto } from "./dish-photo";
import { Photo } from "./photo";
import { Search } from "./search";

// The clock in India, so "today" and the greeting match the visitor's day.
function now() {
  const ist = new Date(Date.now() + 5.5 * 3600_000);
  const hour = ist.getUTCHours();
  return {
    day: Math.floor(ist.getTime() / 86_400_000),
    moment: `${ist.toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" })} ${hour < 4 ? "night" : hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening"}`,
  };
}

export function Hero({ city, places, menu }: { city: string | null; places: RestaurantCard[]; menu: MenuItem[] }) {
  const local = menu.filter((m) => !city || m.city === city);
  const { day, moment } = now();
  // A different favourite every day, the same for everyone that day.
  const favourites = local.filter((m) => m.liked === m.total);
  const pool = (favourites.length ? favourites : local).slice(0, 7);
  const today = pool.length ? pool[day % pool.length] : null;
  const reviews = places.reduce((sum, r) => sum + r.totalReviews, 0);

  return (
    // Without a city the header shows a pointer, so leave it room.
    <section className={`relative grid items-center gap-10 pb-6 lg:grid-cols-[1.1fr_1fr] lg:pb-12 ${city ? "pt-6 lg:pt-12" : "pt-16"}`}>
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-tomato">
          <span aria-hidden className="size-2.5 rounded-full bg-tomato ring-4 ring-tomato/20" />{moment}{city ? ` in ${city}` : ""}
        </p>
        <h1 className="mt-4 font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-7xl">
          Know what to order, <span className="underline-gold text-tomato">before you sit down.</span>
        </h1>
        <p className="mt-5 max-w-md text-lg text-muted">Dishes picked by people who ate them. No adverts, no sign-up to look.</p>
        <div className="mt-6 max-w-lg">
          <Search key={city ?? "all"} dishes={local} places={places.map(({ id, name, area, city }) => ({ id, name, area, city }))} city={city} />
        </div>
        <dl className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-rule pt-5">
          {[[places.length, "places"], [reviews, "honest reviews"], [local.length, "dishes recommended"]].map(([n, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="font-display text-3xl font-black">{n}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Dish of the day: one answer for someone who does not want to choose. */}
      {today && (
        <div className="relative mx-auto w-full max-w-sm pb-24 pt-8">
          <div aria-hidden className="plate absolute -inset-x-6 bottom-10 top-0 rounded-full" />
          <Link href={`/restaurant/${today.placeId}`} className="answer relative block overflow-hidden rounded-[2rem] bg-white text-[#1d2a6d] shadow-2xl">
            <Photo src={dishPhoto(today.dish, today.photoUrl)} className="h-64 w-full" />
            <span className="block p-5">
              <span className="block text-xs font-extrabold uppercase tracking-[0.2em] text-[#c4321c]">Dish of the day</span>
              <span className="mt-1 block font-display text-4xl font-black leading-none tracking-tight">{today.dish}</span>
              <span className="mt-2 block font-bold">{today.place}</span>
              <span className="block text-sm opacity-70">{today.area}, {today.city}</span>
              <span className="mt-3 block text-sm font-semibold"><span aria-hidden className="text-[#f0a500]">★ </span>{today.liked} of {today.total} liked it</span>
            </span>
          </Link>
          <figure className="float absolute bottom-0 left-0 max-w-[17rem] rounded-2xl border border-rule bg-paper p-4 shadow-xl sm:-left-12">
            <blockquote className="line-clamp-2 text-sm font-semibold">“{today.comment}”</blockquote>
            <figcaption className="mt-2 flex items-center gap-2 text-xs text-muted">
              <span aria-hidden className="flex size-7 items-center justify-center rounded-full bg-tomato font-bold text-paper">{today.reviewer[0]}</span>
              {today.reviewer}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
