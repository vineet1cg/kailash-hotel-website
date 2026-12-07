# Kailash Food Corner website

A production-ready, responsive restaurant website built with Next.js App Router, React, TypeScript, Tailwind CSS, Zod, and Vitest.

## Verified source data

- **Google Maps listing**: Provided business name (`Kailash Food Corner`), Sargasan address (`Shop 8, Avani Prasth, near Maruti Amrakunj 3, TP 9, Sargasan, Gandhinagar`), coordinates, plus code (`5JX5+VG`), daily split sittings (`11:30 AM–4:00 PM` and `6:30 PM–11:30 PM`), 4.7 rating across 132 reviews, 152 photos, review excerpts, and dining room/storefront photos.
- **Swiggy listing**: Supplied 114 vegetarian menu items and INR prices across 14 categories.
- **Owner WhatsApp media archive**: Supplied the direct orders & TP 9 delivery phone (`+91 88667 76864` alongside `+91 97241 70659`), landmark (`Beside HDFC Bank`), TP 9 free delivery & ₹10 packing note, UPI acceptance (`Google Pay`, `BHIM UPI`, `PhonePe`), 11 promotional flyers (`public/images/offers/`), and 6 kitchen/dining room reels (`public/videos/`).

All editable content lives in [`data/restaurant.ts`](./data/restaurant.ts).

## Setup

Requirements: Node.js 22.12 or newer and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production URL used for metadata, sitemap, and JSON-LD structured data. Defaults to `http://localhost:3000`. |
| `SUBMISSION_WEBHOOK_URL` | Optional | Server-only HTTPS endpoint receiving validated contact and reservation JSON payloads. Without it, submissions are logged to server logs. |

Never prefix `SUBMISSION_WEBHOOK_URL` with `NEXT_PUBLIC_`.

## Content updates

Edit [`data/restaurant.ts`](./data/restaurant.ts):

- `business` contains identity, both phone numbers, landmark, address, delivery note, payment options, and Google Maps / Swiggy links.
- `hours` contains all weekly opening periods.
- `houseSpecials` contains the featured thali, pav bhaji, bulk sabzi, and Chinese cards.
- `rating` and `reviewHighlights` contain verified Google rating and excerpts.
- `images` contains local restaurant, dish, menu, and offer flyer paths, dimensions, and alt descriptions.
- `videos` contains local MP4 reels and generated poster thumbnails.
- `menu` contains all 14 categories and 114 items with INR pricing.

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run test:coverage
npm run build
```

## Deployment to Vercel

1. Push the repository to Git.
2. Import the project in Vercel as a Next.js application.
3. Set `NEXT_PUBLIC_SITE_URL` to the production `https://` domain.
4. Set `SUBMISSION_WEBHOOK_URL` if form submissions should forward to an external webhook or inbox.
5. Deploy and verify forms, phone links, map embed, `/sitemap.xml`, and `/robots.txt`.

## File tree

```text
.
├── app
│   ├── about/page.tsx
│   ├── api/inquiries/route.ts
│   ├── contact/page.tsx
│   ├── gallery/page.tsx
│   ├── menu/page.tsx
│   ├── reserve/page.tsx
│   ├── error.tsx
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components
│   ├── cta-button.tsx
│   ├── footer.tsx
│   ├── gallery-browser.tsx
│   ├── hours-list.tsx
│   ├── inquiry-form.tsx
│   ├── logo-mark.tsx
│   ├── media-reel-gallery.tsx
│   ├── menu-explorer.tsx
│   ├── menu-item-card.tsx
│   ├── navbar.tsx
│   ├── open-status-badge.tsx
│   ├── page-hero.tsx
│   ├── rating-badge.tsx
│   ├── section-heading.tsx
│   └── structured-data.tsx
├── data/restaurant.ts
├── lib
│   ├── metadata.ts
│   └── validation.ts
├── public
│   ├── favicon.ico
│   ├── images
│   │   ├── offers/*.jpg
│   │   ├── posters/*.jpg
│   │   └── *.jpg
│   └── videos/*.mp4
└── tests
    ├── components.test.tsx
    ├── restaurant-data.test.ts
    └── validation.test.ts
```

## Owner placeholder

Replace this entry in [`data/restaurant.ts`](./data/restaurant.ts) when a public email address is desired:

1. `business.email`: `PLACEHOLDER: restaurant email address`
