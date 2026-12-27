import { db, isId } from "@/lib/db";
import { senderHash } from "@/lib/sender";
import { COMMENT_MIN, TAGS } from "@/lib/types";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function reject(error: string, status = 400) {
  return Response.json({ error }, { status });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return reject("Request body must be JSON");

  const { restaurantId, rating, comment, name = "", dish = "", tags = [], requestId = null } = body;

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return reject("Rating must be a whole number from 1 to 5");
  }
  if (typeof comment !== "string" || comment.trim() === "") return reject("Comment cannot be empty");
  const text = comment.trim();
  if (text.length < COMMENT_MIN) return reject(`Say a little more, at least ${COMMENT_MIN} characters`);
  if (text.length > 1000) return reject("Comment must be 1,000 characters or fewer");
  if (typeof name !== "string" || name.trim().length > 40) return reject("Name must be 40 characters or fewer");
  if (typeof dish !== "string" || dish.trim().length > 40) return reject("Dish must be 40 characters or fewer");
  if (!Array.isArray(tags) || !tags.every((t) => (TAGS as readonly string[]).includes(t))) {
    return reject("Unknown tag");
  }
  // The database cannot store the NUL character; without this it answers 500.
  if ([text, name, dish].some((value) => value.includes("\u0000"))) return reject("Text contains a character we cannot save");
  if (requestId !== null && (typeof requestId !== "string" || !UUID.test(requestId))) {
    return reject("requestId must be a UUID");
  }

  const sql = db();
  const found = isId(restaurantId) ? await sql`SELECT 1 FROM restaurants WHERE id = ${restaurantId} AND is_listed` : [];
  if (found.length === 0) return reject("That restaurant does not exist");

  // A retry of a review that already landed is a success, not a second review.
  if (requestId !== null) {
    const [same] = await sql`SELECT id FROM reviews WHERE request_id = ${requestId}`;
    if (same) return Response.json({ success: true, reviewId: same.id }, { status: 201 });
  }

  const sender = senderHash(request);
  // The locks make posts from one sender, or to one place, wait their turn, so
  // several sent at the same instant cannot all pass the limits.
  const [, , inserted] = await sql.transaction([
    sql`SELECT pg_advisory_xact_lock(1, hashtext(${sender}))`,
    sql`SELECT pg_advisory_xact_lock(2, ${restaurantId}::int)`,
    sql`
      INSERT INTO reviews (restaurant_id, rating, comment, reviewer_name, dish, tags, request_id, sender_hash)
      SELECT ${restaurantId}::int, ${rating}::int, ${text}::text, ${name.trim() || null}::text,
             ${dish.trim() || null}::text, ${[...new Set(tags)]}::text[], ${requestId}::uuid, ${sender}::text
      WHERE NOT EXISTS (SELECT 1 FROM reviews WHERE sender_hash = ${sender} AND restaurant_id = ${restaurantId}::int
                          AND created_at > NOW() - INTERVAL '24 hours')
        AND (SELECT COUNT(*) FROM reviews WHERE sender_hash = ${sender} AND created_at > NOW() - INTERVAL '1 hour') < 5
        AND NOT EXISTS (SELECT 1 FROM reviews WHERE restaurant_id = ${restaurantId}::int AND LOWER(comment) = LOWER(${text}::text))
      ON CONFLICT (request_id) DO NOTHING
      RETURNING id`,
  ]);
  let review = inserted[0];

  // Nothing was written: find out why, to say so.
  if (!review && requestId !== null) {
    [review] = await sql`SELECT id FROM reviews WHERE request_id = ${requestId}`;
  }
  if (!review) {
    const [limits] = await sql`
      SELECT
        COUNT(*) FILTER (WHERE sender_hash = ${sender} AND restaurant_id = ${restaurantId}
                           AND created_at > NOW() - INTERVAL '24 hours')::int AS "here",
        COUNT(*) FILTER (WHERE sender_hash = ${sender} AND created_at > NOW() - INTERVAL '1 hour')::int AS "lately"
      FROM reviews`;
    if (limits.here > 0) return reject("You already reviewed this place today. Come back tomorrow.", 429);
    if (limits.lately >= 5) return reject("That is a lot of reviews in an hour. Try again later.", 429);
    return reject("Someone has already posted those exact words here", 409);
  }

  return Response.json({ success: true, reviewId: review.id }, { status: 201 });
}
