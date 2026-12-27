// The review this tab just posted. Kept in memory only, so a refresh forgets it.
export type MyReview = {
  reviewId: number;
  requestId: string; // the key that allows an edit
  restaurantId: number;
  rating: number;
  comment: string;
  name: string;
  dish: string;
  tags: string[];
};

let mine: MyReview | null = null;
let celebrate: number | null = null;

export function remember(review: MyReview) {
  mine = review;
  celebrate = review.reviewId;
}
export const myReview = () => mine;
export const isFresh = (reviewId: number) => celebrate === reviewId;
export const celebrated = () => {
  celebrate = null;
};
