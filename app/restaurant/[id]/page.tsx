import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/photo";
import { Stamp, Stars, VERDICTS } from "@/components/rating";
import { Chevron } from "@/components/chevron";
import { MyReviewExtras } from "@/components/my-review-extras";
import { ShareButton } from "@/components/share-button";
import { tint } from "@/components/tints";
import { QuerySelect } from "@/components/query-select";
import { getRestaurant } from "@/lib/queries";
import { SORTS, type Sort } from "@/lib/types";

export const dynamic = "force-dynamic";

const when = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" });

export default async function RestaurantScreen({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ sort?: string; stars?: string; posted?: string }>;
}) {
  const query = await searchParams;
  const sort: Sort = query.sort === "highest" || query.sort === "lowest" ? query.sort : "newest";
  const stars = [1, 2, 3, 4, 5].includes(Number(query.stars)) ? Number(query.stars) : null;
  const r = await getRestaurant(Number((await params).id), sort, stars);
  if (!r) notFound();

  const href = (nextSort: Sort, nextStars: number | null) =>
    `/restaurant/${r.id}?sort=${nextSort}${nextStars ? `&stars=${nextStars}` : ""}#reviews`;
  const posted = Number(query.posted);

  return (
    <>
      <div className="mb-3 flex justify-between gap-3">
        <Link href="/" className="navlink"><Chevron />All places</Link>
        <ShareButton title={r.name} />
      </div>

      {posted > 0 && (
        <p role="status" className="mb-3 rounded-2xl bg-marker p-3 font-bold">
          Thanks! Your review is live. <a href={`#review-${posted}`} className="pill bg-paper">See your review ↓</a>
        </p>
      )}

      <div className="lg:grid lg:grid-cols-[380px_1fr] lg:items-start lg:gap-8">
        {/* The bill: the verdict first, then what to order, then how the score adds up. */}
        <div className="min-w-0">
          <Photo src={r.photoUrl} className="h-44 w-full" />

          <div className="lift">
            <section className={`ticket ${tint(r.id)}`}>
              <h1 className="break-words font-display text-3xl font-bold">{r.name}</h1>
              <p className="mt-1 text-sm">{r.area}, {r.city} · {r.cuisine}</p>

              <div className="perforation mt-4 flex items-center gap-4 pt-4">
                <Stamp value={r.averageRating} large />
                <div>
                  <p className="font-display text-2xl font-bold leading-tight">
                    {r.totalReviews === 0 ? "No verdict yet" : `${r.likedCount} of ${r.totalReviews} liked it`}
                  </p>
                  {r.earlyDays && r.totalReviews > 0 && <p className="mt-1 text-sm">Only a few reviews so far.</p>}
                  {r.recentRating !== null && <p className="mt-1 text-sm font-bold">Last 30 days: {r.recentRating.toFixed(1)}</p>}
                </div>
              </div>

              {/* Next to the verdict. Phones use the bar at the foot of the screen instead. */}
              <Link href={`/review/${r.id}`} className="button mt-4 hidden sm:block">Write a review</Link>

              {(r.dishes.length > 0 || r.praised.length > 0 || r.criticised.length > 0) && (
                <dl className="perforation mt-4 space-y-3 pt-4">
                  {[
                    ["Must try", r.dishes.map((d) => `${d.dish} (${d.count})`)],
                    ["People liked", r.praised.map((t) => `${t.tag} (${t.count})`)],
                    ["Complaints", r.criticised.map((t) => `${t.tag} (${t.count})`)],
                  ].map(([term, items]) => (items as string[]).length > 0 && (
                    <div key={term as string}>
                      <dt className="label">{term}</dt>
                      <dd className="break-words font-semibold">{(items as string[]).join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {r.totalReviews > 0 && (
                <>
                  <p className="perforation mt-4 pt-3 text-sm">Tap a row to see only those reviews.</p>
                  <ul className="-mx-2 mt-1 space-y-0.5">
                    {r.breakdown.map((b) => {
                      const on = stars === b.stars;
                      const cells = (
                        <>
                          <span className="flex w-24 shrink-0 flex-col gap-0.5 py-1 leading-tight">
                            {VERDICTS[b.stars - 1]}
                            <Stars value={b.stars} size={13} />
                          </span>
                          <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-ink/12">
                            <span className="block h-full rounded-full bg-ink" style={{ width: `${b.percent}%` }} />
                          </span>
                          <span className="w-5 text-right font-ticket">{b.count}</span>
                          <span aria-hidden className={`chev w-2 ${b.count || on ? "" : "invisible"}`}>›</span>
                        </>
                      );
                      return (
                        <li key={b.stars}>
                          {/* A row with no reviews has nothing to show, so it isn't a control. */}
                          {b.count || on ? (
                            <Link href={href(sort, on ? null : b.stars)} scroll={false} aria-current={on || undefined} aria-label={`Show ${b.stars} out of 5 reviews, ${b.count}`} className="row flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm">
                              {cells}
                            </Link>
                          ) : (
                            <div className="flex min-h-11 items-center gap-2 px-3 text-sm opacity-50">{cells}</div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </section>
          </div>
        </div>

        <div className="min-w-0">
          <div id="reviews" className="mt-8 flex scroll-mt-4 flex-wrap items-end justify-between gap-2 lg:mt-0">
            <h2 className="font-display text-2xl font-bold tracking-tight">{stars ? `“${VERDICTS[stars - 1]}” only` : "What people said"}</h2>
            {r.totalReviews > 0 && (
              <div className="flex items-end gap-3">
                {stars && <Link href={href(sort, null)} scroll={false} className="back">Show all</Link>}
                <div className="w-40">
                  <QuerySelect
                    label="Sort"
                    value={sort}
                    options={(Object.keys(SORTS) as Sort[]).map((key) => ({ value: key, label: SORTS[key], href: href(key, stars) }))}
                  />
                </div>
              </div>
            )}
          </div>

          {r.listed.length === 0 && (
            <p className="ticket mt-4">{r.totalReviews === 0 ? "No reviews yet. Eaten here? Tell the next person what to order." : "No reviews with that rating yet."}</p>
          )}

          <ul className="mt-4 space-y-4">
            {r.listed.map((review) => {
              const mine = review.id === posted;
              const latest = review.id === r.latestReview?.id;
              return (
                <li key={review.id} id={`review-${review.id}`} className="lift rise relative scroll-mt-4">
                  <article className={`ticket ${mine ? "!bg-fresh" : ""}`}>
                    <div className="label flex items-center justify-between gap-3">
                      <span>{mine ? "Yours" : latest ? `Latest · ${VERDICTS[review.rating - 1]}` : VERDICTS[review.rating - 1]}</span>
                      <Stars value={review.rating} />
                    </div>
                    <blockquote className="mt-2 whitespace-pre-line break-words font-display text-lg leading-relaxed">{review.comment}</blockquote>
                    {(review.dish || review.tags.length > 0) && (
                      <p className="mt-3 flex flex-wrap gap-2 text-sm">
                        {review.dish && <span className="break-all bg-marker px-2 py-0.5 font-bold">Had: {review.dish}</span>}
                        {review.tags.map((tag) => <span key={tag} className="rounded-full border border-ink/20 px-2.5 py-0.5">{tag}</span>)}
                      </p>
                    )}
                    <p className="perforation mt-3 flex justify-between gap-3 pt-2 text-sm text-muted">
                      <span className="min-w-0 break-words">{review.reviewerName} · {when.format(new Date(review.createdAt))}{review.edited && " · edited"}</span>
                      <Link href={`/report/${review.id}`} className="pill -my-1 py-1">Report</Link>
                    </p>
                  </article>
                  <MyReviewExtras reviewId={review.id} />
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="sticky bottom-0 z-30 -mx-4 border-t border-rule bg-table/85 px-4 backdrop-blur-xl pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] sm:hidden">
        <Link href={`/review/${r.id}`} className="button">Write a review</Link>
      </div>
    </>
  );
}
