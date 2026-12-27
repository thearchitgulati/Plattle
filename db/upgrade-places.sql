-- Additions only, safe to run more than once. 
ALTER TABLE restaurants ADD COLUMN IF NOT EXISTS photo_url TEXT;
ALTER TABLE restaurants ADD COLUMN IF NOT EXISTS photo_credit TEXT;
ALTER TABLE restaurants ADD COLUMN IF NOT EXISTS photo_page TEXT;
ALTER TABLE restaurants ADD COLUMN IF NOT EXISTS is_listed BOOLEAN NOT NULL DEFAULT TRUE;

-- Real places start with no reviews: nothing is ever written on their behalf.

INSERT INTO restaurants (name, cuisine, area)
SELECT 'Pal Dhaba', 'Punjabi, North Indian', 'Sector 28'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Pal Dhaba');

INSERT INTO restaurants (name, cuisine, area)
SELECT 'Gopal''s', 'Sweets, South Indian', 'Sector 8'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Gopal''s');

INSERT INTO restaurants (name, cuisine, area)
SELECT 'Sindhi Sweets', 'Sweets, North Indian', 'Sector 17'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = 'Sindhi Sweets');

UPDATE restaurants SET
  photo_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Burrito_%40_Los_Primos_%40_Annecy_%2841926581194%29.jpg/960px-Burrito_%40_Los_Primos_%40_Annecy_%2841926581194%29.jpg',
  photo_credit = 'Guilhem Vellut, CC BY 2.0',
  photo_page = 'https://commons.wikimedia.org/wiki/File:Burrito_%40_Los_Primos_%40_Annecy_%2841926581194%29.jpg'
WHERE name = 'Ludhiana Burrito';

UPDATE restaurants SET
  photo_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Butter_Chicken_with_Garlic_Naan.jpg/960px-Butter_Chicken_with_Garlic_Naan.jpg',
  photo_credit = 'Wikimedia Commons contributor, CC BY-SA 4.0',
  photo_page = 'https://commons.wikimedia.org/wiki/File:Butter_Chicken_with_Garlic_Naan.jpg'
WHERE name = 'Pal Dhaba';

UPDATE restaurants SET
  photo_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Masala_Dosa_and_Vada.jpg/960px-Masala_Dosa_and_Vada.jpg',
  photo_credit = 'Gannu03, CC BY-SA 4.0',
  photo_page = 'https://commons.wikimedia.org/wiki/File:Masala_Dosa_and_Vada.jpg'
WHERE name = 'Gopal''s';

UPDATE restaurants SET
  photo_url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Chole_Bhature_2.jpg/960px-Chole_Bhature_2.jpg',
  photo_credit = 'Gannu03, CC BY-SA 4.0',
  photo_page = 'https://commons.wikimedia.org/wiki/File:Chole_Bhature_2.jpg'
WHERE name = 'Sindhi Sweets';
