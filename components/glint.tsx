"use client";

import { useEffect } from "react";

const GLASS = ".glass, .ticket, .back, .stamp";

// Moves the highlight on a glass surface to wherever the pointer or finger is.
export function Glint() {
  useEffect(() => {
    const move = (event: PointerEvent) => {
      const el = (event.target as Element).closest?.<HTMLElement>(GLASS);
      if (!el) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty("--x", `${event.clientX - box.left}px`);
      el.style.setProperty("--y", `${event.clientY - box.top}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
    };
  }, []);
  return null;
}
