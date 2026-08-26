# Cheka Bar Café — Website

A production-ready Next.js 14 (App Router) + TypeScript + Tailwind CSS site
for Cheka Bar Café, including a dedicated Luggage Storage page.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. For production:

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.tsx            Root layout, fonts, SEO metadata, structured data
  page.tsx               Homepage (assembles all sections)
  luggage-storage/page.tsx  Dedicated Luggage Storage page
  globals.css             Design tokens, reveal-on-scroll, focus styles
components/               One component per section (Navbar, Hero, Menu, ...)
lib/
  site-config.ts          Business info: address, phone, email, hours, prices
  images.ts               Centralized image registry (see below)
  menu-data.ts             Menu items & prices
  reviews-data.ts          Reviews (swap for live Google Reviews later)
```

## What to replace before launch

Everything below is marked with `TODO` comments in the code:

1. **Logo** — `components/Logo.tsx` renders a faithful placeholder mark. Drop
   your final logo at `public/images/cheka-logo.svg` (or `.png`), then set
   `PLACEHOLDERS_ENABLED = false` in `lib/images.ts`.
2. **Photography** — every photo on the site is declared once in
   `lib/images.ts` (`images` and `galleryImages`). Add files to
   `public/images/...` matching the paths already listed, then flip the same
   `PLACEHOLDERS_ENABLED` flag. Until then, the site shows on-brand gradient
   placeholders labelled with the exact filename to add, so nothing looks
   broken in the meantime.
3. **Business info** — address, phone, email, opening hours, social links and
   luggage storage pricing all live in `lib/site-config.ts`.
4. **Menu** — items, descriptions and prices live in `lib/menu-data.ts`.
5. **Google Maps** — the map in `components/Contact.tsx` is a placeholder;
   swap it for an embedded iframe or the Maps JS API once you have the real
   place ID.
6. **Reviews** — `lib/reviews-data.ts` is shaped so it can be swapped for a
   live Google Places API response later without touching `Reviews.tsx`.
7. **Domain & OG image** — set the real domain in `siteConfig.url` and add
   `public/images/og-cheka.jpg` (1200×630) for social sharing previews.

## Notes

- Fonts: Fraunces (serif, headings) + Manrope (sans, UI/body), loaded via
  `next/font/google` — no extra setup needed at build time.
- Respects `prefers-reduced-motion` throughout.
- Mobile sticky quick-action bar (Call / Directions / Menu / Luggage) shows
  below `sm` breakpoint only.
- Tailwind color tokens (forest, primary, olive, leaf, wood, gold, cream,
  warm-white, text-dark) map exactly to the brand palette — use them instead
  of raw hex values when extending the site.
