import Link from "next/link";
import { notFound } from "next/navigation";
import { ReviewForm } from "@/components/review-form";
import { getRestaurant } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function ReviewScreen({
  params,
  searchParams,
}: {
  params: Promise<{ restaurantId: string }>;
  searchParams: Promise<{ rating?: string }>;
}) {
  const r = await getRestaurant(Number((await params).restaurantId));
  if (!r) notFound();
  const asked = Number((await searchParams).rating);
  const initialRating = [1, 2, 3, 4, 5].includes(asked) ? asked : 0;

  return (
    <div className="mx-auto max-w-lg">
      <Link href={`/restaurant/${r.id}`} className="text-sm text-brand underline underline-offset-4">‹ Back to reviews</Link>
      <h1 className="mt-4 text-2xl font-bold">Review {r.name}</h1>
      <p className="text-muted">Only post if you have eaten here.</p>
      <ReviewForm restaurantId={r.id} initialRating={initialRating} />
    </div>
  );
}
