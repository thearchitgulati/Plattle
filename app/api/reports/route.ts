import { db, isId } from "@/lib/db";
import { senderHash } from "@/lib/sender";

const REASONS = ["Spam", "Offensive", "Not about this place", "Something else"];

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const { reviewId, reason } = body ?? {};
  const reject = (error: string) => Response.json({ error }, { status: 400 });

  if (!REASONS.includes(reason)) return reject("Pick a reason");

  const sql = db();
  const found = isId(reviewId) ? await sql`SELECT 1 FROM reviews WHERE id = ${reviewId}` : [];
  if (found.length === 0) return reject("That review does not exist");

  await sql`
    INSERT INTO reports (review_id, reason, sender_hash)
    VALUES (${reviewId}, ${reason}, ${senderHash(request)})
    ON CONFLICT (review_id, sender_hash) DO NOTHING`;
  return Response.json({ success: true }, { status: 201 });
}
