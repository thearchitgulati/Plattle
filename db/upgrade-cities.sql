-- Additions only, safe to run more than once.
ALTER TABLE restaurants ADD COLUMN IF NOT EXISTS city TEXT NOT NULL DEFAULT 'Chandigarh';

-- Real places: no reviews are ever written on their behalf.
INSERT INTO restaurants (name, cuisine, area, city, is_sample)
SELECT 'Karim''s', 'Mughlai', 'Jama Masjid', 'Delhi', FALSE
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Karim''s');

UPDATE restaurants SET is_listed = TRUE, photo_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Butter_Chicken_with_Garlic_Naan.jpg/960px-Butter_Chicken_with_Garlic_Naan.jpg', photo_credit = 'Wikimedia Commons contributor, CC BY-SA 4.0', photo_page = 'https://commons.wikimedia.org/wiki/File:Butter_Chicken_with_Garlic_Naan.jpg'
WHERE name = 'Karim''s';

INSERT INTO restaurants (name, cuisine, area, city, is_sample)
SELECT 'Saravana Bhavan', 'South Indian', 'Connaught Place', 'Delhi', FALSE
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Saravana Bhavan');

UPDATE restaurants SET is_listed = TRUE, photo_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Masala_Dosa_and_Vada.jpg/960px-Masala_Dosa_and_Vada.jpg', photo_credit = 'Gannu03, CC BY-SA 4.0', photo_page = 'https://commons.wikimedia.org/wiki/File:Masala_Dosa_and_Vada.jpg'
WHERE name = 'Saravana Bhavan';

INSERT INTO restaurants (name, cuisine, area, city, is_sample)
SELECT 'Britannia & Co.', 'Parsi', 'Ballard Estate', 'Mumbai', FALSE
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Britannia & Co.');

UPDATE restaurants SET is_listed = TRUE, photo_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/A_Biryani.jpg/960px-A_Biryani.jpg', photo_credit = 'Oleg Yunakov, CC BY-SA 4.0', photo_page = 'https://commons.wikimedia.org/wiki/File:A_Biryani.jpg'
WHERE name = 'Britannia & Co.';

INSERT INTO restaurants (name, cuisine, area, city, is_sample)
SELECT 'Cafe Madras', 'South Indian', 'Matunga', 'Mumbai', FALSE
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Cafe Madras');

UPDATE restaurants SET is_listed = TRUE, photo_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Masala_Dosa_and_Vada.jpg/960px-Masala_Dosa_and_Vada.jpg', photo_credit = 'Gannu03, CC BY-SA 4.0', photo_page = 'https://commons.wikimedia.org/wiki/File:Masala_Dosa_and_Vada.jpg'
WHERE name = 'Cafe Madras';

INSERT INTO restaurants (name, cuisine, area, city, is_sample)
SELECT 'Vidyarthi Bhavan', 'South Indian', 'Basavanagudi', 'Bengaluru', FALSE
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Vidyarthi Bhavan');

UPDATE restaurants SET is_listed = TRUE, photo_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Masala_Dosa_and_Vada.jpg/960px-Masala_Dosa_and_Vada.jpg', photo_credit = 'Gannu03, CC BY-SA 4.0', photo_page = 'https://commons.wikimedia.org/wiki/File:Masala_Dosa_and_Vada.jpg'
WHERE name = 'Vidyarthi Bhavan';

-- Invented places from earlier versions are taken off the site, not deleted.
UPDATE restaurants SET is_listed = FALSE WHERE is_sample;
