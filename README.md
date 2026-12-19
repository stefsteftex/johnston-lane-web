# Johnston Lane website

Next.js (App Router), TypeScript and Tailwind, built for Vercel. Guesty's Booking Engine API is the source of truth for listings, availability, prices and bookings. There is no database.

## What works today

Without any keys the site runs on the residence list carried over from the Lovable site (147 homes, their Guesty listing IDs and photographs), so every page can be reviewed. Prices, availability and booking switch on when the Guesty keys are added.

| Page | Address |
| --- | --- |
| Home | `/` |
| Residences with split map | `/stays` |
| Residence | `/stays/<slug>` (same addresses as the Lovable site) |
| Checkout (GuestyPay) | `/checkout` |
| Our story | `/about` |
| Team, with portraits that spin to bios | `/team` |
| Destinations | `/destinations` |
| For owners | `/owners` |
| Southern Sands name change | `/welcome` |
| Gulf Coast towns and amenity pages | `/destinations/gulf-coast/<town>`, `/destinations/gulf-coast/<town>/<amenity>`, `/destinations/smoky-mountains/private-pool` |
| Owner pages | `/owners/management`, `/owners/pricing`, `/owners/<market>`, `/owners/case-studies`, `/owners/case-studies/<slug>`, `/owners/portal` (noindex) |
| The Guide, Journal, The Lane | `/guide`, `/notes`, `/the-lane` |
| Privacy policy, rental terms | `/privacy`, `/terms` |
| For language models | `/llms.txt` |

## SEO carried over from the Lovable site

- `NEXT_PUBLIC_SITE_URL` (default `https://www.johnstonlane.com`, no trailing slash) is the one host for canonicals, the sitemap, robots, Open Graph URLs and JSON-LD. The apex redirects to it.
- Titles, descriptions and per-home details are the Lovable copy (`src/data/meta.ts`, `src/data/places.ts`, `src/data/owners.ts`, `src/data/home-details/`). Helpers in `src/lib/seo.ts`.
- Old addresses that are not pages here redirect permanently (`src/data/redirects.ts`): retired homes to `/stays`, `/itinerary` to `/guide`, `/editions/*` to `/destinations`, old account and booking pages to `/stays` or `/about`.
- `tests/seo.test.ts` checks that all 185 addresses of the old sitemap resolve, and the title, description and host rules.

## Settings (Vercel > Project > Environment Variables)

See `.env.example`. Never commit real values.

- `GUESTY_CLIENT_ID`, `GUESTY_CLIENT_SECRET`: Booking Engine API keys.
- `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`: shared store. Required in production. Guesty allows very few token requests a day, so the token is held here and shared by every server instance. Live booking stays off in production without it.
- `NEXT_PUBLIC_MAPBOX_TOKEN`: Mapbox public token, restricted to johnstonlane.com and localhost.

## How the Guesty layer behaves

- `src/lib/guesty/auth.ts`: one token for all instances, refreshed five minutes before expiry, one refresh at a time, at most three token requests in 24 hours, and a back-off instead of a retry when Guesty refuses.
- `src/lib/guesty/listings.ts`: the catalogue is read page by page with Guesty's cursor and cached for an hour. Date searches always ask Guesty live.
- `src/lib/guesty/booking.ts`: quotes are never cached. Before booking, the price is read back from Guesty and compared with the figure on screen, and each quote can be submitted once. Bookings use the instant endpoint.
- `src/lib/guesty-pay.ts`: the card form is Guesty's own. Only a token reaches `/api/book`.

## Before go-live

1. In Guesty, set the Booking Engine API instance to instant booking. The Lovable site ran every home as a request.
2. Copy the team portraits into `/public/team` and list them in `TEAM_PHOTOS` in `src/data/site.ts`. Until then portraits show initials. Destination pictures use Guesty photographs of a home in each destination.
3. Make one real booking on a test listing with a real card and refund it. GuestyPay has no test mode.
4. Saved homes, trips, accounts and the AI itinerary were not rebuilt; their old addresses redirect.

## Commands

```
npm run dev        # local site on http://localhost:3000
npm run build      # production build
npm test           # rules for tokens, rate limits and quote totals
npm run typecheck
```
