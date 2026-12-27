export const TAGS = ["Food", "Service", "Price", "Wait time", "Cleanliness"] as const;
export const COMMENT_MIN = 10;

export type Review = {
  id: number;
  rating: number;
  comment: string;
  createdAt: string;
  reviewerName: string;
  dish: string | null;
  tags: string[];
  edited: boolean;
};

export type Restaurant = {
  id: number;
  name: string;
  cuisine: string;
  area: string;
  city: string;
  photoUrl: string | null;
  photoCredit: string | null;
  photoPage: string | null;
};

export type Stats = {
  averageRating: number | null;
  totalReviews: number;
  earlyDays: boolean; // too few reviews to lean on
  likedCount: number; // reviews of 4 or 5
};

export type RestaurantCard = Restaurant & Stats & {
  topDish: string | null;
  latestComment: string | null;
  latestName: string | null;
};

export type RestaurantPage = Restaurant &
  Stats & {
    recentRating: number | null; // last 30 days, only when it is worth comparing
    breakdown: { stars: number; count: number; percent: number }[];
    dishes: { dish: string; count: number }[];
    praised: { tag: string; count: number }[];
    criticised: { tag: string; count: number }[];
    latestReview: Review | null;
    reviews: Review[]; // every review except the latest, newest first
    listed: Review[]; // what the page shows: filtered and ordered as asked
  };

export const SORTS = { newest: "Newest", highest: "Highest", lowest: "Lowest" } as const;
export type Sort = keyof typeof SORTS;

export const ORDERS = { best: "Top rated", busy: "Most reviewed", fresh: "Newly reviewed" } as const;
export type Order = keyof typeof ORDERS;

export type HeroPick = {
  id: number; name: string; area: string; city: string; photoUrl: string | null;
  averageRating: number; totalReviews: number; likedCount: number;
  dish: string; comment: string; reviewerName: string;
};
