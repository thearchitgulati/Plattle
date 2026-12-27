import Link from "next/link";
import { Hero } from "@/components/hero";
import { Photo } from "@/components/photo";
import { QuerySelect } from "@/components/query-select";
import { Stamp } from "@/components/rating";
import { tint } from "@/components/tints";
import { getHero, listCities, listRestaurants } from "@/lib/queries";
import { ORDERS, type Order } from "@/lib/types";

export const dynamic = "force-dynamic";

const link = (order: Order, city: string | null) =>
  `/?by=${order}${city ? `&city=${encodeURIComponent(city)}` : ""}`;

export default async function Home({ searchParams }: { searchParams: Promise<{ by?: string; city?: string }> }) {
  const query = await searchParams;
  const order: Order = query.by === "busy" || query.by === "fresh" ? query.by : "best";
  const cities = await listCities();
  const city = cities.find((c) => c === query.city) ?? null;
  const [restaurants, hero] = await Promise.all([listRestaurants(order, city), getHero(city)]);

  return (
    <>
      <Hero city={city} {...hero} />

      <ul className="ticket grid gap-4 sm:grid-cols-3">
        {[
          ["No sign-up", "A rating and one line is enough to post."],
          ["The score adds up", "Every place shows how its reviews split."],
          ["Readers keep it clean", "Three reports hide a review."],
        ].map(([title, text]) => (
          <li key={title}>
            <p className="font-display font-bold">{title}</p>
            <p className="text-sm text-muted">{text}</p>
          </li>
        ))}
      </ul>

      <h2 id="places" className="mt-10 scroll-mt-20 font-display text-2xl font-bold tracking-tight">All places</h2>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:max-w-md">
        <QuerySelect
          label="City"
          value={city ?? ""}
          options={[
            { value: "", label: "All cities", href: link(order, null) },
            ...cities.map((c) => ({ value: c, label: c, href: link(order, c) })),
          ]}
        />
        <QuerySelect
          label="Sort"
          value={order}
          options={(Object.keys(ORDERS) as Order[]).map((key) => ({ value: key, label: ORDERS[key], href: link(key, city) }))}
        />
      </div>
      <p role="status" className="mt-4 text-sm text-muted">
        {restaurants.length} {restaurants.length === 1 ? "place" : "places"}{city ? ` in ${city}` : ""}
      </p>

      <ol className="mt-2 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
      <p className="mt-6 text-center text-sm text-muted">
        Photos show dishes, not the actual restaurants.
      </p>
    </>
  );
}
