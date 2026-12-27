import Link from "next/link";
import type { HeroPick } from "@/lib/types";
import { AnotherPick } from "./another-pick";
import { Photo } from "./photo";
import { Stamp } from "./rating";
import { tint } from "./tints";

export function Hero({ places, cities, reviews, city, pick }: {
  places: number; cities: number; reviews: number; city: string | null; pick: HeroPick | null;
}) {
  const stats = [
    [places, places === 1 ? "place" : "places"],
    [reviews, reviews === 1 ? "review" : "reviews"],
    ...(city ? [] : [[cities, "cities"]]),
  ];

  return (
    <section className={`grid items-center gap-10 py-4 sm:py-10 ${pick ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}>
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-sm font-semibold text-muted">
          <span aria-hidden className="size-2 rounded-full bg-tomato ring-4 ring-tomato/20" />
          {city ? `Eating out in ${city}` : `Eating out in ${cities} cities`}
        </p>
        <h1 className="mt-4 text-balance font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Know <span className="whitespace-nowrap rounded-xl bg-marker px-2 text-ink">what to order</span> before you go.
        </h1>
        <p className="mt-4 max-w-md text-lg text-muted">The dish to get, what to skip, and why, from short reviews you can read in the queue.</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#places" className="button !w-auto px-7">Find a place <span aria-hidden className="arrow inline-block">↓</span></a>
          {pick && <AnotherPick />}
        </div>

        <dl className="perforation mt-8 flex gap-10 pt-5">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="font-display text-3xl font-extrabold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {pick && (
        // Keyed by place, so a new pick animates in.
        <div key={pick.id} className="deck rise relative mx-auto w-full max-w-md px-3 pb-2 sm:px-6">
          <span aria-hidden className={`slip slip-left ticket ${tint(pick.id + 1)}`} />
          <span aria-hidden className={`slip slip-right ticket ${tint(pick.id + 2)}`} />
          <Link href={`/restaurant/${pick.id}`} className="lift relative block">
            {/* The stamp sits outside the ticket: the torn-edge mask would clip it. */}
            <div className="relative">
              <span className="zoom block overflow-hidden">
                <Photo src={pick.photoUrl} className="h-52 w-full sm:h-60" />
              </span>
              <span className="absolute -bottom-9 right-4 z-10 rounded-full bg-paper"><Stamp value={pick.averageRating} large /></span>
            </div>
            <div className={`ticket ${tint(pick.id)}`}>
              <p className="label">Order this</p>
              <p className="break-words pr-20 font-display text-3xl font-bold leading-tight">{pick.dish}</p>
              <p className="mt-1 text-sm">at <span className="font-bold">{pick.name}</span>, {pick.area}, {pick.city}</p>
              <p className="perforation mt-3 !border-ink/30 line-clamp-3 break-words pt-3 font-display text-lg italic">“{pick.comment}”</p>
              <p className="mt-2 flex justify-between gap-3 text-sm">
                <span>{pick.reviewerName}</span>
                <span className="font-bold">{pick.likedCount} of {pick.totalReviews} liked it</span>
              </p>
            </div>
          </Link>
        </div>
      )}
    </section>
  );
}
