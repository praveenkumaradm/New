# AdilabadHub.in

Fast, mobile-first civic portal, emergency SOS hub, and trusted local directory for Adilabad (`https://adilabadhub.in`), built with **Astro (`output: 'static'`)** and **compiled Tailwind CSS v4** — zero tracking cookies, zero star ratings/unmoderated reviews, and Cloudflare Pages security headers.

## Moderation Desk & Anti-Scraping

- Official verification & moderation desk number: **`+91 78160 68993`** (`SITE_CONFIG.submissionWhatsApp` in `src/lib/directory.ts`).
- `https://wa.me/...` links to the moderation desk are assembled dynamically in client-side JavaScript on click (encoded via `getEncodedDeskNumber()`) so HTML scraper bots cannot harvest raw `wa.me/917816068993` links from static HTML.

## How to Approve & Publish Submitted JSON Entries

Every submission sent from `/submit/` (or `/list-your-business/`) arrives on WhatsApp containing human-readable details **plus a ready-to-paste JSON snippet** at the bottom. After manually verifying the submission:

1. **Deals (`data/deals.json`)**:
   - Paste the approved JSON object inside the top-level `[ ... ]` array.
   - Ensure `"channel"` is `"local"` (for Adilabad shops, shows **Claim on WhatsApp**) or `"online"` (for Flipkart/Amazon/Other, with `"dealUrl"` pointing to the store).
   - Assign a unique `"id"` (e.g., `"dl-09"`).

2. **Emergency & Blood Requests (`data/emergency.json`)**:
   - Paste the approved JSON object inside the array with a unique `"id"` (e.g., `"em-11"`).
   - Keep `"verifiedAt": "YYYY-MM-DD"` updated so users see when the contact or urgent blood request was verified.
   - Remove urgent blood entries once fulfilled.

3. **Local Jobs (`data/jobs.json`)**:
   - Confirm zero registration/application fees are charged to candidates.
   - Paste the approved JSON object with a unique `"id"` (e.g., `"jb-05"`), valid `"postedDate"`, and `"verified": true`.

4. **Direct Rentals & Businesses (`data/listings.json`)**:
   - Paste the approved JSON object with a unique `"id"` (`"bl-XX"` for businesses or `"rt-XX"` for rentals).
   - For owner-direct 1–2 BHK / PG listings, use `"category": "Rentals & PG"` and `"directOwner": true` to display the **Direct Owner — Zero Brokerage** badge.

5. **Removals / Corrections**:
   - When someone submits `/update-or-remove-listing/`, delete or edit the matching object by `"id"` in the corresponding JSON file and redeploy.

After editing JSON files, commit and push to GitHub — Cloudflare Pages automatically runs `npm run build` and publishes `dist/`.

## Cloudflare Pages Deployment Settings

- **Framework preset**: Astro
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Security headers**: Configured in `public/_headers` (copied automatically to `dist/_headers`).

## Commands

```bash
npm install
npm run dev      # Local development server
npm run build    # Production static build into ./dist
npm run preview  # Preview built static site locally
```
