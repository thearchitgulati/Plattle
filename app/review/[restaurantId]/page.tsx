"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useRestaurant } from "@/lib/use-restaurant";

export default function ReviewScreen() {
  const { restaurantId } = useParams<{ restaurantId: string }>();
  const { data, error: loadError } = useRestaurant(restaurantId);
  const router = useRouter();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"editing" | "sending" | "sent">("editing");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restaurantId: Number(restaurantId), rating, comment }),
      });
      const body = await res.json();
      if (res.ok) {
        setStatus("sent");
        router.push(`/restaurant/${restaurantId}`);
        return;
      }
      setError(body.error);
    } catch {
      setError("Could not send your review. Please try again.");
    }
    setStatus("editing");
  }

  if (loadError) return <p>{loadError}</p>;
  if (!data) return <p className="text-muted">Loading…</p>;

  const canSubmit = rating > 0 && comment.trim() !== "" && status === "editing";

  return (
    <form onSubmit={submit}>
      <p className="text-sm text-muted">Write a review</p>
      <h1 className="text-2xl font-semibold">{data.name}</h1>

      <fieldset className="mt-8">
        <legend className="text-sm text-muted">Your rating</legend>
        <div className="mt-1 flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <label key={star} className="cursor-pointer">
              <input
                type="radio"
                name="rating"
                value={star}
                checked={rating === star}
                onChange={() => setRating(star)}
                className="peer sr-only"
                aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
              />
              <span
                aria-hidden
                className={`block rounded px-1.5 text-4xl peer-focus-visible:outline-2 peer-focus-visible:outline-accent ${star <= rating ? "text-accent" : "text-line"}`}
              >
                ★
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-6 block">
        <span className="text-sm text-muted">Comment</span>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          className="mt-1 block w-full rounded-md border border-line bg-white p-3 focus:border-accent focus:outline-none"
        />
      </label>

      {error && <p role="alert" className="mt-3 text-sm text-accent">{error}</p>}

      <button
        type="submit"
        disabled={!canSubmit}
        className="mt-6 rounded-md bg-ink px-5 py-2.5 text-paper disabled:cursor-not-allowed disabled:opacity-40"
      >
        {status === "sent" ? "Thanks!" : status === "sending" ? "Sending…" : "Submit"}
      </button>
    </form>
  );
}
