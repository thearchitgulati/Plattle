-- Additions only, safe to run more than once. Nothing is removed or rewritten.
ALTER TABLE restaurants ADD COLUMN IF NOT EXISTS art TEXT NOT NULL DEFAULT 'burrito';
ALTER TABLE restaurants ADD COLUMN IF NOT EXISTS is_sample BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS reviewer_name TEXT;
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS request_id UUID UNIQUE;

CREATE TABLE IF NOT EXISTS reports (
  id         SERIAL PRIMARY KEY,
  review_id  INTEGER NOT NULL REFERENCES reviews(id),
  reason     TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO restaurants (name, cuisine, area, art, is_sample)
SELECT 'Sample Thali House', 'North Indian, Thali', 'Sector 22', 'thali', TRUE
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Sample Thali House');

INSERT INTO restaurants (name, cuisine, area, art, is_sample)
SELECT 'Sample Dosa Stop', 'South Indian, Dosa', 'Sector 17', 'dosa', TRUE
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Sample Dosa Stop');

INSERT INTO reviews (restaurant_id, rating, comment, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, 'Sample', NOW() - v.age
FROM restaurants r
JOIN (VALUES
  ('Sample Thali House', 5, 'Generous thali, the dal was the best part.', INTERVAL '3 days'),
  ('Sample Thali House', 3, 'Tasty, but the rotis arrived cold.',          INTERVAL '9 days'),
  ('Sample Dosa Stop',   4, 'Crisp dosa and quick service.',              INTERVAL '4 days'),
  ('Sample Dosa Stop',   2, 'Chutney was bland today.',                   INTERVAL '11 days')
) AS v(name, rating, comment, age) ON v.name = r.name
WHERE NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);
