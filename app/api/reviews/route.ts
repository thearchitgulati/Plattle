import { db, isId } from "@/lib/db";

function reject(error: string) {
  return Response.json({ error }, { status: 400 });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return reject("Request body must be JSON");

  const { restaurantId, rating, comment } = body;

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return reject("Rating must be a whole number from 1 to 5");
  }
  if (typeof comment !== "string" || comment.trim() === "") {
    return reject("Comment cannot be empty");
  }

  const sql = db();
  const found = isId(restaurantId)
    ? await sql`SELECT 1 FROM restaurants WHERE id = ${restaurantId}`
    : [];
  if (found.length === 0) return reject("That restaurant does not exist");

  const [review] = await sql`
    INSERT INTO reviews (restaurant_id, rating, comment)
    VALUES (${restaurantId}, ${rating}, ${comment.trim()})
    RETURNING id`;

  return Response.json({ success: true, reviewId: review.id }, { status: 201 });
}
