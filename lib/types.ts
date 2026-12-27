export type Review = {
  id: number;
  rating: number;
  comment: string;
  createdAt: string;
  reviewerName: string;
};

export type Restaurant = {
  id: number;
  name: string;
  cuisine: string;
  area: string;
  art: string;
  isSample: boolean;
};

export type Stats = {
  averageRating: number | null;
  totalReviews: number;
  starPercent: number; // width of the filled stars
};

export type RestaurantCard = Restaurant & Stats & { latestComment: string | null; latestName: string | null };

export type RestaurantPage = Restaurant &
  Stats & {
    breakdown: { stars: number; count: number; percent: number }[];
    latestReview: Review | null;
    reviews: Review[]; // every review except the latest, newest first
    sorted: Review[]; // every review, in the order asked for
  };

export const SORTS = { newest: "Newest first", highest: "Highest rated", lowest: "Lowest rated" } as const;
export type Sort = keyof typeof SORTS;
