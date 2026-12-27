"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { STAR, VERDICTS } from "./rating";

const LINES = ["We’ll warn the others.", "Something was off.", "Fine, but no story to tell.", "Worth going back.", "Tell everyone."];
const TONES = [[255, 154, 139], [255, 184, 128], [255, 219, 112], [200, 231, 140], [134, 224, 160]];

// Richer shades of the same run, for the fill.
const FILLS = [[232, 72, 55], [242, 126, 45], [240, 165, 0], [132, 190, 48], [34, 170, 96]];

// Colours blend between neighbouring ratings while the handle moves.
function tone(position: number, shades = TONES) {
  const low = Math.min(Math.floor(position) - 1, 3);
  const mix = position - 1 - low;
  return `rgb(${shades[low].map((c, i) => Math.round(c + (shades[low + 1][i] - c) * mix)).join(" ")})`;
}

export function RatingSlider({ value, onChange }: { value: number; onChange: (rating: number) => void }) {
  const [drag, setDrag] = useState<number | null>(null); // where the handle is between ratings
  const [burst, setBurst] = useState(0);
  const held = useRef(false);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const position = drag ?? (value || 3);
  const near = Math.round(position);
  const rated = value > 0 || drag !== null;

  function commit(rating: number) {
    onChange(rating);
    if (rating === 5 && value !== 5) setBurst((b) => b + 1);
  }

  // After letting go, the handle springs to the nearest rating.
  function settle(from: number) {
    const to = Math.round(from);
    commit(to);
    cancelAnimationFrame(frame.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setDrag(null);
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.max(0, Math.min(1, (now - start) / 320));
      const spring = 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2; // overshoots a little
      setDrag(t < 1 ? Math.min(5, Math.max(1, from + (to - from) * spring)) : null);
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  function choose(rating: number) {
    cancelAnimationFrame(frame.current);
    setDrag(null);
    commit(Math.min(5, Math.max(1, rating)));
  }

  // The rating under the pointer. The knob is 4rem wide, so its centre travels 2rem in from each end.
  function under(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const knob = box.height;
    const share = (event.clientX - box.left - knob / 2) / (box.width - knob);
    return 1 + 4 * Math.min(1, Math.max(0, share));
  }

  function keys(event: KeyboardEvent) {
    const jumps: Record<string, number> = {
      ArrowRight: value + 1, ArrowUp: value + 1, ArrowLeft: (value || 3) - 1, ArrowDown: (value || 3) - 1, Home: 1, End: 5,
    };
    if (!(event.key in jumps)) return;
    event.preventDefault();
    choose(value === 0 && (event.key === "ArrowRight" || event.key === "ArrowUp") ? 4 : jumps[event.key]);
  }

  return (
    <div>
      <div
        className={`relative overflow-hidden rounded-3xl px-4 pb-4 pt-5 text-center transition-[background-color] duration-150 ${rated ? "text-[#1d2a6d]" : "bg-table text-ink"}`}
        style={rated ? { backgroundColor: tone(position) } : undefined}
      >
        <Face position={position} rated={rated} />
        <p aria-live="polite" className="mt-2 min-h-14">
          <span key={rated ? near : 0} className="verdict block font-display text-3xl font-black tracking-tight">
            {rated ? VERDICTS[near - 1] : "How was it?"}
          </span>
          <span className="block text-sm font-semibold opacity-70">{rated ? LINES[near - 1] : "Press and slide to rate."}</span>
        </p>
        {burst > 0 && value === 5 && (
          <span key={burst} aria-hidden className="pointer-events-none absolute left-1/2 top-1/3">
            {Array.from({ length: 14 }, (_, i) => (
              <svg key={i} viewBox="0 0 20 20" className="spark absolute size-5 fill-[#f0a500]" style={{ "--turn": `${i * (360 / 14)}deg`, "--far": `${i % 2 ? 7 : 10}rem` } as CSSProperties}>
                <path d={STAR} />
              </svg>
            ))}
          </span>
        )}
      </div>

      {/* One tall capsule, like the sliders in Control Center: press anywhere on it and drag. */}
      <div
        className={`capsule mt-3 ${drag === null ? "" : "dragging"}`}
        style={{ "--step": position - 1 } as CSSProperties}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          cancelAnimationFrame(frame.current);
          held.current = true;
          setDrag(under(e));
        }}
        onPointerMove={(e) => {
          if (!held.current) return;
          const next = under(e);
          if (Math.round(next) !== near) navigator.vibrate?.(8);
          setDrag(next);
        }}
        onPointerUp={(e) => {
          if (!held.current) return;
          held.current = false;
          settle(under(e));
        }}
        onPointerCancel={() => { held.current = false; setDrag(null); }}
      >
        {rated && <div aria-hidden className="capsule-fill" style={{ backgroundColor: tone(position, FILLS) }} />}
        <span aria-hidden className={`capsule-knob ${rated ? "" : "unrated"}`}>
          <svg viewBox="0 0 20 20" className={`size-8 ${rated ? "fill-[#f0a500]" : "fill-[#b9bac6]"}`} style={{ rotate: `${(position - 3) * 72}deg` }}>
            <path d={STAR} />
          </svg>
        </span>
        {/* For keyboards and screen readers. Pointers use the capsule itself. */}
        <input
          id="rating"
          type="range"
          min={1}
          max={5}
          step={1}
          value={near}
          aria-label="Your rating, 1 to 5"
          aria-valuetext={value ? `${value} out of 5, ${VERDICTS[value - 1]}` : "Not rated yet"}
          onChange={(e) => choose(Number(e.target.value))}
          onKeyDown={keys}
          className="sr-only"
        />
      </div>
      {/* Shortcuts for a pointer; the slider itself covers keyboard and screen readers. */}
      <div aria-hidden className="mt-1 flex justify-between px-3">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" tabIndex={-1} onClick={() => choose(n)} className={`tick size-10 rounded-full text-sm font-bold ${value === n ? "bg-ink text-paper" : "text-muted"}`}>
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

// A face that follows the handle: brows lift, the mouth bends, and top marks turn the eyes to stars.
function Face({ position, rated }: { position: number; rated: boolean }) {
  const mood = rated ? (position - 3) / 2 : 0; // -1 to 1
  const starry = rated && position > 4.5;
  const sour = rated && position < 1.5;
  const brow = Math.max(0, -mood) * 7;
  return (
    <svg key={starry ? "starry" : sour ? "sour" : "face"} aria-hidden viewBox="0 0 100 100" className={`mx-auto size-28 ${starry ? "face-pop" : sour ? "face-shake" : ""}`}>
      <circle cx="50" cy="50" r="46" fill="#fffdf6" />
      <g stroke="#1d2a6d" strokeWidth="4.5" strokeLinecap="round" fill="none">
        {starry ? (
          [34, 66].map((x) => <path key={x} d={STAR} transform={`translate(${x - 12} 28) scale(1.2)`} fill="#f0a500" stroke="none" />)
        ) : rated ? (
          <>
            {[35, 65].map((x) => <ellipse key={x} cx={x} cy="41" rx="4" ry={5 + Math.min(0, mood) * 1.5} fill="#1d2a6d" stroke="none" />)}
            {brow > 0.5 && <path d={`M27 ${29 - brow / 3} L42 ${29 + brow} M73 ${29 - brow / 3} L58 ${29 + brow}`} />}
          </>
        ) : (
          <path d="M29 42q6 4 12 0M59 42q6 4 12 0" />
        )}
        <path d={`M30 ${67 - mood * 6} Q50 ${67 + mood * 24} 70 ${67 - mood * 6}`} fill={mood > 0.6 ? "#1d2a6d" : "none"} />
      </g>
      {mood > 0.2 && [22, 78].map((x) => <circle key={x} cx={x} cy="57" r="6" fill="#ff8a80" opacity={mood * 0.7} />)}
    </svg>
  );
}
