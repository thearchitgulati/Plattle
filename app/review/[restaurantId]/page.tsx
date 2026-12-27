import Link from "next/link";
import { notFound } from "next/navigation";
import { ReviewForm } from "@/components/review-form";
import { getRestaurant } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function ReviewScreen({ params }: { params: Promise<{ restaurantId: string }> }) {
  const r = await getRestaurant(Number((await params).restaurantId));
  if (!r) notFound();

  return (
    <>
      <Link href={`/restaurant/${r.id}`} className="back">← Back to reviews</Link>
      <ReviewForm restaurantId={r.id} restaurantName={r.name} />
    </>
  );
}
