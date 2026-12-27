"use client";

import { useState } from "react";

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.origin + window.location.pathname;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      }
    } catch {
      // The person closed the share sheet, or the browser refused. Nothing to fix.
    }
  }

  return (
    <button type="button" onClick={share} className="navlink">
      {/* The iOS share glyph: a box with an arrow leaving it. */}
      <svg aria-hidden width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 11V1.5M4.8 4.2 8 1.2l3.2 3M4.5 7.5H2.5v9h11v-9h-2" />
      </svg>
      {copied ? "Link copied" : "Share"}
    </button>
  );
}
