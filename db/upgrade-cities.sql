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

-- Invented places for the demo, always labelled Sample.
INSERT INTO restaurants (name, cuisine, area, city, is_sample)
SELECT 'Sample Thali House', 'North Indian, Thali', 'Sector 22', 'Chandigarh', TRUE
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Sample Thali House');

UPDATE restaurants SET is_listed = TRUE, photo_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Chole_Bhature_2.jpg/960px-Chole_Bhature_2.jpg', photo_credit = 'Gannu03, CC BY-SA 4.0', photo_page = 'https://commons.wikimedia.org/wiki/File:Chole_Bhature_2.jpg'
WHERE name = 'Sample Thali House';

INSERT INTO restaurants (name, cuisine, area, city, is_sample)
SELECT 'Sample Dosa Stop', 'South Indian, Dosa', 'Sector 17', 'Chandigarh', TRUE
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Sample Dosa Stop');

UPDATE restaurants SET is_listed = TRUE, photo_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Masala_Dosa_and_Vada.jpg/960px-Masala_Dosa_and_Vada.jpg', photo_credit = 'Gannu03, CC BY-SA 4.0', photo_page = 'https://commons.wikimedia.org/wiki/File:Masala_Dosa_and_Vada.jpg'
WHERE name = 'Sample Dosa Stop';

INSERT INTO restaurants (name, cuisine, area, city, is_sample)
SELECT 'Sample Chaat Corner', 'Chaat, Street food', 'Lajpat Nagar', 'Delhi', TRUE
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Sample Chaat Corner');

UPDATE restaurants SET is_listed = TRUE, photo_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Chole_Bhature_2.jpg/960px-Chole_Bhature_2.jpg', photo_credit = 'Gannu03, CC BY-SA 4.0', photo_page = 'https://commons.wikimedia.org/wiki/File:Chole_Bhature_2.jpg'
WHERE name = 'Sample Chaat Corner';

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, 'Sample', NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (5, 'Crisp golgappas and the water had real bite.', 'Golgappa', ARRAY['Food', 'Price']::text[], INTERVAL '2 days'),
  (4, 'Great aloo tikki, though we queued a while.', 'Aloo tikki', ARRAY['Food']::text[], INTERVAL '6 days'),
  (2, 'Too crowded to sit and the table was sticky.', NULL, ARRAY['Cleanliness', 'Wait time']::text[], INTERVAL '12 days')
) AS v(rating, comment, dish, tags, age)
WHERE r.name = 'Sample Chaat Corner' AND r.is_sample
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);

INSERT INTO restaurants (name, cuisine, area, city, is_sample)
SELECT 'Sample Biryani Room', 'Biryani, Kebabs', 'Bandra West', 'Mumbai', TRUE
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Sample Biryani Room');

UPDATE restaurants SET is_listed = TRUE, photo_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/A_Biryani.jpg/960px-A_Biryani.jpg', photo_credit = 'Oleg Yunakov, CC BY-SA 4.0', photo_page = 'https://commons.wikimedia.org/wiki/File:A_Biryani.jpg'
WHERE name = 'Sample Biryani Room';

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, 'Sample', NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (5, 'Fragrant rice and tender meat, worth the price.', 'Mutton biryani', ARRAY['Food', 'Price']::text[], INTERVAL '1 days'),
  (4, 'Generous portion, friendly people at the counter.', 'Chicken biryani', ARRAY['Service', 'Food']::text[], INTERVAL '5 days'),
  (3, 'Good flavour but it took forty minutes.', NULL, ARRAY['Wait time']::text[], INTERVAL '10 days')
) AS v(rating, comment, dish, tags, age)
WHERE r.name = 'Sample Biryani Room' AND r.is_sample
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);

INSERT INTO restaurants (name, cuisine, area, city, is_sample)
SELECT 'Sample Tiffin Corner', 'South Indian, Breakfast', 'Indiranagar', 'Bengaluru', TRUE
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Sample Tiffin Corner');

UPDATE restaurants SET is_listed = TRUE, photo_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Masala_Dosa_and_Vada.jpg/960px-Masala_Dosa_and_Vada.jpg', photo_credit = 'Gannu03, CC BY-SA 4.0', photo_page = 'https://commons.wikimedia.org/wiki/File:Masala_Dosa_and_Vada.jpg'
WHERE name = 'Sample Tiffin Corner';

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, 'Sample', NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (5, 'Soft idlis and the filter coffee was excellent.', 'Idli', ARRAY['Food', 'Service']::text[], INTERVAL '3 days'),
  (4, 'Quick breakfast, fair prices.', 'Masala dosa', ARRAY['Price']::text[], INTERVAL '8 days'),
  (4, 'Loved the chutneys, seating is tight.', 'Masala dosa', ARRAY['Food']::text[], INTERVAL '15 days')
) AS v(rating, comment, dish, tags, age)
WHERE r.name = 'Sample Tiffin Corner' AND r.is_sample
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);

