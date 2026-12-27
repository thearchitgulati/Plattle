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
