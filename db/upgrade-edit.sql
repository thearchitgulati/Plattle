-- Additions only, safe to run more than once.
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS edited_at TIMESTAMPTZ;

-- Rebuilt so the view picks up the new column.
CREATE OR REPLACE VIEW visible_reviews AS
SELECT * FROM reviews r
WHERE (SELECT COUNT(DISTINCT sender_hash) FROM reports p WHERE p.review_id = r.id) < 3;
