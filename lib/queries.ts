// Every number, ranking and ordering in the app is worked out here.
import { db, isId } from "./db";
import type { HeroPick, Order, RestaurantCard, RestaurantPage, Review, Sort } from "./types";

export async function listCities() {
  const rows = await db()`SELECT DISTINCT city FROM restaurants WHERE is_listed ORDER BY city`;
  return rows.map((r) => r.city as string);
}

export async function listRestaurants(order: Order = "best", city: string | null = null) {
  const rows = await db()`
    WITH overall AS (
      SELECT COALESCE(AVG(v.rating), 3) AS mean
      FROM visible_reviews v JOIN restaurants p ON p.id = v.restaurant_id AND p.is_listed
    )
    SELECT r.id, r.name, r.cuisine, r.area, r.city,
           r.photo_url AS "photoUrl", r.photo_credit AS "photoCredit", r.photo_page AS "photoPage",
           s."averageRating", s."totalReviews", s."likedCount", s."totalReviews" < 5 AS "earlyDays",
           d.dish AS "topDish",
           l.comment AS "latestComment", COALESCE(l.reviewer_name, 'Guest') AS "latestName"
    FROM restaurants r
    CROSS JOIN overall o
    CROSS JOIN LATERAL (
      SELECT ROUND(AVG(rating), 1)::float AS "averageRating",
             COUNT(*)::int AS "totalReviews",
             COUNT(*) FILTER (WHERE rating >= 4)::int AS "likedCount",
             COALESCE(SUM(rating), 0) AS total
      FROM visible_reviews WHERE restaurant_id = r.id
    ) s
    LEFT JOIN LATERAL (
      SELECT MIN(dish) AS dish FROM visible_reviews
      WHERE restaurant_id = r.id AND rating >= 4 AND dish IS NOT NULL
      GROUP BY LOWER(dish) ORDER BY COUNT(*) DESC, MAX(created_at) DESC LIMIT 1
    ) d ON TRUE
    LEFT JOIN LATERAL (
      SELECT comment, reviewer_name, created_at FROM visible_reviews
      WHERE restaurant_id = r.id ORDER BY created_at DESC, id DESC LIMIT 1
    ) l ON TRUE
    WHERE r.is_listed AND (${city}::text IS NULL OR r.city = ${city}::text)
    ORDER BY
      CASE WHEN ${order} = 'best' THEN (s.total + 5 * o.mean) / (s."totalReviews" + 5) END DESC,
      CASE WHEN ${order} = 'busy' THEN s."totalReviews" END DESC,
      CASE WHEN ${order} = 'fresh' THEN l.created_at END DESC NULLS LAST,
      r.id`;
  return rows as RestaurantCard[];
}

export async function getRestaurant(
  id: number,
  sort: Sort = "newest",
  stars: number | null = null,
): Promise<RestaurantPage | null> {
  if (!isId(id)) return null;
  const sql = db();

  const [restaurant] = await sql`
    SELECT r.id, r.name, r.cuisine, r.area, r.city,
           r.photo_url AS "photoUrl", r.photo_credit AS "photoCredit", r.photo_page AS "photoPage"
    FROM restaurants r WHERE r.id = ${id} AND r.is_listed`;
  if (!restaurant) return null;

  const [[stats], breakdown, dishes, tags, all, listed] = await Promise.all([
    sql`
      SELECT ROUND(AVG(rating), 1)::float AS "averageRating",
             COUNT(*)::int AS "totalReviews",
             COUNT(*) < 5 AS "earlyDays",
             COUNT(*) FILTER (WHERE rating >= 4)::int AS "likedCount",
             CASE WHEN COUNT(*) FILTER (WHERE created_at > NOW() - INTERVAL '30 days') >= 3
                   AND COUNT(*) FILTER (WHERE created_at <= NOW() - INTERVAL '30 days') > 0
                  THEN ROUND(AVG(rating) FILTER (WHERE created_at > NOW() - INTERVAL '30 days'), 1)::float
             END AS "recentRating"
      FROM visible_reviews WHERE restaurant_id = ${id}`,
    sql`
      SELECT s.stars, COUNT(r.id)::int AS count,
             COALESCE(ROUND(100.0 * COUNT(r.id) / NULLIF(SUM(COUNT(r.id)) OVER (), 0)), 0)::int AS percent
      FROM generate_series(1, 5) AS s(stars)
      LEFT JOIN visible_reviews r ON r.rating = s.stars AND r.restaurant_id = ${id}
      GROUP BY s.stars ORDER BY s.stars DESC`,
    sql`
      SELECT MIN(dish) AS dish, COUNT(*)::int AS count FROM visible_reviews
      WHERE restaurant_id = ${id} AND rating >= 4 AND dish IS NOT NULL
      GROUP BY LOWER(dish) ORDER BY count DESC, MAX(created_at) DESC LIMIT 3`,
    sql`
      SELECT t.tag, v.rating >= 4 AS good, COUNT(*)::int AS count
      FROM visible_reviews v CROSS JOIN LATERAL unnest(v.tags) AS t(tag)
      WHERE v.restaurant_id = ${id} AND v.rating <> 3
      GROUP BY t.tag, good ORDER BY count DESC, t.tag`,
    sql`
      SELECT id, rating, comment, created_at AS "createdAt", dish, tags, edited_at IS NOT NULL AS edited,
             COALESCE(reviewer_name, 'Guest') AS "reviewerName"
      FROM visible_reviews WHERE restaurant_id = ${id}
      ORDER BY created_at DESC, id DESC`,
    sql`
      SELECT id, rating, comment, created_at AS "createdAt", dish, tags, edited_at IS NOT NULL AS edited,
             COALESCE(reviewer_name, 'Guest') AS "reviewerName"
      FROM visible_reviews
      WHERE restaurant_id = ${id} AND (${stars}::int IS NULL OR rating = ${stars}::int)
      ORDER BY
        CASE WHEN ${sort} = 'highest' THEN rating END DESC,
        CASE WHEN ${sort} = 'lowest' THEN rating END ASC,
        created_at DESC, id DESC`,
  ]);

  const [latestReview = null, ...reviews] = all as Review[];
  const tagged = tags as { tag: string; good: boolean; count: number }[];
  const pick = (good: boolean) => tagged.filter((t) => t.good === good).map(({ tag, count }) => ({ tag, count }));

  return {
    ...(restaurant as Pick<RestaurantPage, "id" | "name" | "cuisine" | "area" | "city" | "photoUrl" | "photoCredit" | "photoPage">),
    ...(stats as Pick<RestaurantPage, "averageRating" | "totalReviews" | "earlyDays" | "likedCount" | "recentRating">),
    breakdown: breakdown as RestaurantPage["breakdown"],
    dishes: dishes as RestaurantPage["dishes"],
    praised: pick(true),
    criticised: pick(false),
    latestReview,
    reviews,
    listed: listed as Review[],
  };
}

// Real totals for the home hero, plus a shuffled handful of well-liked places for the order printer.
export async function getHero(city: string | null = null) {
  const sql = db();
  const [[totals], picks] = await Promise.all([
    sql`
      SELECT COUNT(DISTINCT r.id)::int AS places, COUNT(DISTINCT r.city)::int AS cities, COUNT(v.id)::int AS reviews
      FROM restaurants r LEFT JOIN visible_reviews v ON v.restaurant_id = r.id
      WHERE r.is_listed AND (${city}::text IS NULL OR r.city = ${city}::text)`,
    sql`
      SELECT r.id, r.name, r.area, r.city, r.photo_url AS "photoUrl",
             s.average AS "averageRating", s.total AS "totalReviews", s.liked AS "likedCount",
             d.dish, q.comment, COALESCE(q.reviewer_name, 'Guest') AS "reviewerName"
      FROM restaurants r
      CROSS JOIN LATERAL (
        SELECT ROUND(AVG(rating), 1)::float AS average, COUNT(*)::int AS total,
               COUNT(*) FILTER (WHERE rating >= 4)::int AS liked
        FROM visible_reviews WHERE restaurant_id = r.id
      ) s
      JOIN LATERAL (
        SELECT MIN(dish) AS dish FROM visible_reviews
        WHERE restaurant_id = r.id AND rating >= 4 AND dish IS NOT NULL
        GROUP BY LOWER(dish) ORDER BY COUNT(*) DESC, MAX(created_at) DESC LIMIT 1
      ) d ON TRUE
      JOIN LATERAL (
        SELECT comment, reviewer_name FROM visible_reviews
        WHERE restaurant_id = r.id AND rating >= 4 ORDER BY created_at DESC LIMIT 1
      ) q ON TRUE
      WHERE r.is_listed AND s.average >= 4 AND (${city}::text IS NULL OR r.city = ${city}::text)
      ORDER BY RANDOM() LIMIT 8`,
  ]);
  return { ...(totals as { places: number; cities: number; reviews: number }), picks: picks as HeroPick[] };
}
