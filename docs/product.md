# Plattle: product requirements

## Where it started

Version 1 was deliberately tiny: one restaurant, two screens (write a review, read reviews), two APIs and two database tables. It set the rules the product still follows:

1. **Store facts, compute answers.** A rating is a fact. An average is worked out when someone asks, so it can never drift out of date.
2. **The screen displays, the backend decides.** All maths, ranking and sorting happen on the server.
3. **Validate twice.** The form helps honest users; the server stops everyone else.
4. **Shape the data like the screen**, so the page has nothing left to calculate.

Version 2 kept those rules and turned the exercise into a product.

## User

Someone on a phone deciding where to eat, or who has just eaten and wants to say so.

## User problems and the rule that answers each

| Problem | Product rule |
| --- | --- |
| "Which place should I pick?" | Rank by a weighted score, `(sum of ratings + 5 × overall average) / (count + 5)`, so one 5-star review cannot top the list. The score shown stays the plain average. |
| "Can I trust this rating?" | Fewer than 5 reviews is marked as early days. |
| "Has it got worse lately?" | Show the last-30-days average once there are 3 recent reviews and older ones to compare with. |
| "What should I order?" | An optional dish on each review; the top 3 from 4 and 5 star reviews become "Must try". |
| "Why did people like or dislike it?" | Optional tags, counted separately for good and poor reviews. |
| "Show me the complaints" | Tap a row of the rating breakdown to filter. |
| "Writing a review takes too long" | Slide to rate, tap tags, write a short line. |
| Low-effort posts | Comments need at least 10 characters. |
| Ballot stuffing | One review per place per sender per day, five per hour overall, no repeated text on a place. |
| Abusive content | One report per sender; three senders hide a review and remove it from the score. |

## Screens

| Screen | What it does |
| --- | --- |
| Home | Places by city, ordered by top rated, most reviewed or newly reviewed |
| Restaurant | Score, "Must try", praise and complaints, rating breakdown, reviews sorted newest, highest or lowest |
| Review | Rating slider, tags, comment (up to 1,000 characters), optional dish and name |
| Report and Privacy | Report a review; see exactly what is stored |

## Trade-offs

- **No accounts.** Faster first review, at the cost of weaker identity. A sender is a keyed fingerprint of the network address, so people on shared wifi can hit limits together.
- **Edit only until refresh.** Lets people fix a typo without building logins.
- **Never write reviews for a real business.** Sample reviews belong only to invented places, and the site says some are fictional.

## How the product changed

| Change | Reason |
| --- | --- |
| One restaurant became a city-wise list | Choosing between places is the real job |
| Star picker became a sliding scale with faces | A verdict is quicker to feel than to count |
| Editing was added after being ruled out | Typos should not be permanent |
| Dark mode follows the device | One less setting to manage |
| Renamed from "Zomato Lite" to Plattle | It needed its own identity |

## Out of scope for now

Accounts, deleting reviews, photo uploads, search, and a screen for reading reports.
