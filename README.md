# AdilabadHub.in

Fast, mobile-first civic portal, official emergency helpline directory, tourism guide, and local portal for Adilabad (`https://adilabadhub.in`), built with **Astro (`output: 'static'`)** and **compiled Tailwind CSS v4** — zero tracking cookies, zero fake numbers, zero unmoderated reviews, and Cloudflare Pages security headers.

## Key Sections & Data Files

- `data/emergency.json` — Official verified helplines only (`112`, `108`, `101`, RIMS Adilabad `08732220521` / `08732220524`, Collectorate Toll-Free `18004251939`, Police Control Room `08732236147`, Cyber Crime `1930`).
- `data/tourism.json` — Visiting Places & Stay Guide (`/visit-adilabad/`) covering Kuntala, Pochera, Gayatri, Kanakai Waterfalls, Kawal Tiger Reserve, Khandala Hill Station, Basara Temple, and accommodation tiers.
- `data/listings.json` — Local businesses, direct-owner Rentals & PG, and Cabs & Transport. Entries without verified phone numbers automatically display `"Verification Pending — Claim This Listing"` instead of Call/WhatsApp buttons.
- `data/jobs.json` — Local job openings (zero registration fee confirmed before publishing).
- `data/deals.json` — Local shop offers (`"channel": "local"`) and online Amazon/Flipkart deals (`"channel": "online"`).

## Moderated Submissions

Submissions sent from `/submit/` (or `/list-your-business/`, `/emergency/`, `/update-or-remove-listing/`) open WhatsApp cleanly with a structured summary and ready-to-paste JSON snippet for manual moderation before publishing. The moderation destination number is never displayed in page HTML or visible UI text.

## Cloudflare Pages Deployment

- **Framework preset**: Astro
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Security headers**: `public/_headers` (copied automatically to `dist/_headers`)

## Commands

```bash
npm install
npm run dev      # Local development server
npm run build    # Static build into ./dist
npm run preview  # Preview built static site locally
```
