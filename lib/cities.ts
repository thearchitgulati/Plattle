// The cities we cover. Coordinates are only for finding the nearest one inside the visitor's browser.
export const CENTRES: Record<string, [number, number]> = {
  Bengaluru: [12.97, 77.59], Chandigarh: [30.73, 76.78], Delhi: [28.61, 77.21], Mumbai: [19.08, 72.88],
};

// Names our host may report that belong to a city we cover.
export const ALIASES: Record<string, string> = {
  bangalore: "Bengaluru", "new delhi": "Delhi", gurugram: "Delhi", gurgaon: "Delhi", noida: "Delhi",
  mohali: "Chandigarh", panchkula: "Chandigarh", "navi mumbai": "Mumbai", thane: "Mumbai",
};

export const CITY_COOKIE = "zomato-lite-city";
