import { db, isId } from "@/lib/db";
import { senderHash } from "@/lib/sender";
import { COMMENT_MIN, TAGS } from "@/lib/types";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function reject(error: string, status = 400) {
  return Response.json({ error }, { status });
}

// The same rules for a new review and an edited one. Returns what is wrong, or null.
function problem({ rating, comment, name, dish, tags }: Record<string, unknown>): string | null {
  if (!Number.isInteger(rating) || (rating as number) < 1 || (rating as number) > 5) {
    return ("Rating must be a whole number from 1 to 5");
  }
  if (typeof comment !== "string" || comment.trim() === "") return ("Comment cannot be empty");
  const text = (comment as string).trim();
  if (text.length < COMMENT_MIN) return (`Say a little more, at least ${COMMENT_MIN} characters`);
  if (text.length > 1000) return ("Comment must be 1,000 characters or fewer");
  if (typeof name !== "string" || name.trim().length > 40) return ("Name must be 40 characters or fewer");
  if (typeof dish !== "string" || dish.trim().length > 40) return ("Dish must be 40 characters or fewer");
  if (!Array.isArray(tags) || !tags.every((t) => (TAGS as readonly string[]).includes(t))) {
    return ("Unknown tag");
  }
  // The database cannot store the NUL character; without this it answers 500.
  if ([text, name, dish].some((value) => value.includes("\u0000"))) return ("Text contains a character we cannot save");
  return null;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return reject("Request body must be JSON");

  const { restaurantId, rating, comment, name = "", dish = "", tags = [], requestId = null } = body;
  const wrong = problem({ rating, comment, name, dish, tags });
  if (wrong) return reject(wrong);
  const text = comment.trim();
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

// Editing needs the random key the writer's page made when posting. It is never
// sent to readers, and the page forgets it on refresh.
export async function PATCH(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return reject("Request body must be JSON");

  const { reviewId, requestId, rating, comment, name = "", dish = "", tags = [] } = body;
  const wrong = problem({ rating, comment, name, dish, tags });
  if (wrong) return reject(wrong);
  if (!isId(reviewId) || typeof requestId !== "string" || !UUID.test(requestId)) return reject("This review cannot be edited", 403);

  const text = comment.trim();
  const sql = db();
  const [mine] = await sql`
    SELECT restaurant_id FROM visible_reviews WHERE id = ${reviewId} AND request_id = ${requestId}`;
  if (!mine) return reject("This review cannot be edited", 403);
  const [copy] = await sql`
    SELECT 1 FROM reviews WHERE restaurant_id = ${mine.restaurant_id} AND LOWER(comment) = LOWER(${text}) AND id <> ${reviewId}`;
  if (copy) return reject("Someone has already posted those exact words here", 409);

  await sql`
    UPDATE reviews SET rating = ${rating}, comment = ${text}, reviewer_name = ${name.trim() || null},
      dish = ${dish.trim() || null}, tags = ${[...new Set(tags as string[])]}, edited_at = NOW()
    WHERE id = ${reviewId} AND request_id = ${requestId}`;
  return Response.json({ success: true, reviewId });
}
