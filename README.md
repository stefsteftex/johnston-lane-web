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
| Guest account: sign-in by emailed code, saved homes, delete my account | `/account` |
| Our story | `/about` |
| Team, with portraits that spin to bios | `/team` |
| Destinations | `/destinations` |
| For owners | `/owners` |
| Southern Sands name change | `/welcome` |

## Settings (Vercel > Project > Environment Variables)

See `.env.example`. Never commit real values.

- `GUESTY_CLIENT_ID`, `GUESTY_CLIENT_SECRET`: Booking Engine API keys.
- `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`: shared store. Required in production. Guesty allows very few token requests a day, so the token is held here and shared by every server instance. Live booking stays off in production without it.
- `RESEND_API_KEY`, `RESEND_FROM`: email. Guest accounts open once these and the Upstash pair are set; until then `/account` says so and gives the contact details for data requests. Sign-in is also held closed by `SIGN_IN_OPEN` in `src/lib/account/server.ts` until a live sign-in has been tested.
- `NEXT_PUBLIC_MAPBOX_TOKEN`: Mapbox public token, restricted to johnstonlane.com and localhost.

## How the Guesty layer behaves

- `src/lib/guesty/auth.ts`: one token for all instances, refreshed five minutes before expiry, one refresh at a time, at most three token requests in 24 hours, and a back-off instead of a retry when Guesty refuses.
- `src/lib/guesty/listings.ts`: the catalogue is read page by page with Guesty's cursor and cached for an hour. Date searches always ask Guesty live.
- `src/lib/guesty/booking.ts`: quotes are never cached. Before booking, the price is read back from Guesty and compared with the figure on screen, and each quote can be submitted once. Bookings use the instant endpoint.
- `src/lib/guesty-pay.ts`: the card form is Guesty's own. Only a token reaches `/api/book`.

## Before go-live

1. In Guesty, set the Booking Engine API instance to instant booking. The Lovable site ran every home as a request.
2. Copy brand, team and destination images into `/public` and clear `NEXT_PUBLIC_ASSET_BASE`. They load from the Lovable site for now and will break when the domain moves.
3. Make one real booking on a test listing with a real card and refund it. GuestyPay has no test mode.
4. Carry over the pages not rebuilt yet: owner pages (management, pricing, case studies, portal, markets), the guide and journal, itinerary, saved homes, trips, accounts, terms and privacy, and The Lane.
5. Add redirects for any address that changes, then point johnstonlane.com at Vercel.

## Commands

```
npm run dev        # local site on http://localhost:3000
npm run build      # production build
npm test           # rules for tokens, rate limits and quote totals
npm run typecheck
```

## Search and old addresses

- Titles and descriptions: `src/data/meta.ts` for fixed pages, `src/data/places.ts` for destinations, towns and amenities, `homeTitle` in `src/lib/seo.ts` for residences.
- Structured data (`src/lib/seo.ts`): the business on every page, a vacation rental on each residence, questions on town and amenity pages.
- Redirects (`src/data/redirects.ts`): every southernsandspmg.com page, plus addresses from the earlier johnstonlane.com site. The southernsandspmg.com ones start working once that domain is added to the Vercel project.
- Residence text comes from Guesty first. Until Guesty sends it, `src/data/home-details` fills in, leaving out lines that contradict the bedroom or guest count.
