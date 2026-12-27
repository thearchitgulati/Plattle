import Link from "next/link";
import { SampleTag, Stamp } from "@/components/rating";
import { listRestaurants } from "@/lib/queries";
import { ORDERS, type Order } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function Home({ searchParams }: { searchParams: Promise<{ by?: string }> }) {
  const by = (await searchParams).by;
  const order: Order = by === "busy" || by === "fresh" ? by : "best";
  const restaurants = await listRestaurants(order);

  return (
    <>
      <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
        Before you order, read <span className="bg-marker px-1 italic">the last table.</span>
      </h1>

      <nav aria-label="Order places by" className="mt-6 flex flex-wrap gap-2 text-xs">
        {(Object.keys(ORDERS) as Order[]).map((key) => (
          <Link key={key} href={`/?by=${key}`} scroll={false} aria-current={key === order ? "true" : undefined} className={`border-2 border-ink px-3 py-2 ${key === order ? "bg-ink text-paper" : ""}`}>
            {ORDERS[key]}
          </Link>
        ))}
      </nav>

      <ol className="ticket mt-4">
        {restaurants.map((r, i) => (
          <li key={r.id} className={i ? "perforation" : ""}>
            <Link href={`/restaurant/${r.id}`} className="group flex items-center gap-4 py-5">
              <div className="min-w-0 flex-1">
                {order === "best" && i === 0 && r.totalReviews > 0 && <p className="label mb-1 text-ink">★ Our best bet</p>}
                <h2 className="font-display text-2xl font-bold group-hover:underline">{r.name}</h2>
                <p className="label mt-1">{r.cuisine} / {r.area} {r.isSample && <SampleTag />}</p>
                {r.topDish && <p className="mt-3 text-sm">Order the <span className="bg-marker px-1 font-bold">{r.topDish}</span></p>}
                <p className="mt-2 line-clamp-2 break-words font-display italic">
                  {r.latestComment ? `“${r.latestComment}”` : "Nobody has written yet."}
                </p>
                <p className="mt-2 text-xs text-muted">
                  {r.totalReviews > 0 ? `${r.likedCount} of ${r.totalReviews} liked it` : "No reviews"}
                  {r.earlyDays && r.totalReviews > 0 && " · early days"}
                </p>
              </div>
              <Stamp value={r.averageRating} />
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
