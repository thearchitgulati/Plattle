"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

// Asks the server for the page again, which picks another place for the hero ticket.
export function AnotherPick() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <button type="button" disabled={pending} onClick={() => startTransition(() => router.refresh())} className="back min-h-[3.125rem] justify-center px-6">
      <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={pending ? "animate-spin" : ""}>
        <path d="M13.5 8a5.5 5.5 0 1 1-1.7-4M13.5 1.5V4.7h-3.2" />
      </svg>
      Show another pick
    </button>
  );
}
