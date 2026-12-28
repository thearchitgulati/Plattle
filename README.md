# Plattle

**Know what to order before you go.** A restaurant review app I designed, built and shipped end to end, as a product manager who also builds.

**Try it:** https://zomato-lite-three-tau.vercel.app

![Plattle home page](docs/home.png)

## The problem

A star rating tells you whether a place is good, not what to order when you get there. Plattle puts the dish first: short reviews from people who ate there, and a "Must try" pick on each place.

## Product decisions

| Decision | Why |
| --- | --- |
| No account needed to review | Sign-up is the biggest hurdle to a first review |
| "2 of 3 liked it · early days" on cards | A score from three people should not look as certain as one from three hundred |
| Three different reporters hide a review | Moderation that works without a full-time moderator |
| One review per place per day, five per hour, no copied comments | Limits spam without adding sign-up |
| Location is used only on request and stays in the browser | Ask for no more data than the feature needs |
| Fictional sample places are labelled | The demo should never mislead anyone choosing where to eat |

## Technical work

- **Full stack:** Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS 4
- **Database:** Neon Postgres; ratings are computed from reviews, never stored
- **Reliability:** a retried submission cannot create a duplicate review, and simultaneous posts cannot slip past the spam limits
- **Privacy:** no tracking cookies; network addresses are kept only as a keyed fingerprint
- **Shipping:** deployed on Vercel from `main`

Built with AI assistance (Claude Code): I set the direction, made the product calls and reviewed the results.

## About

A learning project by Archit Gulati. Some restaurants and reviews are fictional. Photos are from [Unsplash](https://unsplash.com) and do not show the actual restaurants.

© 2026 Archit Gulati. All rights reserved. The code is public to be read, not reused.
