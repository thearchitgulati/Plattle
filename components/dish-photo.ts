// A place has one photo, which may show another dish. The dish of the day gets a picture of that dish.
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?w=1200&q=75&auto=format&fit=crop`;

// First match wins, so the particular names come before the general ones.
const DISHES: [RegExp, string][] = [
  [/coffee/i, "1758387941825-a6ecaec9c14d"],
  [/plain dosa/i, "1743615467204-8fdaa85ff2db"],
  [/dosa/i, "1668236543090-82eba5ee5976"],
  [/idli/i, "1741376509109-e9edd6f24f5f"],
  [/handi biryani/i, "1752673508949-f4aeeaef75f0"],
  [/dum biryani/i, "1676436293945-a613dde9c3b6"],
  [/biryani/i, "1633945274309-2c16c9682a8c"],
  [/kebab platter/i, "1630585577431-03c64600308a"],
  [/kebab/i, "1532636875304-0c89119d9b4d"],
  [/paneer butter/i, "1631452180539-96aca7d48617"],
  [/wrap/i, "1711488735428-27c6757beb5c"],
  [/barfi/i, "1638537692554-b858e3e24633"],
  [/jalebi/i, "1778448806852-db6a837fa98f"],
];

export function dishPhoto(dish: string, placePhoto: string | null) {
  const match = DISHES.find(([name]) => name.test(dish));
  return match ? unsplash(match[1]) : placePhoto;
}
