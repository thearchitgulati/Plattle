import { notFound } from "next/navigation";
import { ReviewForm } from "@/components/review-form";
import { getRestaurant } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function ReviewScreen({ params, searchParams }: {
  params: Promise<{ restaurantId: string }>;
  searchParams: Promise<{ edit?: string }>;
}) {
  const editId = Number((await searchParams).edit) || null;
  const r = await getRestaurant(Number((await params).restaurantId));
  if (!r) notFound();

  return (
    <div className="mx-auto max-w-xl pb-8">
      <ReviewForm restaurantId={r.id} restaurantName={r.name} editId={editId} />
    </div>
  );
}
