import type { MenuItem, RestaurantCard } from "@/lib/types";
import { dishPhoto } from "./dish-photo";
import { FoodWall, type Dish } from "./food-wall";

// The clock in India, so the greeting matches the visitor's day.
function moment() {
  const ist = new Date(Date.now() + 5.5 * 3600_000);
  const hour = ist.getUTCHours();
  return `${ist.toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" })} ${hour < 4 ? "night" : hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening"}`;
}

export function Hero({ city, places, menu }: { city: string | null; places: RestaurantCard[]; menu: MenuItem[] }) {
  const local = menu.filter((m) => !city || m.city === city);
  const reviews = places.reduce((sum, r) => sum + r.totalReviews, 0);
  // One tile per picture, so the same photo never appears twice side by side.
  const seen = new Set<string | null>();
  const dishes: Dish[] = local.flatMap((m) => {
    const photo = dishPhoto(m.dish, m.photoUrl);
    if (seen.has(photo)) return [];
    seen.add(photo);
    return [{ id: m.placeId, dish: m.dish, photo }];
  });

  return (
    // Without a city the header shows a pointer, so leave it room.
    <section className={`grid items-center gap-10 pb-6 lg:grid-cols-[1.1fr_1fr] lg:pb-12 ${city ? "pt-6 lg:pt-10" : "pt-16"}`}>
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-tomato">
          <span aria-hidden className="size-2.5 rounded-full bg-current" />{moment()}{city ? ` in ${city}` : ""}
        </p>
        <h1 className="mt-4 max-w-2xl font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-7xl">
          Know what to order, <span className="underline-gold text-tomato">before you sit down.</span>
        </h1>
        <p className="mt-5 max-w-md text-lg text-muted">Dishes picked by people who ate them. No adverts, no sign-up to look.</p>
        <dl className="mt-8 grid max-w-lg grid-cols-3 gap-3 border-t border-rule pt-5">
          {[[places.length, "places"], [reviews, "honest reviews"], [local.length, "dishes recommended"]].map(([n, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="text-xs text-muted sm:text-sm">{label}</dt>
              <dd className="font-display text-3xl font-black">{n}</dd>
            </div>
          ))}
        </dl>
      </div>
      {dishes.length > 0 && <FoodWall dishes={dishes} />}
    </section>
  );
}
