"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import type { Review } from "@/lib/types";
import { useRestaurant } from "@/lib/use-restaurant";

function ReviewBody({ review }: { review: Review }) {
  return (
    <>
      <p className="text-sm text-muted">
        <span className="font-medium text-ink">{review.rating} ★</span> ·{" "}
        {new Date(review.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
      </p>
      <p className="mt-1 break-words">{review.comment}</p>
    </>
  );
}

export default function RestaurantScreen() {
  const { id } = useParams<{ id: string }>();
  const { data, error } = useRestaurant(id);

  if (error) return <p>{error}</p>;
  if (!data) return <p className="text-muted">Loading…</p>;

  return (
    <>
      <h1 className="text-2xl font-semibold">{data.name}</h1>
      <p className="text-sm text-muted">{data.cuisine} · {data.area}</p>

      {data.latestReview ? (
        <>
          <p className="mt-10 flex items-baseline gap-3">
            {/* Printed exactly as the backend sent it. toFixed only keeps "4.0" from showing as "4". */}
            <span className="text-7xl font-semibold tracking-tight">{data.averageRating?.toFixed(1)}</span>
            <span className="text-sm text-muted">
              stars · {data.totalReviews} {data.totalReviews === 1 ? "review" : "reviews"}
            </span>
          </p>

          <section className="mt-10 rounded-md border-l-2 border-accent bg-white px-5 py-4">
            <h2 className="mb-2 text-xs font-medium uppercase tracking-wide text-accent">Latest review</h2>
            <ReviewBody review={data.latestReview} />
          </section>

          <ul className="mt-6 divide-y divide-line">
            {data.reviews.map((review) => (
              <li key={review.id} className="py-4">
                <ReviewBody review={review} />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-10">No reviews yet. Be the first to say how it was.</p>
      )}

      <Link href={`/review/${id}`} className="mt-8 inline-block text-accent underline underline-offset-4">
        Write a review
      </Link>
    </>
  );
}
