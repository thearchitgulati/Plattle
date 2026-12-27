import { db, isId } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const notFound = Response.json({ error: "Restaurant not found" }, { status: 404 });
  if (!isId(id)) return notFound;

  const sql = db();
  const [restaurant] = await sql`SELECT name, cuisine, area FROM restaurants WHERE id = ${id}`;
  if (!restaurant) return notFound;

  // Computed fresh on every request. With no reviews, AVG is NULL (not 0) and COUNT is 0.
  const [stats] = await sql`
    SELECT ROUND(AVG(rating), 1)::float AS "averageRating",
           COUNT(*)::int AS "totalReviews"
    FROM reviews WHERE restaurant_id = ${id}`;

  const newestFirst = await sql`
    SELECT id, rating, comment, created_at AS "createdAt"
    FROM reviews WHERE restaurant_id = ${id}
    ORDER BY created_at DESC, id DESC`;

  const [latestReview = null, ...reviews] = newestFirst;

  return Response.json({ ...restaurant, ...stats, latestReview, reviews });
}
