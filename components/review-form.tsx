"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from "react";
import { myReview, remember } from "@/lib/my-review";
import { COMMENT_MIN, TAGS } from "@/lib/types";
import { Chevron } from "./chevron";
import { STAR, VERDICTS } from "./rating";

export function ReviewForm({ restaurantId, restaurantName, editId = null }: {
  restaurantId: number; restaurantName: string; editId?: number | null;
}) {
  // Filled only when editing the review this tab posted.
  const [old] = useState(() => (editId !== null && myReview()?.reviewId === editId ? myReview() : null));
  const router = useRouter();
  const requestId = useRef<string | null>(null);
  const [rating, setRating] = useState(old?.rating ?? 0);
  const [peek, setPeek] = useState(0);
  const [sliding, setSliding] = useState(false);
  const [comment, setComment] = useState(old?.comment ?? "");
  const [name, setName] = useState(old?.name ?? "");
  const [dish, setDish] = useState(old?.dish ?? "");
  const [tags, setTags] = useState<string[]>(old?.tags ?? []);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"editing" | "sending" | "sent">("editing");

  // Warn before a reload or closed tab throws away what was typed.
  const unsent = comment !== (old?.comment ?? "") && status !== "sent";
  useEffect(() => {
    if (!unsent) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsent]);

  const short = COMMENT_MIN - comment.trim().length;
  // Tags count as praise or complaint depending on the rating, so the question has to match it.
  const mood = (n: number) => (n >= 4 ? "liked" : n === 3 || n === 0 ? "neutral" : "poor");
  const question = { liked: "What did you like?", neutral: "What was it about?", poor: "What let you down?" }[mood(rating)];

  function rate(n: number) {
    if (rating !== 0 && mood(n) !== mood(rating)) setTags([]);
    setRating(n);
    setError(null);
  }

  // Which star sits under this point of the row.
  function starAt(event: PointerEvent<HTMLDivElement>) {
    const row = event.currentTarget.getBoundingClientRect();
    return Math.min(5, Math.max(1, Math.ceil(((event.clientX - row.left) / row.width) * 5)));
  }

  function stopSliding() {
    setSliding(false);
    setPeek(0);
  }

  function missing() {
    if (rating === 0) return { id: "rating-1", message: "Choose how it was." };
    if (short > 0) return { id: "comment", message: `Write at least ${COMMENT_MIN} characters.` };
    return null;
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const gap = missing();
    if (gap) {
      setError(gap.message);
      document.getElementById(gap.id)?.focus();
      return;
    }
    setError(null);
    setStatus("sending");
    requestId.current ??= old?.requestId ?? crypto.randomUUID(); // kept for retries, so one form posts once
    try {
      const res = await fetch("/api/reviews", {
        method: old ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restaurantId, reviewId: old?.reviewId, rating, comment, name, dish, tags, requestId: requestId.current }),
      });
      const body = await res.json();
      if (res.ok) {
        setStatus("sent");
        remember({ reviewId: body.reviewId, requestId: requestId.current, restaurantId, rating, comment, name, dish, tags });
        router.replace(`/restaurant/${restaurantId}?posted=${body.reviewId}`); // Back should not return to a sent form
        router.refresh();
        return;
      }
      setError(body.error);
    } catch {
      setError("Could not send your review. Please try again.");
    }
    setStatus("editing");
  }

  if (editId !== null && !old) {
    return (
      <>
        <p className="mb-3">Editing ends when the page is refreshed, so this review can no longer be changed.</p>
        <Link href={`/restaurant/${restaurantId}`} className="navlink"><Chevron />Back to reviews</Link>
      </>
    );
  }

  const shown = sliding ? peek : rating; // the word follows the finger while sliding

  return (
    <>
      <Link
        href={`/restaurant/${restaurantId}`}
        className="navlink"
        onClick={(e) => {
          if (unsent && !window.confirm("Leave without posting? Your review will be lost.")) e.preventDefault();
        }}
      >
        <Chevron />Back to reviews
      </Link>

      <div className="lift mt-3">
        <form onSubmit={submit} noValidate className="ticket">
          <p className="label">{old ? "You’re editing your review of" : "You’re reviewing"}</p>
          <h1 className="break-words font-display text-3xl font-bold">{restaurantName}</h1>

          <fieldset className="perforation mt-4 pt-4">
            <legend className="sr-only">How was it?</legend>
            <p aria-hidden className="label mb-1">How was it?</p>
            {/* Stars fill up to the one under the pointer, or else the one chosen. */}
            {/* Tap a star, or press and slide across them. Up-and-down swipes still scroll the page. */}
            <div
              className="-ml-1.5 flex w-fit touch-pan-y select-none"
              onPointerDown={(e) => {
                if (e.button !== 0) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                setSliding(true);
                setPeek(starAt(e));
              }}
              onPointerMove={(e) => { if (sliding) setPeek(starAt(e)); }}
              onPointerUp={(e) => {
                if (!sliding) return;
                rate(starAt(e));
                stopSliding();
              }}
              onPointerCancel={stopSliding}
              onPointerLeave={() => { if (!sliding) setPeek(0); }}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} onPointerEnter={(e) => e.pointerType === "mouse" && setPeek(n)} className="star cursor-pointer rounded-full p-1.5 has-focus-visible:outline-2">
                  <input id={`rating-${n}`} type="radio" name="rating" value={n} checked={rating === n} onChange={() => rate(n)} aria-label={`${n} out of 5, ${VERDICTS[n - 1]}`} className="sr-only" />
                  <svg key={rating >= n ? "on" : "off"} aria-hidden viewBox="0 0 20 20" className={`size-10 ${n <= (peek || rating) ? "fill-[#f0a500]" : "fill-ink/15"} ${n <= rating ? "star-pop" : ""}`} style={{ animationDelay: `${n * 45}ms` }}>
                    <path d={STAR} />
                  </svg>
                </label>
              ))}
            </div>
            <p aria-live="polite" className="mt-1 min-h-8">
              {shown > 0
                ? <span key={shown} className="verdict inline-block rounded-full bg-marker px-3 py-0.5 font-display text-lg font-bold">{VERDICTS[shown - 1]}</span>
                : <span className="text-sm text-muted">Tap or slide to rate it.</span>}
            </p>
          </fieldset>

          <fieldset className="perforation mt-4 pt-4">
            <legend className="sr-only">{question}</legend>
            <p aria-hidden className="label mb-2">{question} (optional)</p>
            <div className="flex flex-wrap gap-2">
              {TAGS.map((tag) => (
                <label key={tag} className="choice flex min-h-11 cursor-pointer items-center rounded-full bg-table px-4 has-checked:bg-marker has-checked:font-semibold has-focus-visible:outline-2">
                  <input type="checkbox" className="sr-only" checked={tags.includes(tag)} onChange={(e) => setTags(e.target.checked ? [...tags, tag] : tags.filter((t) => t !== tag))} />
                  {tags.includes(tag) && <span aria-hidden className="mr-1">✓</span>}
                  {tag}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="perforation mt-4 block pt-4">
            <span className="label">Tell us more</span>
            <textarea id="comment" value={comment} onChange={(e) => { setComment(e.target.value); setError(null); }} rows={5} maxLength={1000} placeholder="What was great? What should people skip?" aria-describedby="comment-hint" className="field" />
          </label>
          <p id="comment-hint" className="mt-1 text-sm text-muted">{short > 0 ? `At least ${COMMENT_MIN} characters` : "✓ Good to post"}</p>

          <label className="mt-5 block">
            <span className="label">Which dish did you have? (optional)</span>
            <input value={dish} onChange={(e) => setDish(e.target.value)} maxLength={40} placeholder="The one you would order again" className="field" />
          </label>

          <label className="mt-5 block">
            <span className="label">Your name (optional, everyone sees it)</span>
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="nickname" placeholder="Guest" className="field" />
          </label>

          {error && <p role="alert" className="mt-4 rounded-2xl bg-marker p-3 font-bold">{error}</p>}

          <button type="submit" disabled={status !== "editing"} className="button mt-6">
            {old
              ? status === "editing" ? "Save changes" : "Saving…"
              : status === "sent" ? "Posted!" : status === "sending" ? "Posting…" : "Post review"}
          </button>
        </form>
      </div>
    </>
  );
}
