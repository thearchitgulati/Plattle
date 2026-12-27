"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { COMMENT_MIN, TAGS } from "@/lib/types";
import { VERDICTS } from "./rating";

export function ReviewForm({ restaurantId, restaurantName }: { restaurantId: number; restaurantName: string }) {
  const router = useRouter();
  const requestId = useRef<string | null>(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [dish, setDish] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"editing" | "sending" | "sent">("editing");

  // Warn before a reload or closed tab throws away what was typed.
  const unsent = comment !== "" && status !== "sent";
  useEffect(() => {
    if (!unsent) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsent]);

  const short = COMMENT_MIN - comment.trim().length;
  const missing = rating === 0 ? "Choose how it was to continue." : short > 0 ? `Write ${short} more ${short === 1 ? "character" : "characters"}.` : null;

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setStatus("sending");
    requestId.current ??= crypto.randomUUID(); // kept for retries, so one form posts once
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restaurantId, rating, comment, name, dish, tags, requestId: requestId.current }),
      });
      const body = await res.json();
      if (res.ok) {
        setStatus("sent");
        router.push(`/restaurant/${restaurantId}?posted=${body.reviewId}`);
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
    <form onSubmit={submit} className="ticket mt-4">
      <p className="label">You’re reviewing</p>
      <h1 className="font-display text-3xl font-bold">{restaurantName}</h1>

      <fieldset className="perforation mt-5 pt-4">
        <legend className="sr-only">Your rating</legend>
        <p className="label mb-2">How was it?</p>
        {[5, 4, 3, 2, 1].map((n) => (
          <label key={n} className="flex cursor-pointer items-center gap-3 px-1 py-2.5 has-checked:bg-marker has-focus-visible:outline-2">
            <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} className="peer sr-only" />
            <span aria-hidden className="flex size-6 items-center justify-center border-2 border-ink font-bold">{rating === n ? "✓" : ""}</span>
            <span className="flex-1 font-display text-xl">{VERDICTS[n - 1]}</span>
            <span className="text-sm">{n}/5</span>
          </label>
        ))}
      </fieldset>

      <fieldset className="perforation mt-4 pt-4">
        <legend className="sr-only">What stood out</legend>
        <p className="label mb-2">What stood out? Pick any</p>
        <div className="flex flex-wrap gap-2 text-sm">
          {TAGS.map((tag) => (
            <label key={tag} className="cursor-pointer border-2 border-ink px-3 py-2 has-checked:bg-marker has-focus-visible:outline-2">
              <input type="checkbox" className="sr-only" checked={tags.includes(tag)} onChange={(e) => setTags(e.target.checked ? [...tags, tag] : tags.filter((t) => t !== tag))} />
              {tag}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="perforation mt-4 block pt-4">
        <span className="label">Tell us more</span>
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={4} maxLength={1000} placeholder="What was great? What should people skip?" className="field" />
      </label>

      <label className="mt-5 block">
        <span className="label">Which dish did you have? (optional)</span>
        <input value={dish} onChange={(e) => setDish(e.target.value)} maxLength={40} placeholder="Paneer burrito" className="field" />
      </label>

      <label className="mt-5 block">
        <span className="label">Your name (optional, everyone sees it)</span>
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="nickname" placeholder="Guest" className="field" />
      </label>

      {error && <p role="alert" className="mt-4 bg-marker p-2 font-bold">{error}</p>}

      <button type="submit" disabled={missing !== null || status !== "editing"} className="button mt-6">
        {status === "sent" ? "Posted!" : status === "sending" ? "Posting…" : "Post review"}
      </button>
      {missing && <p className="mt-3 text-center text-xs text-muted">{missing}</p>}
    </form>
  );
}
