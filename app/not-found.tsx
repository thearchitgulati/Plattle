import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="text-2xl font-bold">We could not find that page</h1>
      <Link href="/" className="mt-3 inline-block text-brand underline">See all places</Link>
    </>
  );
}
