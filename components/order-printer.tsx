"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import type { HeroPick } from "@/lib/types";
import { Photo } from "./photo";

export function OrderPrinter({ picks, children }: { picks: HeroPick[]; children: ReactNode }) {
  // turn counts the slips printed; torn is the one currently falling away.
  const [turn, setTurn] = useState(0);
  const [torn, setTorn] = useState<number | null>(null);

  useEffect(() => {
    if (torn === null) return;
    const done = setTimeout(() => setTorn(null), 700);
    return () => clearTimeout(done);
  }, [torn]);

  const at = (n: number) => picks[n % picks.length];

  function another() {
    setTorn(turn);
    setTurn(turn + 1);
    navigator.vibrate?.(25);
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 pb-10 pt-12 lg:grid-cols-[1.15fr_1fr] lg:pt-16">
      <div className="min-w-0 self-center">
        {children}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {picks.length > 1 && (
            <button type="button" onClick={another} className="punch">
              Tear &amp; print another
            </button>
          )}
          <a href="#places" className="ghost">All places <span aria-hidden className="arrow inline-block">↓</span></a>
        </div>
      </div>

      {picks.length > 0 && (
        <div className="relative mx-auto w-full max-w-sm">
          {/* The printer head, with the slot the paper comes out of. */}
          <div className="relative z-20 rounded-3xl bg-[#161616] px-5 pb-3 pt-4 shadow-2xl">
            <p className="flex items-center justify-between font-mono text-[0.65rem] font-bold uppercase tracking-[0.25em] text-white/60">
              Kitchen printer
              <span key={turn} className="led size-2.5 rounded-full bg-[#3ddc84]" />
            </p>
            <div className="mt-3 h-2.5 rounded-full bg-black shadow-[inset_0_2px_4px_#000,0_1px_0_rgb(255_255_255/0.15)]" />
          </div>

          <div className="relative z-30 -mt-3 h-[31rem] px-4">
            {/* Clipped at the slot, so the slip appears to feed out of the machine. */}
            <div className="h-full [clip-path:inset(0_-3rem_-6rem_-3rem)]">
              <div key={turn} className={`print ${torn === null ? "" : "after-tear"}`}>
                <Slip pick={at(turn)} number={turn + 1} />
              </div>
            </div>
            {torn !== null && (
              <div aria-hidden inert className="fall pointer-events-none absolute inset-x-4 top-0">
                <Slip pick={at(torn)} number={torn + 1} />
              </div>
            )}
          </div>
          <p role="status" className="sr-only">{at(turn).dish} at {at(turn).name}</p>
        </div>
      )}
    </div>
  );
}

// Always cream paper with blue ink, in light and dark alike.
function Slip({ pick, number }: { pick: HeroPick; number: number }) {
  return (
    <Link href={`/restaurant/${pick.id}`} className="slip-link block drop-shadow-2xl">
      <article className="receipt px-5 pb-7 pt-6 font-mono text-[#1d2a6d]">
        <p className="flex justify-between text-[0.65rem] font-bold uppercase tracking-widest opacity-70">
          <span>Order no. {String(number).padStart(3, "0")}</span>
          <span>Table: you</span>
        </p>
        <Photo src={pick.photoUrl} className="mt-3 h-36 w-full" />
        <p className="mt-3 line-clamp-2 break-words font-display text-[2rem] font-black uppercase leading-none tracking-tight">{pick.dish}</p>
        <p className="mt-2 truncate text-sm font-bold">{pick.name}</p>
        <p className="truncate text-xs opacity-70">{pick.area}, {pick.city}</p>
        <div className="mt-3 border-y-2 border-dashed border-[#1d2a6d]/30 py-2.5 text-sm">
          <p className="line-clamp-3 break-words">“{pick.comment}”</p>
          <p className="mt-1 truncate text-xs opacity-70">— {pick.reviewerName}</p>
        </div>
        <p className="mt-2.5 flex items-end justify-between gap-3">
          <span className="text-xs font-bold">{pick.likedCount} of {pick.totalReviews} liked it</span>
          <span className="font-display text-3xl font-black leading-none">{pick.averageRating.toFixed(1)}<span className="text-sm">/5</span></span>
        </p>
        <p className="mt-3 text-center text-xs font-bold uppercase tracking-widest">I’ll have this <span aria-hidden className="arrow inline-block">→</span></p>
      </article>
    </Link>
  );
}
