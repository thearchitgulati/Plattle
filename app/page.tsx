import Link from "next/link";
import { Photo } from "@/components/photo";
import { QuerySelect } from "@/components/query-select";
import { Stamp } from "@/components/rating";
import { tint } from "@/components/tints";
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
      {/* Full-width band: it reaches past the page column on both sides. */}
      <div className="-mt-3 mx-[calc(50%-50vw)] bg-tomato px-[calc(50vw-50%)] pb-7 pt-6 text-paper sm:py-12">
        <h1 className="max-w-2xl text-balance font-display text-[2.125rem] font-extrabold leading-tight tracking-tight sm:text-5xl">
          Know <span className="whitespace-nowrap rounded-lg bg-marker px-1.5 text-ink">what to order</span> before you go.
        </h1>
        <p className="mt-2 text-lg">Short, honest reviews from people who ate there.</p>
      </div>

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
            <li key={r.id} className={`min-w-0 ${top ? "sm:col-span-2" : ""}`}>
              <Link href={`/restaurant/${r.id}`} className="lift group flex h-full flex-col">
                <div className="relative">
                  <Photo src={r.photoUrl} className={`w-full rounded-t-[1.25rem] ${top ? "h-44 sm:h-56" : "h-44"}`} />
                  {top && <p className="absolute left-3 top-3 rounded-full bg-marker px-3 py-1 text-sm font-bold">★ Top pick</p>}
                  <span className="absolute -bottom-7 right-4 z-20 rounded-full bg-paper"><Stamp value={r.averageRating} /></span>
                </div>
                <div className={`ticket flex-1 !rounded-t-none ${tint(r.id)}`}>
                  <h2 className="break-words pr-16 font-display text-xl font-bold group-hover:underline">{r.name}</h2>
                  <p className="mt-0.5 pr-16 text-sm">{r.area}, {r.city} · {r.cuisine}</p>
                  {r.topDish && <p className="mt-2 break-words">Must try: <span className="rounded-md bg-paper px-1.5 font-bold">{r.topDish}</span></p>}
                  {r.latestComment ? (
                    <>
                      <p className="perforation mt-3 !border-ink/30 line-clamp-2 break-words pt-3">“{r.latestComment}”</p>
                      <p className="mt-2 text-sm">{r.likedCount} of {r.totalReviews} liked it{r.earlyDays && " · early days"}</p>
                    </>
                  ) : (
                    <p className="mt-3"><span className="inline-block rounded-full bg-paper px-4 py-2 text-sm font-semibold">Add the first review</span></p>
                  )}
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 text-center text-sm text-muted">
        Photo credits are on each place&rsquo;s page.
      </p>
    </>
  );
}
