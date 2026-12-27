-- Additions only, safe to run more than once.
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS dish TEXT;
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS tags TEXT[] NOT NULL DEFAULT '{}';
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS sender_hash TEXT;
ALTER TABLE reports ADD COLUMN IF NOT EXISTS sender_hash TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS one_report_per_sender ON reports (review_id, sender_hash);

-- Hidden is computed from the reports, never stored.
CREATE OR REPLACE VIEW visible_reviews AS
SELECT * FROM reviews r
WHERE (SELECT COUNT(DISTINCT sender_hash) FROM reports p WHERE p.review_id = r.id) < 3;
