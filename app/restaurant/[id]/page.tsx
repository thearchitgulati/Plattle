import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/photo";
import { SampleTag, Stamp, VERDICTS } from "@/components/rating";
import { ShareButton } from "@/components/share-button";
import { QuerySelect } from "@/components/query-select";
import { getRestaurant } from "@/lib/queries";
import { SORTS, type Sort } from "@/lib/types";

export const dynamic = "force-dynamic";

const when = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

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
      <div className="flex justify-between">
        <Link href="/" className="back">← All places</Link>
        <ShareButton title={r.name} />
      </div>

      {posted > 0 && <p role="status" className="mt-4 bg-marker p-3 font-bold">Thanks! Your review is live.</p>}

      {/* The bill: the verdict first, then what to order, then how the score adds up. */}
      <figure className="mt-4">
        <Photo src={r.photoUrl} className="h-52 w-full sm:h-64" />
        {r.photoCredit && (
          <figcaption className="mt-1 text-right text-[0.65rem] text-muted">
            Dish photo for illustration: <a href={r.photoPage ?? undefined} target="_blank" rel="noreferrer" className="underline">{r.photoCredit}</a>, cropped
          </figcaption>
        )}
      </figure>

      <section className="ticket mt-3">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold">{r.name}</h1>
          <p className="label mt-2">{r.cuisine} / {r.area}, {r.city} {r.isSample && <SampleTag />}</p>
        </div>
        <div className="perforation my-5" />

        <div className="flex items-center gap-5">
          <Stamp value={r.averageRating} large />
          <div>
            <p className="font-display text-2xl font-bold leading-tight">
              {r.totalReviews === 0 ? "No verdict yet" : `${r.likedCount} of ${r.totalReviews} liked it`}
            </p>
            {r.earlyDays && r.totalReviews > 0 && <p className="mt-1 text-xs text-muted">Only a few reviews so far, so go easy on the score.</p>}
            {r.recentRating !== null && <p className="mt-1 text-xs font-bold">Last 30 days: {r.recentRating.toFixed(1)}</p>}
          </div>
        </div>

        {(r.dishes.length > 0 || r.praised.length > 0 || r.criticised.length > 0) && (
          <dl className="perforation mt-5 space-y-2 pt-4 text-sm">
            {[
              ["Must try", r.dishes.map((d) => `${d.dish} (${d.count})`)],
              ["People liked", r.praised.map((t) => `${t.tag} (${t.count})`)],
              ["Complaints", r.criticised.map((t) => `${t.tag} (${t.count})`)],
            ].map(([term, items]) => (items as string[]).length > 0 && (
              <div key={term as string} className="flex gap-3">
                <dt className="label w-28 shrink-0 pt-0.5">{term}</dt>
                <dd className="min-w-0 break-words font-bold">{(items as string[]).join(", ")}</dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="perforation mt-5 pt-3 text-xs">
          {r.breakdown.map((b) => (
            <li key={b.stars}>
              <Link href={href(sort, stars === b.stars ? null : b.stars)} scroll={false} aria-label={`Show ${b.stars} out of 5 reviews, ${b.count}`} className={`flex items-center gap-2 px-1 py-1.5 ${stars === b.stars ? "outline-2 outline-ink" : ""}`}>
                <span className="w-24 shrink-0">{VERDICTS[b.stars - 1]}</span>
                <span className="h-3 flex-1"><span className="block h-full bg-marker" style={{ width: `${b.percent}%` }} /></span>
                <span className="w-5 text-right">{b.count}</span>
              </Link>
            </li>
          ))}
        </ul>
        {r.totalReviews > 0 && <p className="mt-2 text-center text-xs text-muted">Tap a bar to see only those reviews.</p>}
      </section>

      <div id="reviews" className="mt-8 flex scroll-mt-4 flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-2xl font-bold italic">{stars ? `“${VERDICTS[stars - 1]}” only` : "What people said"}</h2>
        {r.totalReviews > 0 && (
          <div className="flex items-center gap-4">
            {stars && <Link href={href(sort, null)} scroll={false} className="text-xs underline">Show all</Link>}
            <QuerySelect
              label="Sort"
              value={sort}
              options={(Object.keys(SORTS) as Sort[]).map((key) => ({ value: key, label: SORTS[key], href: href(key, stars) }))}
            />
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
            <li key={review.id} className={`ticket ${mine ? "-rotate-1 shadow-[0_0_0_3px_var(--color-marker)]" : ""}`}>
              <div className="label flex justify-between gap-3">
                <span>{mine ? "Yours" : latest ? `Latest · ${VERDICTS[review.rating - 1]}` : VERDICTS[review.rating - 1]}</span>
                <span className="font-bold text-ink">{review.rating}/5</span>
              </div>
              <blockquote className="mt-3 whitespace-pre-line break-words font-display text-xl leading-snug">{review.comment}</blockquote>
              {(review.dish || review.tags.length > 0) && (
                <p className="mt-3 flex flex-wrap gap-2 text-xs">
                  {review.dish && <span className="break-all bg-marker px-2 py-1 font-bold">Had: {review.dish}</span>}
                  {review.tags.map((tag) => <span key={tag} className="border border-rule px-2 py-1">{tag}</span>)}
                </p>
              )}
              <p className="perforation mt-4 flex justify-between gap-3 pt-2 text-xs text-muted">
                <span className="min-w-0 break-words">{review.reviewerName} · {when.format(new Date(review.createdAt))}</span>
                <Link href={`/report/${review.id}`} className="underline">Report</Link>
              </p>
            </li>
          );
        })}
      </ul>

      <div className="sticky bottom-0 bg-table py-4">
        <Link href={`/review/${r.id}`} className="button">Write a review</Link>
      </div>
    </>
  );
}
