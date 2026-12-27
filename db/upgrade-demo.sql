-- Invented places and reviews for the demo. The site footer says so.
ALTER TABLE restaurants ADD COLUMN IF NOT EXISTS is_fictional BOOLEAN NOT NULL DEFAULT FALSE;

INSERT INTO restaurants (name, cuisine, area, city, is_fictional, photo_url, photo_credit, photo_page)
SELECT 'Tawa & Tamarind', 'North Indian', 'Sector 35', 'Chandigarh', TRUE,
  'https://images.unsplash.com/photo-1631452180539-96aca7d48617?w=1200&q=75&auto=format&fit=crop', '@mekalluakella on Unsplash', 'https://unsplash.com/@mekalluakella'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Tawa & Tamarind');

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, v.who, NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (5, 'Sunday lunch with the folks. Dad, who has complained about every restaurant since 1998, asked for a second bowl of dal. I have never seen this.', 'Dal makhani'::text, ARRAY['Food', 'Service']::text[], 'Harleen'::text, INTERVAL '2 days 2 hours'),
  (4, 'Listen. The paneer was SOFT. Not swimming in cream, not rubbery. Twenty minutes for a table and I''d do forty.', 'Paneer butter masala'::text, ARRAY['Food', 'Wait time']::text[], NULL::text, INTERVAL '9 days 9 hours'),
  (3, 'Food adequate. Portions modest for the price. Naan, however, excellent.', 'Garlic naan'::text, ARRAY['Price']::text[], 'Rohit'::text, INTERVAL '18 days 7 hours')
) AS v(rating, comment, dish, tags, who, age)
WHERE r.name = 'Tawa & Tamarind' AND r.is_fictional
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);

INSERT INTO restaurants (name, cuisine, area, city, is_fictional, photo_url, photo_credit, photo_page)
SELECT 'Two Folds Wrap Co.', 'Wraps, Rolls', 'Sector 10', 'Chandigarh', TRUE,
  'https://images.unsplash.com/photo-1711488735428-27c6757beb5c?w=1200&q=75&auto=format&fit=crop', '@gabyaziz on Unsplash', 'https://unsplash.com/@gabyaziz'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Two Folds Wrap Co.');

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, v.who, NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (4, 'between classes, grabbed one. stuffed properly, nothing fell on my shirt. huge win', 'Egg bhurji wrap'::text, ARRAY['Food', 'Price']::text[], 'Ananya'::text, INTERVAL '1 days 1 hours'),
  (5, 'The green chutney. I would like it in a jar. I would like to take it home. Please sell me the jar.', 'Paneer wrap'::text, ARRAY['Food']::text[], NULL::text, INTERVAL '6 days 6 hours'),
  (2, 'Ordered 8:00, received 8:45, lukewarm. Staff said they were short-handed. I sympathise, but my wrap did not.', NULL::text, ARRAY['Wait time', 'Service']::text[], 'Karan'::text, INTERVAL '13 days 2 hours')
) AS v(rating, comment, dish, tags, who, age)
WHERE r.name = 'Two Folds Wrap Co.' AND r.is_fictional
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);

INSERT INTO restaurants (name, cuisine, area, city, is_fictional, photo_url, photo_credit, photo_page)
SELECT 'Meetha Junction', 'Sweets, Chaat', 'Sector 15', 'Chandigarh', TRUE,
  'https://images.unsplash.com/photo-1638537692554-b858e3e24633?w=1200&q=75&auto=format&fit=crop', '@vdphotography on Unsplash', 'https://unsplash.com/@vdphotography'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Meetha Junction');

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, v.who, NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (4, 'Beta, the barfi is not too sweet. That is how you know they are not hiding old milk behind sugar.', 'Dry fruit barfi'::text, ARRAY['Food']::text[], NULL::text, INTERVAL '3 days 3 hours'),
  (4, 'Very clean counter. Uncle ji lets you taste before buying, which is dangerous for my wallet 😅', 'Kaju barfi'::text, ARRAY['Service', 'Cleanliness']::text[], 'Simran'::text, INTERVAL '11 days 0 hours')
) AS v(rating, comment, dish, tags, who, age)
WHERE r.name = 'Meetha Junction' AND r.is_fictional
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);

INSERT INTO restaurants (name, cuisine, area, city, is_fictional, photo_url, photo_credit, photo_page)
SELECT 'Purani Sigdi', 'Kebabs, Mughlai', 'Hauz Khas', 'Delhi', TRUE,
  'https://images.unsplash.com/photo-1532636875304-0c89119d9b4d?w=1200&q=75&auto=format&fit=crop', '@suadkamardeen on Unsplash', 'https://unsplash.com/@suadkamardeen'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Purani Sigdi');

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, v.who, NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (5, 'Smoke, char, juice. We ordered the second plate without speaking. Just eye contact.', 'Seekh kebab'::text, ARRAY['Food']::text[], 'Imran'::text, INTERVAL '2 days 2 hours'),
  (4, 'Great kebabs, matchbox-sized room. Go at 7, not 9. You''re welcome.', 'Seekh kebab'::text, ARRAY['Food', 'Wait time']::text[], NULL::text, INTERVAL '7 days 7 hours'),
  (2, 'Two wrong plates before the right one. The right one was very good, which is the annoying part.', NULL::text, ARRAY['Service']::text[], 'Neha'::text, INTERVAL '15 days 4 hours'),
  (4, 'Paid less than I expected for this part of town. Checked the bill twice.', 'Mutton kebab'::text, ARRAY['Price']::text[], NULL::text, INTERVAL '24 days 2 hours')
) AS v(rating, comment, dish, tags, who, age)
WHERE r.name = 'Purani Sigdi' AND r.is_fictional
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);

INSERT INTO restaurants (name, cuisine, area, city, is_fictional, photo_url, photo_credit, photo_page)
SELECT 'Chulha Lane', 'North Indian', 'Rajouri Garden', 'Delhi', TRUE,
  'https://images.unsplash.com/photo-1644364935906-792b2245a2c0?w=1200&q=75&auto=format&fit=crop', '@vitalymazur on Unsplash', 'https://unsplash.com/@vitalymazur'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Chulha Lane');

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, v.who, NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (3, 'Solid. Not a place I''d write home about, though apparently I''m writing about it here.', 'Kebab platter'::text, ARRAY['Food']::text[], 'Priya'::text, INTERVAL '4 days 4 hours'),
  (4, 'Took eight people from office, including the one who ''doesn''t eat anything''. Zero drama.', 'Kebab platter'::text, ARRAY['Service']::text[], NULL::text, INTERVAL '12 days 1 hours')
) AS v(rating, comment, dish, tags, who, age)
WHERE r.name = 'Chulha Lane' AND r.is_fictional
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);

INSERT INTO restaurants (name, cuisine, area, city, is_fictional, photo_url, photo_credit, photo_page)
SELECT 'Dilli Dosa Ghar', 'South Indian', 'Karol Bagh', 'Delhi', TRUE,
  'https://images.unsplash.com/photo-1743615467204-8fdaa85ff2db?w=1200&q=75&auto=format&fit=crop', '@zoshuacolah on Unsplash', 'https://unsplash.com/@zoshuacolah'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Dilli Dosa Ghar');

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, v.who, NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (5, 'Crisp to the very edge!!! And they refill sambar before you ask. I nearly cried.', 'Plain dosa'::text, ARRAY['Food', 'Service']::text[], 'Meera'::text, INTERVAL '1 days 1 hours'),
  (4, 'Student budget approved. Full stomach, coins left over. Somebody please wipe table 3 though.', 'Masala dosa'::text, ARRAY['Price', 'Cleanliness']::text[], NULL::text, INTERVAL '10 days 10 hours'),
  (5, 'I walk at six. I eat here at seven. I have undone the walk every day since March and regret nothing.', 'Masala dosa'::text, ARRAY['Food']::text[], 'Suresh'::text, INTERVAL '20 days 9 hours')
) AS v(rating, comment, dish, tags, who, age)
WHERE r.name = 'Dilli Dosa Ghar' AND r.is_fictional
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);

INSERT INTO restaurants (name, cuisine, area, city, is_fictional, photo_url, photo_credit, photo_page)
SELECT 'Saffron Lantern', 'Biryani', 'Powai', 'Mumbai', TRUE,
  'https://images.unsplash.com/photo-1633945274309-2c16c9682a8c?w=1200&q=75&auto=format&fit=crop', '@shouravsheikh on Unsplash', 'https://unsplash.com/@shouravsheikh'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Saffron Lantern');

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, v.who, NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (5, 'The potato. Nobody talks about the potato. Soft, golden, soaked through with masala. Ten out of ten, for the potato.', 'Mutton biryani'::text, ARRAY['Food']::text[], 'Farhan'::text, INTERVAL '2 days 2 hours'),
  (4, 'Gym-friendly by biryani standards: not oily, didn''t need a nap after. Raita on the thin side.', 'Chicken biryani'::text, ARRAY['Food']::text[], NULL::text, INTERVAL '8 days 8 hours'),
  (3, 'I have been coming here two years and I must report, with sorrow, that the portion has shrunk.', 'Chicken biryani'::text, ARRAY['Price']::text[], 'Tanvi'::text, INTERVAL '16 days 5 hours')
) AS v(rating, comment, dish, tags, who, age)
WHERE r.name = 'Saffron Lantern' AND r.is_fictional
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);

INSERT INTO restaurants (name, cuisine, area, city, is_fictional, photo_url, photo_credit, photo_page)
SELECT 'Handi by the Sea', 'Biryani, Coastal', 'Versova', 'Mumbai', TRUE,
  'https://images.unsplash.com/photo-1752673508949-f4aeeaef75f0?w=1200&q=75&auto=format&fit=crop', '@anoofc on Unsplash', 'https://unsplash.com/@anoofc'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Handi by the Sea');

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, v.who, NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (4, 'Arrives sealed in the clay pot and you break it open at the table. My kids now expect this from every dinner.', 'Handi biryani'::text, ARRAY['Food']::text[], 'Joel'::text, INTERVAL '3 days 3 hours'),
  (2, 'Fifty-five minutes on a Saturday. I counted. A simple ''it''ll be a while'' would have saved the evening.', NULL::text, ARRAY['Wait time', 'Service']::text[], NULL::text, INTERVAL '9 days 9 hours'),
  (4, 'Spicy!! The good kind. Keep water close and pride closer.', 'Handi biryani'::text, ARRAY['Food']::text[], 'Sneha'::text, INTERVAL '19 days 8 hours')
) AS v(rating, comment, dish, tags, who, age)
WHERE r.name = 'Handi by the Sea' AND r.is_fictional
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);

INSERT INTO restaurants (name, cuisine, area, city, is_fictional, photo_url, photo_credit, photo_page)
SELECT 'Midnight Degh', 'Biryani, Late night', 'Andheri West', 'Mumbai', TRUE,
  'https://images.unsplash.com/photo-1676436293945-a613dde9c3b6?w=1200&q=75&auto=format&fit=crop', '@4framesphotography on Unsplash', 'https://unsplash.com/@4framesphotography'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Midnight Degh');

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, v.who, NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (4, '1am, just off shift, still tasted fresh. You people are doing important work.', 'Dum biryani'::text, ARRAY['Food']::text[], 'Aditya'::text, INTERVAL '1 days 1 hours'),
  (3, 'Biryani good. Box leaked. Bag now smells of biryani. Not fully upset about this.', 'Dum biryani'::text, ARRAY['Cleanliness']::text[], NULL::text, INTERVAL '14 days 3 hours')
) AS v(rating, comment, dish, tags, who, age)
WHERE r.name = 'Midnight Degh' AND r.is_fictional
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);

INSERT INTO restaurants (name, cuisine, area, city, is_fictional, photo_url, photo_credit, photo_page)
SELECT 'Leaf & Ladle', 'South Indian, Breakfast', 'Jayanagar', 'Bengaluru', TRUE,
  'https://images.unsplash.com/photo-1741376509166-cbd74b608f5a?w=1200&q=75&auto=format&fit=crop', '@mayurroxanphotography on Unsplash', 'https://unsplash.com/@mayurroxanphotography'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Leaf & Ladle');

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, v.who, NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (5, 'Idlis like little clouds, filter coffee like a warm hug. Third visit this week. Send help.', 'Idli'::text, ARRAY['Food']::text[], 'Lakshmi'::text, INTERVAL '1 days 1 hours'),
  (4, 'Chutneys 10/10. Parking 2/10. Come by auto.', 'Idli'::text, ARRAY['Food']::text[], NULL::text, INTERVAL '6 days 6 hours'),
  (5, 'Full house and we were still served in ten minutes. Whoever runs that kitchen should run the traffic department.', 'Filter coffee'::text, ARRAY['Service', 'Wait time']::text[], 'Vikram'::text, INTERVAL '13 days 2 hours')
) AS v(rating, comment, dish, tags, who, age)
WHERE r.name = 'Leaf & Ladle' AND r.is_fictional
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);

INSERT INTO restaurants (name, cuisine, area, city, is_fictional, photo_url, photo_credit, photo_page)
SELECT 'Banana Leaf Club', 'South Indian, Tiffin', 'Koramangala', 'Bengaluru', TRUE,
  'https://images.unsplash.com/photo-1741376509109-e9edd6f24f5f?w=1200&q=75&auto=format&fit=crop', '@mayurroxanphotography on Unsplash', 'https://unsplash.com/@mayurroxanphotography'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Banana Leaf Club');

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, v.who, NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (4, 'Brought my Delhi friends. They stopped arguing about chole bhature for a full ten minutes. Historic.', 'Idli platter'::text, ARRAY['Food']::text[], 'Deepa'::text, INTERVAL '4 days 4 hours'),
  (3, 'Pleasant and clean, though a touch dear for tiffin. My old canteen charged half, and also had ants, so.', 'Idli platter'::text, ARRAY['Price', 'Cleanliness']::text[], NULL::text, INTERVAL '11 days 0 hours')
) AS v(rating, comment, dish, tags, who, age)
WHERE r.name = 'Banana Leaf Club' AND r.is_fictional
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);

INSERT INTO restaurants (name, cuisine, area, city, is_fictional, photo_url, photo_credit, photo_page)
SELECT 'Kaapi Corner 9', 'Tiffin, Coffee', 'HSR Layout', 'Bengaluru', TRUE,
  'https://images.unsplash.com/photo-1743517894265-c86ab035adef?w=1200&q=75&auto=format&fit=crop', '@zoshuacolah on Unsplash', 'https://unsplash.com/@zoshuacolah'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Kaapi Corner 9');

INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, v.who, NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  (4, 'Laptop, ghee dosa, window seat with a plug point. Shipped two bugs. Will return.', 'Ghee dosa'::text, ARRAY['Food']::text[], 'Nikhil'::text, INTERVAL '2 days 2 hours'),
  (2, 'soggy in the middle, everyone looked too busy to notice. might try again on a weekday', NULL::text, ARRAY['Food', 'Service']::text[], NULL::text, INTERVAL '8 days 8 hours'),
  (5, 'They remembered my order on visit two. I moved here alone last month, so that meant more than they''d know.', 'Ghee dosa'::text, ARRAY['Service']::text[], 'Asha'::text, INTERVAL '17 days 6 hours')
) AS v(rating, comment, dish, tags, who, age)
WHERE r.name = 'Kaapi Corner 9' AND r.is_fictional
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);
