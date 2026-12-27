// Every number and every ordering in the app is worked out here.
import { db, isId } from "./db";
import type { RestaurantCard, RestaurantPage, Review, Sort } from "./types";

export async function listRestaurants() {
  const rows = await db()`
    SELECT r.id, r.name, r.cuisine, r.area, r.art, r.is_sample AS "isSample",
           s."averageRating", s."totalReviews", s."starPercent",
           l.comment AS "latestComment", COALESCE(l.reviewer_name, 'Guest') AS "latestName"
    FROM restaurants r
    CROSS JOIN LATERAL (
      SELECT ROUND(AVG(rating), 1)::float AS "averageRating",
             COUNT(*)::int AS "totalReviews",
             COALESCE(ROUND(AVG(rating) * 20), 0)::int AS "starPercent"
      FROM reviews WHERE restaurant_id = r.id
    ) s
    LEFT JOIN LATERAL (
      SELECT comment, reviewer_name FROM reviews
      WHERE restaurant_id = r.id ORDER BY created_at DESC, id DESC LIMIT 1
    ) l ON TRUE
    ORDER BY r.id`;
  return rows as RestaurantCard[];
}

export async function getRestaurant(id: number, sort: Sort = "newest"): Promise<RestaurantPage | null> {
  if (!isId(id)) return null;
  const sql = db();

  const [restaurant] = await sql`
    SELECT id, name, cuisine, area, art, is_sample AS "isSample" FROM restaurants WHERE id = ${id}`;
  if (!restaurant) return null;

  const [[stats], breakdown, rows] = await Promise.all([
    sql`
      SELECT ROUND(AVG(rating), 1)::float AS "averageRating",
             COUNT(*)::int AS "totalReviews",
             COALESCE(ROUND(AVG(rating) * 20), 0)::int AS "starPercent"
      FROM reviews WHERE restaurant_id = ${id}`,
    sql`
      SELECT s.stars, COUNT(r.id)::int AS count,
             COALESCE(ROUND(100.0 * COUNT(r.id) / NULLIF(SUM(COUNT(r.id)) OVER (), 0)), 0)::int AS percent
      FROM generate_series(1, 5) AS s(stars)
      LEFT JOIN reviews r ON r.rating = s.stars AND r.restaurant_id = ${id}
      GROUP BY s.stars ORDER BY s.stars DESC`,
    sql`
      SELECT id, rating, comment, created_at AS "createdAt",
             COALESCE(reviewer_name, 'Guest') AS "reviewerName"
      FROM reviews WHERE restaurant_id = ${id}
      ORDER BY
        CASE WHEN ${sort} = 'highest' THEN rating END DESC,
        CASE WHEN ${sort} = 'lowest' THEN rating END ASC,
        created_at DESC, id DESC`,
  ]);

  const sorted = rows as Review[];
  const newestFirst = [...sorted].sort(
    (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt) || b.id - a.id,
  );
  const [latestReview = null, ...reviews] = newestFirst;

  return {
    ...(restaurant as Pick<RestaurantPage, "id" | "name" | "cuisine" | "area" | "art" | "isSample">),
    ...(stats as Pick<RestaurantPage, "averageRating" | "totalReviews" | "starPercent">),
    breakdown: breakdown as RestaurantPage["breakdown"],
    latestReview,
    reviews,
    sorted,
  };
}
