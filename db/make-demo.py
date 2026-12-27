# Writes db/upgrade-demo.sql: invented places with invented reviews. Never add real businesses here.
import pathlib
P = [
 ("Tawa & Tamarind","North Indian","Sector 35","Chandigarh","1631452180539-96aca7d48617","mekalluakella",[
  (5,"Sunday lunch with the folks. Dad, who has complained about every restaurant since 1998, asked for a second bowl of dal. I have never seen this.","Dal makhani",["Food","Service"],"Harleen",2),
  (4,"Listen. The paneer was SOFT. Not swimming in cream, not rubbery. Twenty minutes for a table and I'd do forty.","Paneer butter masala",["Food","Wait time"],None,9),
  (3,"Food adequate. Portions modest for the price. Naan, however, excellent.","Garlic naan",["Price"],"Rohit",18)]),
 ("Two Folds Wrap Co.","Wraps, Rolls","Sector 10","Chandigarh","1711488735428-27c6757beb5c","gabyaziz",[
  (4,"between classes, grabbed one. stuffed properly, nothing fell on my shirt. huge win","Egg bhurji wrap",["Food","Price"],"Ananya",1),
  (5,"The green chutney. I would like it in a jar. I would like to take it home. Please sell me the jar.","Paneer wrap",["Food"],None,6),
  (2,"Ordered 8:00, received 8:45, lukewarm. Staff said they were short-handed. I sympathise, but my wrap did not.",None,["Wait time","Service"],"Karan",13)]),
 ("Meetha Junction","Sweets, Chaat","Sector 15","Chandigarh","1638537692554-b858e3e24633","vdphotography",[
  (4,"Beta, the barfi is not too sweet. That is how you know they are not hiding old milk behind sugar.","Dry fruit barfi",["Food"],None,3),
  (4,"Very clean counter. Uncle ji lets you taste before buying, which is dangerous for my wallet 😅","Kaju barfi",["Service","Cleanliness"],"Simran",11)]),
 ("Purani Sigdi","Kebabs, Mughlai","Hauz Khas","Delhi","1532636875304-0c89119d9b4d","suadkamardeen",[
  (5,"Smoke, char, juice. We ordered the second plate without speaking. Just eye contact.","Seekh kebab",["Food"],"Imran",2),
  (4,"Great kebabs, matchbox-sized room. Go at 7, not 9. You're welcome.","Seekh kebab",["Food","Wait time"],None,7),
  (2,"Two wrong plates before the right one. The right one was very good, which is the annoying part.",None,["Service"],"Neha",15),
  (4,"Paid less than I expected for this part of town. Checked the bill twice.","Mutton kebab",["Price"],None,24)]),
 ("Chulha Lane","North Indian","Rajouri Garden","Delhi","1644364935906-792b2245a2c0","vitalymazur",[
  (3,"Solid. Not a place I'd write home about, though apparently I'm writing about it here.","Kebab platter",["Food"],"Priya",4),
  (4,"Took eight people from office, including the one who 'doesn't eat anything'. Zero drama.","Kebab platter",["Service"],None,12)]),
 ("Dilli Dosa Ghar","South Indian","Karol Bagh","Delhi","1743615467204-8fdaa85ff2db","zoshuacolah",[
  (5,"Crisp to the very edge!!! And they refill sambar before you ask. I nearly cried.","Plain dosa",["Food","Service"],"Meera",1),
  (4,"Student budget approved. Full stomach, coins left over. Somebody please wipe table 3 though.","Masala dosa",["Price","Cleanliness"],None,10),
  (5,"I walk at six. I eat here at seven. I have undone the walk every day since March and regret nothing.","Masala dosa",["Food"],"Suresh",20)]),
 ("Saffron Lantern","Biryani","Powai","Mumbai","1633945274309-2c16c9682a8c","shouravsheikh",[
  (5,"The potato. Nobody talks about the potato. Soft, golden, soaked through with masala. Ten out of ten, for the potato.","Mutton biryani",["Food"],"Farhan",2),
  (4,"Gym-friendly by biryani standards: not oily, didn't need a nap after. Raita on the thin side.","Chicken biryani",["Food"],None,8),
  (3,"I have been coming here two years and I must report, with sorrow, that the portion has shrunk.","Chicken biryani",["Price"],"Tanvi",16)]),
 ("Handi by the Sea","Biryani, Coastal","Versova","Mumbai","1752673508949-f4aeeaef75f0","anoofc",[
  (4,"Arrives sealed in the clay pot and you break it open at the table. My kids now expect this from every dinner.","Handi biryani",["Food"],"Joel",3),
  (2,"Fifty-five minutes on a Saturday. I counted. A simple 'it'll be a while' would have saved the evening.",None,["Wait time","Service"],None,9),
  (4,"Spicy!! The good kind. Keep water close and pride closer.","Handi biryani",["Food"],"Sneha",19)]),
 ("Midnight Degh","Biryani, Late night","Andheri West","Mumbai","1676436293945-a613dde9c3b6","4framesphotography",[
  (4,"1am, just off shift, still tasted fresh. You people are doing important work.","Dum biryani",["Food"],"Aditya",1),
  (3,"Biryani good. Box leaked. Bag now smells of biryani. Not fully upset about this.","Dum biryani",["Cleanliness"],None,14)]),
 ("Leaf & Ladle","South Indian, Breakfast","Jayanagar","Bengaluru","1741376509166-cbd74b608f5a","mayurroxanphotography",[
  (5,"Idlis like little clouds, filter coffee like a warm hug. Third visit this week. Send help.","Idli",["Food"],"Lakshmi",1),
  (4,"Chutneys 10/10. Parking 2/10. Come by auto.","Idli",["Food"],None,6),
  (5,"Full house and we were still served in ten minutes. Whoever runs that kitchen should run the traffic department.","Filter coffee",["Service","Wait time"],"Vikram",13)]),
 ("Banana Leaf Club","South Indian, Tiffin","Koramangala","Bengaluru","1741376509109-e9edd6f24f5f","mayurroxanphotography",[
  (4,"Brought my Delhi friends. They stopped arguing about chole bhature for a full ten minutes. Historic.","Idli platter",["Food"],"Deepa",4),
  (3,"Pleasant and clean, though a touch dear for tiffin. My old canteen charged half, and also had ants, so.","Idli platter",["Price","Cleanliness"],None,11)]),
 ("Kaapi Corner 9","Tiffin, Coffee","HSR Layout","Bengaluru","1743517894265-c86ab035adef","zoshuacolah",[
  (4,"Laptop, ghee dosa, window seat with a plug point. Shipped two bugs. Will return.","Ghee dosa",["Food"],"Nikhil",2),
  (2,"soggy in the middle, everyone looked too busy to notice. might try again on a weekday",None,["Food","Service"],None,8),
  (5,"They remembered my order on visit two. I moved here alone last month, so that meant more than they'd know.","Ghee dosa",["Service"],"Asha",17)]),
]
def q(s): return "NULL" if s is None else "'" + s.replace("'", "''") + "'"
out = ["-- Invented places and reviews for the demo. The site footer says so.",
       "ALTER TABLE restaurants ADD COLUMN IF NOT EXISTS is_fictional BOOLEAN NOT NULL DEFAULT FALSE;", ""]
for name, cuisine, area, city, photo, handle, reviews in P:
    out.append(f"""INSERT INTO restaurants (name, cuisine, area, city, is_fictional, photo_url, photo_credit, photo_page)
SELECT {q(name)}, {q(cuisine)}, {q(area)}, {q(city)}, TRUE,
  'https://images.unsplash.com/photo-{photo}?w=1200&q=75&auto=format&fit=crop', '@{handle} on Unsplash', 'https://unsplash.com/@{handle}'
WHERE NOT EXISTS (SELECT 1 FROM restaurants WHERE name = {q(name)});
""")
    rows = ",\n  ".join(f"({r}, {q(c)}, {q(d)}::text, ARRAY[{', '.join(q(t) for t in tags)}]::text[], {q(who)}::text, INTERVAL '{age} days {age % 11} hours')"
                        for r, c, d, tags, who, age in reviews)
    out.append(f"""INSERT INTO reviews (restaurant_id, rating, comment, dish, tags, reviewer_name, created_at)
SELECT r.id, v.rating, v.comment, v.dish, v.tags, v.who, NOW() - v.age
FROM restaurants r
CROSS JOIN (VALUES
  {rows}
) AS v(rating, comment, dish, tags, who, age)
WHERE r.name = {q(name)} AND r.is_fictional
  AND NOT EXISTS (SELECT 1 FROM reviews x WHERE x.restaurant_id = r.id);
""")
pathlib.Path("db/upgrade-demo.sql").write_text("\n".join(out))
print(len(P), "places,", sum(len(p[-1]) for p in P), "reviews")
