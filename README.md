# Plattle

Know what to order before you go. Short reviews from people who ate there, with the dishes doing the talking.

**Live:** https://zomato-lite-three-tau.vercel.app

![Plattle home page](docs/home.png)

> A learning project. Some restaurants and reviews are fictional and exist only to show how the product works.

## Features

- Browse places by city, or let the browser pick the nearest one (your position never leaves your device)
- Post a review with a rating, comment, dish and tags, no account needed
- Edit your review until you refresh the page
- Report a review; three different reporters hide it
- Spam limits: one review per place per day, five per hour, no copy-pasted comments

## Built with

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Neon Postgres, hosted on Vercel.

## Run it locally

You need Node.js 20.6 or newer and an empty [Neon](https://neon.tech) database.

1. Create `.env.local` containing `DATABASE_URL=<your Neon connection string>`
2. `npm install`
3. `npm run db:setup` to create the tables and sample data
4. `npm run dev`, then open http://localhost:3000

## API

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/restaurants/:id` | One restaurant and its reviews |
| `POST` | `/api/reviews` | Post a review |
| `PATCH` | `/api/reviews` | Edit your own review |
| `POST` | `/api/reports` | Report a review |

## Layout

| Folder | Contents |
| --- | --- |
| `app/` | Pages and API routes |
| `components/` | UI components |
| `lib/` | Database queries and shared logic |
| `db/` | Schema, upgrades and sample data |

Ratings and averages are computed from the reviews, never stored.

## Privacy and credits

No accounts and no tracking cookies; see the [privacy page](https://zomato-lite-three-tau.vercel.app/privacy). Photos are from [Unsplash](https://unsplash.com) and do not show the actual restaurants.
