import Link from "next/link";
import { notFound } from "next/navigation";
import { RatingBadge, SampleTag, Stars } from "@/components/rating";
import { getRestaurant } from "@/lib/queries";
import { SORTS, type Sort } from "@/lib/types";

export const dynamic = "force-dynamic";

const when = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

export default async function RestaurantScreen({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ sort?: string }>;
}) {
  const asked = (await searchParams).sort;
  const sort: Sort = asked === "highest" || asked === "lowest" ? asked : "newest";
  const r = await getRestaurant(Number((await params).id), sort);
  if (!r) notFound();

  return (
    <>
      <Link href="/" className="text-sm text-brand underline underline-offset-4">‹ All places</Link>

      <div className="mt-4 grid gap-6 md:grid-cols-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/art/${r.art}.svg`} alt="" width={320} height={180} className="aspect-video w-full rounded-2xl md:order-2" />
        <div>
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-3xl font-bold tracking-tight">{r.name}</h1>
            <RatingBadge value={r.averageRating} />
          </div>
          <p className="mt-1 text-muted">{r.cuisine} · {r.area} {r.isSample && <SampleTag />}</p>

          <div className="mt-5 rounded-xl bg-brand-soft p-4">
            <p className="font-semibold">Eaten here? Tap to rate it</p>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <Link key={n} href={`/review/${r.id}?rating=${n}`} aria-label={`Rate ${n} out of 5`} className="rounded-lg border border-brand/30 bg-white py-2 text-center font-semibold hover:border-brand">
                  <span className="text-brand">★</span> {n}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-10 md:grid-cols-[260px_1fr]">
        <section>
          <h2 className="text-lg font-bold">Ratings</h2>
          {r.averageRating === null ? (
            <p className="mt-2 text-muted">No ratings yet.</p>
          ) : (
            <>
              <p className="mt-2 flex items-center gap-3">
                <span className="text-6xl font-bold tracking-tight">{r.averageRating.toFixed(1)}</span>
                <span>
                  <Stars percent={r.starPercent} />
                  <span className="block text-sm text-muted">{r.totalReviews} {r.totalReviews === 1 ? "review" : "reviews"}</span>
                </span>
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {r.breakdown.map((b) => (
                  <li key={b.stars} className="flex items-center gap-2">
                    <span className="w-7">{b.stars} ★</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-line">
                      <span className={`block h-full ${b.stars >= 4 ? "bg-good" : b.stars === 3 ? "bg-mid" : "bg-bad"}`} style={{ width: `${b.percent}%` }} />
                    </span>
                    <span className="w-6 text-right text-muted">{b.count}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section id="reviews">
          <h2 className="text-lg font-bold">Reviews</h2>
          {r.sorted.length === 0 ? (
            <p className="mt-2">No reviews yet. <Link href={`/review/${r.id}`} className="text-brand underline">Be the first</Link>.</p>
          ) : (
            <>
              <nav aria-label="Sort reviews" className="mt-3 flex gap-1 rounded-xl border border-line bg-white p-1 text-sm font-semibold">
                {(Object.keys(SORTS) as Sort[]).map((key) => (
                  <Link key={key} href={`/restaurant/${r.id}?sort=${key}`} scroll={false} aria-current={key === sort ? "true" : undefined} className={`flex-1 rounded-lg py-2 text-center ${key === sort ? "bg-brand text-white" : "text-muted"}`}>
                    {SORTS[key]}
                  </Link>
                ))}
              </nav>
              <ul className="mt-4 space-y-3">
                {r.sorted.map((review) => {
                  const latest = review.id === r.latestReview?.id;
                  return (
                    <li key={review.id} className={`rounded-xl border bg-white p-4 ${latest ? "border-brand" : "border-line"}`}>
                      {latest && <p className="mb-2 text-xs font-bold uppercase tracking-wide text-brand">Latest review</p>}
                      <div className="flex items-center gap-3">
                        <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-soft font-bold text-brand">
                          {[...review.reviewerName][0]?.toUpperCase()}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold">{review.reviewerName}</p>
                          <p className="text-xs text-muted">
                            {when.format(new Date(review.createdAt))} · <Link href={`/report/${review.id}`} className="underline">Report</Link>
                          </p>
                        </div>
                        <RatingBadge value={review.rating} />
                      </div>
                      <p className="mt-3 whitespace-pre-line break-words">{review.comment}</p>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </section>
      </div>
    </>
  );
}
