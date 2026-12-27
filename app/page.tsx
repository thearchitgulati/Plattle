import Link from "next/link";
import { Photo } from "@/components/photo";
import { QuerySelect } from "@/components/query-select";
import { SampleTag, Stamp } from "@/components/rating";
import { listCities, listRestaurants } from "@/lib/queries";
import { ORDERS, type Order } from "@/lib/types";

export const dynamic = "force-dynamic";

const link = (order: Order, city: string | null) =>
  `/?by=${order}${city ? `&city=${encodeURIComponent(city)}` : ""}`;

export default async function Home({ searchParams }: { searchParams: Promise<{ by?: string; city?: string }> }) {
  const query = await searchParams;
  const order: Order = query.by === "busy" || query.by === "fresh" ? query.by : "best";
  const cities = await listCities();
  const city = cities.find((c) => c === query.city) ?? null;
  const restaurants = await listRestaurants(order, city);

  return (
    <>
      <div className="flex flex-wrap gap-x-5 gap-y-3">
        <QuerySelect
          label="City"
          value={city ?? ""}
          options={[
            { value: "", label: "All cities", href: link(order, null) },
            ...cities.map((c) => ({ value: c, label: c, href: link(order, c) })),
          ]}
        />
        <QuerySelect
          label="Show"
          value={order}
          options={(Object.keys(ORDERS) as Order[]).map((key) => ({ value: key, label: ORDERS[key], href: link(key, city) }))}
        />
      </div>

      <h1 className="mt-7 text-balance font-display text-4xl font-bold leading-tight sm:text-5xl">
        Know <span className="bg-marker px-1 italic">what to order</span> before you go.
      </h1>
      <p className="mt-3 font-display text-lg text-muted">
        Short, honest reviews from people who ate there{city ? ` in ${city}` : ""}.
      </p>

      <ol className="mt-6 grid gap-6 sm:grid-cols-2">
        {restaurants.map((r, i) => {
          const top = order === "best" && i === 0 && r.totalReviews > 0 && !r.isSample;
          return (
            <li key={r.id} className={top ? "sm:col-span-2" : ""}>
              <Link href={`/restaurant/${r.id}`} className="group flex h-full flex-col transition-transform hover:-rotate-1 motion-reduce:transform-none">
                <div className="relative">
                  <Photo src={r.photoUrl} className={`w-full ${top ? "h-56 sm:h-72" : "h-40"}`} />
                  {top && <p className="absolute left-0 top-4 bg-marker px-3 py-1 text-xs font-bold uppercase tracking-widest">★ Top pick</p>}
                  <span className="absolute -bottom-7 right-4 z-20 rounded-full bg-paper"><Stamp value={r.averageRating} /></span>
                </div>
                <div className="ticket flex-1">
                  <h2 className="pr-16 font-display text-2xl font-bold group-hover:underline">{r.name}</h2>
                  <p className="label mt-1">{r.cuisine} / {r.area}, {r.city} {r.isSample && <SampleTag />}</p>
                  {r.topDish && <p className="mt-3 text-sm">Must try: <span className="bg-marker px-1 font-bold">{r.topDish}</span></p>}
                  <p className="perforation mt-3 line-clamp-2 break-words pt-3 font-display italic">
                    {r.latestComment ? `“${r.latestComment}”` : "No reviews yet. Been here? Go first."}
                  </p>
                  {r.totalReviews > 0 && (
                    <p className="mt-2 text-xs text-muted">
                      {r.likedCount} of {r.totalReviews} liked it{r.earlyDays && " · only a few reviews so far"}
                    </p>
                  )}
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 text-center text-xs text-muted">
        “Sample” places are made up to show how the app works. Photos show dishes, not the restaurants; credits are on each place&rsquo;s page.
      </p>
    </>
  );
}
