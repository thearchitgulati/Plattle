# Plattle

**Know what to order before you go.** A restaurant review app I designed, built and shipped end to end, as a product manager who also builds.

**Try it:** https://zomato-lite-three-tau.vercel.app

![Plattle home page](docs/home.png)

## The problem

A star rating tells you whether a place is good, not what to order when you get there. Plattle puts the dish first: short reviews from people who ate there, and a "Must try" pick on each place.

## A look inside

**The restaurant page:** the verdict first, then what to order, then how the score adds up.

![Restaurant page](docs/restaurant.png)

**Writing a review:** slide to rate, tap what it was about, say a line.

![Review page](docs/review.png)

## Product decisions

| Decision | Why |
| --- | --- |
| No account needed to review | Sign-up is the biggest hurdle to a first review |
| Rank by a weighted score, show the plain average | One 5-star review should not top the list |
| "2 of 3 liked it · early days" on cards | A few reviews should not look as certain as hundreds |
| "Must try" built from happy reviews | Answers what to order, not only where to go |
| Three different reporters hide a review | Moderation that works without a full-time moderator |
| One review per place per day, five per hour, no copied comments | Limits spam without adding sign-up |
| Location is used only on request and stays in the browser | Ask for no more data than the feature needs |
| Fictional sample places are labelled | The demo should never mislead anyone choosing where to eat |

The full thinking, including trade-offs and what changed along the way, is in the **[product requirements document](docs/product.md)**.

## How it works

```
Phone or laptop  →  Next.js pages and APIs (Vercel)  →  Postgres (Neon)
   displays            validates, ranks, computes         stores facts
```

| API | Purpose |
| --- | --- |
| `GET /api/restaurants/:id` | One restaurant with its computed score and reviews |
| `POST /api/reviews` | Post a review |
| `PATCH /api/reviews` | Edit your own review |
| `POST /api/reports` | Report a review |

## Technical work

- **Full stack:** Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS 4
- **Database:** Postgres with hand-written SQL, no ORM; scores, rankings and breakdowns are computed from reviews
- **Reliability:** a retried submission cannot create a duplicate review, and simultaneous posts cannot slip past the spam limits
- **Privacy:** no tracking cookies; network addresses are kept only as a keyed fingerprint
- **Experience:** built for phones first, with dark mode and a home-screen icon
- **Shipping:** deployed on Vercel from `main`

## About

A learning project by Archit Gulati. Some restaurants and reviews are fictional. Photos are from [Unsplash](https://unsplash.com) and do not show the actual restaurants.

© 2026 Archit Gulati. All rights reserved. The code is public to be read, not reused.
