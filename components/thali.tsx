"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import type { HeroPick } from "@/lib/types";
import { Photo } from "./photo";
import { Stars } from "./rating";

// The demo spin plays once; only reloading the page brings it back.
let demoPlayed = false;

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wrap = (n: number, size: number) => ((n % size) + size) % size;

export function Thali({ picks, children }: { picks: HeroPick[]; children: ReactNode }) {
  // Each dish gets one bowl. A city with few dishes leaves the rest of the plate's bowls empty.
  const bowls = Math.max(5, picks.length);
  const gap = 360 / bowls;

  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [finger, setFinger] = useState(false);
  const turned = useRef(0); // the angle right now, for the event handlers
  const frame = useRef(0);
  const demo = useRef<ReturnType<typeof setTimeout>[]>([]);
  const grip = useRef<{ at: number; time: number; speed: number; moved: number; bowl: number | null } | null>(null);

  const chosen = wrap(Math.round(-angle / gap), bowls); // the bowl at the top
  const pick = picks[chosen] ?? picks[0];

  // The resting angle closest to this one that puts a full bowl at the top.
  function rest(to: number) {
    const near = Math.round(to / gap);
    for (let off = 0; off < bowls; off++) {
      for (const k of [near + off, near - off]) if (wrap(-k, bowls) < picks.length) return k * gap;
    }
    return near * gap;
  }

  function turn(to: number) {
    // Tick as each bowl passes the pointer.
    if (Math.round(to / gap) !== Math.round(turned.current / gap)) navigator.vibrate?.(6);
    turned.current = to;
    setAngle(to);
  }

  // Glides to a resting angle, slowing down like a real plate.
  function glide(to: number, time: number) {
    cancelAnimationFrame(frame.current);
    if (still()) return turn(to);
    const from = turned.current;
    const start = performance.now();
    setSpinning(true);
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / time));
      turn(from + (to - from) * (1 - (1 - t) ** 4));
      if (t < 1) frame.current = requestAnimationFrame(step);
      else setSpinning(false);
    };
    frame.current = requestAnimationFrame(step);
  }

  function takeOver() {
    demo.current.forEach(clearTimeout);
    demoPlayed = true;
    setFinger(false);
  }

  function spin() {
    takeOver();
    // Any dish but the one on top, after at least one full turn.
    const others = picks.map((_, i) => i).filter((i) => i !== chosen);
    const next = others[Math.floor(Math.random() * others.length)] ?? 0;
    const ahead = wrap(-next * gap - turned.current, 360);
    glide(turned.current + 360 + ahead, 2600);
  }

  function bring(bowl: number) {
    takeOver();
    const base = -bowl * gap;
    glide(base + Math.round((turned.current - base) / 360) * 360, 700); // the short way round
  }

  useEffect(() => {
    if (picks.length < 2 || demoPlayed || still()) return;
    const timers = [
      setTimeout(() => { demoPlayed = true; setFinger(true); }, 900),
      setTimeout(() => glide(rest(turned.current + 360 + gap), 2400), 1400),
      setTimeout(() => setFinger(false), 2100),
    ];
    demo.current = timers;
    return () => { timers.forEach(clearTimeout); cancelAnimationFrame(frame.current); };
    // Runs when the plate first appears; glide only touches refs and setters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bowls]);

  // Where the pointer is, as an angle round the middle of the plate.
  function bearing(e: PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    return (Math.atan2(e.clientY - box.top - box.height / 2, e.clientX - box.left - box.width / 2) * 180) / Math.PI;
  }

  function down(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0 || (e.target as Element).closest(".spin-button")) return;
    takeOver();
    cancelAnimationFrame(frame.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    const bowl = (e.target as Element).closest<HTMLElement>("[data-bowl]")?.dataset.bowl;
    grip.current = { at: bearing(e), time: e.timeStamp, speed: 0, moved: 0, bowl: bowl === undefined ? null : Number(bowl) };
    setSpinning(true);
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    const g = grip.current;
    if (!g) return;
    const at = bearing(e);
    const by = wrap(at - g.at + 180, 360) - 180;
    g.speed = by / Math.max(8, e.timeStamp - g.time); // degrees per millisecond
    g.at = at;
    g.time = e.timeStamp;
    g.moved += Math.abs(by);
    turn(turned.current + by);
  }

  function up(e: PointerEvent<HTMLDivElement>) {
    const g = grip.current;
    if (!g) return;
    grip.current = null;
    if (g.moved < 2 && g.bowl !== null) return bring(g.bowl);
    // A flick carries on; holding still before letting go does not.
    const speed = e.timeStamp - g.time > 90 ? 0 : Math.max(-2, Math.min(2, g.speed));
    const to = rest(turned.current + speed * 600);
    glide(to, Math.min(2800, 350 + Math.abs(to - turned.current) * 2));
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-x-10 gap-y-5 px-4 pb-12 pt-6 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_1fr] lg:pt-10">
      <div className="min-w-0">{children}</div>

      {pick && (
        <div className="relative mx-auto w-full max-w-[28rem] self-center pt-6 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <span aria-hidden className="thali-pointer" />
          <div
            className={`thali ${spinning ? "spinning" : ""}`}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
          >
            {Array.from({ length: bowls }, (_, i) => {
              const dish = picks[i];
              const rad = ((i * gap + angle - 90) * Math.PI) / 180;
              const place = { left: `${50 + 35.5 * Math.cos(rad)}%`, top: `${50 + 35.5 * Math.sin(rad)}%`, "--bowls": bowls } as CSSProperties;
              if (!dish) return <span key={i} aria-hidden className="katori empty" style={place} />;
              return (
                <button
                  key={i}
                  type="button"
                  data-bowl={i}
                  aria-label={`${dish.dish} at ${dish.name}`}
                  aria-pressed={i === chosen}
                  onClick={(e) => e.detail === 0 && bring(i)}
                  className={`katori ${i === chosen ? "chosen" : ""}`}
                  style={place}
                >
                  <Photo src={dish.photoUrl} className="pointer-events-none size-full rounded-full" />
                </button>
              );
            })}
            <button type="button" onClick={spin} className="spin-button">Spin</button>
          </div>
          {finger && <span aria-hidden className="thali-finger">👆</span>}
        </div>
      )}

      {pick && (
        <div className="mx-auto w-full max-w-[28rem] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Link href={`/restaurant/${pick.id}`} className="slip-link serving block rounded-3xl bg-[#fffdf6] p-5 text-[#1d2a6d] shadow-2xl">
            <article key={`${chosen}-${spinning}`} className={spinning ? "opacity-60" : "verdict"}>
              <p className="truncate font-display text-3xl font-black leading-tight tracking-tight">{pick.dish}</p>
              <p className="mt-1 truncate font-bold">{pick.name}</p>
              <p className="truncate text-sm opacity-70">{pick.area}, {pick.city}</p>
              <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold">
                <Stars value={pick.averageRating} />
                {pick.likedCount} of {pick.totalReviews} liked it
              </p>
              <p className="mt-3 line-clamp-2 min-h-[2lh] break-words border-t-2 border-dashed border-[#1d2a6d]/25 pt-3">“{pick.comment}” <span className="opacity-70">— {pick.reviewerName}</span></p>
              <p className="mt-3 font-extrabold text-[#b42a16]">I’ll have this <span aria-hidden className="arrow inline-block">→</span></p>
            </article>
          </Link>
          <p role="status" className="sr-only">{spinning ? "" : `${pick.dish} at ${pick.name}`}</p>
        </div>
      )}
    </div>
  );
}
