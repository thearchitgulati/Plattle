"use client";

import Link from "next/link";
import { useEffect, useState, type PointerEvent } from "react";
import type { MenuItem } from "@/lib/types";
import { CHARACTERS } from "./dish-characters";

const PACE = 3000;

export type Seat = { id: string; dish: MenuItem | null }; // no dish: here for company, says nothing

// Dishes at a table, taking turns to talk you into them.
export function TalkingTable({ seats }: { seats: Seat[] }) {
  const speakers = seats.filter((s) => s.dish).length; // they always sit first
  const [now, setNow] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [taken, setTaken] = useState(false); // someone chose or tabbed in, so stop taking turns
  const rolling = !taken && !hovering && speakers > 1;

  useEffect(() => {
    if (!rolling || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setNow((i) => (i + 1) % speakers), PACE);
    return () => clearInterval(timer);
  }, [rolling, speakers]);

  return (
    <div
      onPointerEnter={(e: PointerEvent) => e.pointerType === "mouse" && setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onPointerDownCapture={() => setTaken(true)}
      onFocusCapture={() => setTaken(true)}
    >
      {/* Every line shares one grid cell, so nothing moves as the speaker changes. */}
      <div aria-live={taken ? "polite" : "off"} className="grid">
        {seats.map(({ id, dish }, i) => dish && (
          <div key={id} className={`relative flex flex-col justify-center bg-white p-5 [grid-area:1/1] ${i === now ? "speech" : "invisible"}`} style={{ transformOrigin: `${(i + 0.5) * 25}% 100%` }}>
            <p className="text-balance font-display text-2xl font-black leading-tight tracking-tight sm:text-3xl">{CHARACTERS.find((c) => c.id === id)!.line}</p>
            <p className="mt-2 text-sm">
              {dish.dish} at <Link href={`/restaurant/${dish.placeId}`} className="font-bold underline decoration-2 underline-offset-4">{dish.place}</Link> · {dish.liked} of {dish.total} liked it
            </p>
            <span aria-hidden className="absolute top-full h-4 w-7 -translate-x-1/2 bg-white [clip-path:polygon(0_0,100%_0,50%_100%)]" style={{ left: `${(i + 0.5) * 25}%` }} />
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-4 gap-3 sm:gap-5">
        {seats.map(({ id, dish }, i) => {
          const { Drawing } = CHARACTERS.find((c) => c.id === id)!;
          const talking = i === now;
          const figure = (
            <>
              <span aria-hidden className="absolute inset-x-0 -bottom-1.5 h-3 rounded-[50%] bg-[#e0a912]" />
              <span className={`relative block origin-bottom transition-transform duration-300 ${talking ? "scale-110" : ""}`}>
                <span className={`block ${talking ? "hop" : ""}`}><Drawing talking={talking} look={Math.sign(now - i)} /></span>
              </span>
            </>
          );
          return dish ? (
            <button key={id} type="button" aria-pressed={talking} aria-label={`Hear from the ${dish.dish.toLowerCase()}`} onClick={() => { setNow(i); setTaken(true); }} className="rise relative cursor-pointer">
              {figure}
            </button>
          ) : (
            <span key={id} className="rise relative">{figure}</span>
          );
        })}
      </div>
    </div>
  );
}
