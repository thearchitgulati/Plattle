import Link from "next/link";
import { Hero } from "@/components/hero";
import { Photo } from "@/components/photo";
import { QuerySelect } from "@/components/query-select";
import { Stamp } from "@/components/rating";
import { tint } from "@/components/tints";
import { currentCity } from "@/lib/city";
import { getMenu, listCities, listRestaurants } from "@/lib/queries";
import { ORDERS, type Order } from "@/lib/types";

export const dynamic = "force-dynamic";

const link = (order: Order | null, city: string | null) => {
  const params = new URLSearchParams();
  if (order) params.set("by", order);
  if (city) params.set("city", city);
  return params.size ? `/?${params}` : "/";
};

export default async function Home({ searchParams }: { searchParams: Promise<{ by?: string; city?: string }> }) {
  const query = await searchParams;
  // No sort chosen shows as "All", listed best first.
  const picked: Order | null = query.by === "best" || query.by === "busy" || query.by === "fresh" ? query.by : null;
  const order: Order = picked ?? "best";
  const cities = await listCities();
  const { city } = await currentCity(cities, query.city);
  const [restaurants, menu] = await Promise.all([listRestaurants(order, city), getMenu()]);

  return (
    <>
      <Hero city={city} places={restaurants} menu={menu} />

      <div className="mt-10 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id="places" className="scroll-mt-4 font-display text-2xl font-bold tracking-tight">All places</h2>
          <p role="status" className="mt-1 text-sm text-muted">
            {restaurants.length} {restaurants.length === 1 ? "place" : "places"}{city ? ` in ${city}` : ""}
          </p>
        </div>
        <div className="w-44 shrink-0">
          <QuerySelect
            label="Sort"
            hideLabel
            value={picked ?? ""}
            hint="Sort your list"
            options={[
              { value: "", label: "All", href: link(null, query.city ?? null) },
              ...(Object.keys(ORDERS) as Order[]).map((key) => ({ value: key, label: ORDERS[key], href: link(key, query.city ?? null) })),
            ]}
          />
        </div>
      </div>

      {/* Until a sort is chosen, leave room for the hint bouncing below its menu. */}
      <ol className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ${picked ? "mt-5" : "mt-12"}`}>
        {restaurants.map((r, i) => {
          const top = order === "best" && i === 0 && r.totalReviews > 0;
          return (
            <li key={r.id} className={`rise min-w-0 ${top ? "sm:col-span-2" : ""}`}>
              <Link href={`/restaurant/${r.id}`} className="lift group flex h-full flex-col hover:drop-shadow-lg">
                <div className="relative">
                  <span className="zoom block overflow-hidden">
                    <Photo src={r.photoUrl} className={`w-full ${top ? "h-44 sm:h-56" : "h-44"}`} />
                  </span>
                  {top && <p className="absolute left-0 top-3 bg-marker px-3 py-1 text-sm font-bold">★ Top pick</p>}
                  <span className="absolute -bottom-7 right-4 z-20 rounded-full bg-paper"><Stamp value={r.averageRating} /></span>
                </div>
                <div className={`ticket flex-1 ${tint(r.id)}`}>
                  <h2 className="break-words pr-16 font-display text-xl font-bold">{r.name}</h2>
                  <p className="mt-0.5 pr-16 text-sm">{r.area}, {r.city} · {r.cuisine}</p>
                  {r.topDish && <p className="mt-2 break-words">Must try: <span className="bg-paper px-1 font-bold">{r.topDish}</span></p>}
                  {r.latestComment ? (
                    <>
                      <p className="perforation mt-3 !border-ink/30 line-clamp-2 break-words pt-3 font-display italic">“{r.latestComment}”</p>
                      <p className="mt-2 text-sm">{r.likedCount} of {r.totalReviews} liked it{r.earlyDays && " · early days"}</p>
                    </>
                  ) : (
                    <p className="perforation mt-3 pt-3"><span className="cta">Add the first review <span aria-hidden className="arrow inline-block">→</span></span></p>
                  )}
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
