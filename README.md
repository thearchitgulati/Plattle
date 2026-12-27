# Zomato Lite

One restaurant, two screens, two APIs, two database tables.

1. Put `DATABASE_URL=...` (a Neon connection string) in `.env.local`
2. `npm install`
3. `npm run db:setup` (creates the tables and sample data, once)
4. `npm run dev`, then open http://localhost:3000/restaurant/1
