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
    <button type="button" onClick={share} className="back">
      {copied ? "Link copied" : "Share with your table"}
    </button>
  );
}
