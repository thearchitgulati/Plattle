"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { celebrated, isFresh, myReview } from "@/lib/my-review";

// Added to your own review: the "posted" moment, and Edit until the page is refreshed.
export function MyReviewExtras({ reviewId }: { reviewId: number }) {
  // Both are empty on a fresh page load, so the server and browser agree.
  const [fresh] = useState(() => isFresh(reviewId));
  const mine = myReview();

  useEffect(() => {
    if (!fresh) return;
    celebrated();
    const card = document.getElementById(`review-${reviewId}`);
    card?.classList.add("just-posted");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // After the router's own jump to the top.
    const later = setTimeout(() => card?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" }), 100);
    return () => clearTimeout(later);
  }, [fresh, reviewId]);

  if (mine?.reviewId !== reviewId) return null;
  return (
    <>
      {fresh && <span aria-hidden className="posted-stamp">Posted!</span>}
      <p className="mt-2 flex items-center justify-between gap-3 text-sm">
        <span className="text-muted">You can edit this until you refresh the page.</span>
        <Link href={`/review/${mine.restaurantId}?edit=${reviewId}`} className="back shrink-0">Edit</Link>
      </p>
    </>
  );
}
