// A dish photo, not a picture of the restaurant itself. Unlisted art falls back to paper.
export function Photo({ src, className = "" }: { src: string | null; className?: string }) {
  if (!src) return <div className={`bg-rule ${className}`} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" width={960} height={640} className={`object-cover ${className}`} />;
}
