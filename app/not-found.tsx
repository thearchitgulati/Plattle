import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="font-display text-2xl font-bold">That page isn’t on the menu</h1>
      <Link href="/" className="back mt-4">Back to all places</Link>
    </>
  );
}
