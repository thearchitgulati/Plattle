import Link from "next/link";
import { RatingBadge, SampleTag } from "@/components/rating";
import { listRestaurants } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function Home() {
  const restaurants = await listRestaurants();

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Where should we eat?</h1>
      <p className="mt-2 text-muted">Ratings and reviews from people who ate there.</p>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {restaurants.map((r) => (
          <li key={r.id}>
            <Link href={`/restaurant/${r.id}`} className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:border-brand">
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/art/${r.art}.svg`} alt="" width={320} height={180} className="aspect-video w-full" />
                {r.isSample && <span className="absolute left-3 top-3"><SampleTag /></span>}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-lg font-bold">{r.name}</h2>
                  <RatingBadge value={r.averageRating} />
                </div>
                <p className="mt-1 text-sm text-muted">{r.cuisine}</p>
                <p className="text-sm text-muted">{r.area}</p>
                <div className="mt-auto pt-4">
                  <div className="border-t border-line pt-3">
                    <p className="line-clamp-2 break-words">{r.latestComment ? `“${r.latestComment}”` : "No reviews yet. Be the first."}</p>
                    <p className="mt-1 text-sm text-muted">
                      {r.latestComment && `${r.latestName} · `}{r.totalReviews} {r.totalReviews === 1 ? "review" : "reviews"}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
