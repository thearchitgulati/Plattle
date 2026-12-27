import Link from "next/link";
import { notFound } from "next/navigation";
import { ReportForm } from "@/components/report-form";
import { db, isId } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ReportScreen({ params }: { params: Promise<{ reviewId: string }> }) {
  const id = Number((await params).reviewId);
  if (!isId(id)) notFound();
  const [review] = await db()`SELECT restaurant_id, comment FROM visible_reviews WHERE id = ${id}`;
  if (!review) notFound();

  return (
    <div className="mx-auto max-w-xl">
      <Link href={`/restaurant/${review.restaurant_id}`} className="back">‹ Back to reviews</Link>
      <h1 className="mt-4 font-display text-3xl font-bold">Report a review</h1>
      <blockquote className="mt-3 break-words border-l-2 border-rule pl-3 font-display italic">{review.comment}</blockquote>
      <ReportForm reviewId={id} />
    </div>
  );
}
