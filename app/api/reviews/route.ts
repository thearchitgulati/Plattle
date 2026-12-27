import { db, isId } from "@/lib/db";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function reject(error: string) {
  return Response.json({ error }, { status: 400 });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return reject("Request body must be JSON");

  const { restaurantId, rating, comment, name = "", requestId = null } = body;

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return reject("Rating must be a whole number from 1 to 5");
  }
  if (typeof comment !== "string" || comment.trim() === "") return reject("Comment cannot be empty");
  if (comment.trim().length > 1000) return reject("Comment must be 1,000 characters or fewer");
  if (typeof name !== "string" || name.trim().length > 40) return reject("Name must be 40 characters or fewer");
  if (requestId !== null && (typeof requestId !== "string" || !UUID.test(requestId))) {
    return reject("requestId must be a UUID");
  }

  const sql = db();
  const found = isId(restaurantId) ? await sql`SELECT 1 FROM restaurants WHERE id = ${restaurantId}` : [];
  if (found.length === 0) return reject("That restaurant does not exist");

  // A repeat of the same requestId inserts nothing and gets the first review's id back.
  let [review] = await sql`
    INSERT INTO reviews (restaurant_id, rating, comment, reviewer_name, request_id)
    VALUES (${restaurantId}, ${rating}, ${comment.trim()}, ${name.trim() || null}, ${requestId})
    ON CONFLICT (request_id) DO NOTHING
    RETURNING id`;
  review ??= (await sql`SELECT id FROM reviews WHERE request_id = ${requestId}`)[0];

  return Response.json({ success: true, reviewId: review.id }, { status: 201 });
}
