import Link from "next/link";
import { notFound } from "next/navigation";
import { ReportForm } from "@/components/report-form";
import { db, isId } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ReportScreen({ params }: { params: Promise<{ reviewId: string }> }) {
  const id = Number((await params).reviewId);
  if (!isId(id)) notFound();
  const [review] = await db()`SELECT restaurant_id, comment FROM reviews WHERE id = ${id}`;
  if (!review) notFound();

  return (
    <div className="mx-auto max-w-lg">
      <Link href={`/restaurant/${review.restaurant_id}`} className="text-sm text-brand underline underline-offset-4">‹ Back to reviews</Link>
      <h1 className="mt-4 text-2xl font-bold">Report a review</h1>
      <blockquote className="mt-3 break-words border-l-2 border-line pl-3 text-muted">{review.comment}</blockquote>
      <ReportForm reviewId={id} />
    </div>
  );
}
