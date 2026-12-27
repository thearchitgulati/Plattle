"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";

const WORDS = ["Bad", "Poor", "Okay", "Good", "Great"];
const field = "mt-1 block w-full rounded-lg border border-line bg-white p-3 focus:border-brand focus:outline-none";

export function ReviewForm({ restaurantId, initialRating }: { restaurantId: number; initialRating: number }) {
  const router = useRouter();
  const requestId = useRef<string | null>(null);
  const [rating, setRating] = useState(initialRating);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"editing" | "sending" | "sent">("editing");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setStatus("sending");
    requestId.current ??= crypto.randomUUID(); // kept for retries, so one form posts once
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restaurantId, rating, comment, name, requestId: requestId.current }),
      });
      const body = await res.json();
      if (res.ok) {
        setStatus("sent");
        router.push(`/restaurant/${restaurantId}`);
        router.refresh();
        return;
      }
      setError(body.error);
    } catch {
      setError("Could not send your review. Please try again.");
    }
    setStatus("editing");
  }

  return (
    <form onSubmit={submit} className="mt-6">
      <fieldset>
        <legend className="font-semibold">Your rating</legend>
        <div className="mt-2 grid grid-cols-5 gap-2">
          {WORDS.map((word, i) => (
            <label key={word} className="cursor-pointer">
              <input type="radio" name="rating" value={i + 1} checked={rating === i + 1} onChange={() => setRating(i + 1)} className="peer sr-only" />
              <span className="block rounded-lg border border-line bg-white py-2 text-center peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">
                <span className="block font-bold">{i + 1} ★</span>
                <span className="block text-xs">{word}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-5 block">
        <span className="font-semibold">Your review</span>
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={5} maxLength={1000} placeholder="How were the food, service and price?" className={field} />
      </label>

      <label className="mt-5 block">
        <span className="font-semibold">Your name</span> <span className="text-sm text-muted">(optional)</span>
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="nickname" className={field} />
        <span className="mt-1 block text-sm text-muted">Everyone can see this. Leave it empty to post as Guest.</span>
      </label>

      {error && <p role="alert" className="mt-3 font-semibold text-bad">{error}</p>}

      <button type="submit" disabled={rating === 0 || comment.trim() === "" || status !== "editing"} className="mt-6 w-full rounded-lg bg-brand py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">
        {status === "sent" ? "Thanks!" : status === "sending" ? "Posting…" : "Post review"}
      </button>
    </form>
  );
}
