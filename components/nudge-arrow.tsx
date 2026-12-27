// The hand-drawn arrow on a "nudge" hint. It curves up and to the right; flip it to point the other way.
export function NudgeArrow({ className = "" }: { className?: string }) {
  return (
    <svg width="30" height="34" viewBox="0 0 30 34" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M2 31C16 31 24 22 23 5M15 11l8-8 6 9" />
    </svg>
  );
}
