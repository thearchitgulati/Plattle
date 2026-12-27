import Link from "next/link";
import { notFound } from "next/navigation";
import { Chevron } from "@/components/chevron";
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
      <Link href={`/restaurant/${review.restaurant_id}`} className="navlink"><Chevron />Back to reviews</Link>
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight">Report a review</h1>
      <blockquote className="mt-3 break-words rounded-2xl bg-paper p-4">{review.comment}</blockquote>
      <ReportForm reviewId={id} />
    </div>
  );
}
