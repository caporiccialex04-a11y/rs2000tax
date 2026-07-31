# RS2000 Tax Consultants — Modern Site Rebuild

A clean rebuild of [rs2000tax.com](https://rs2000tax.com/) using **Next.js** and **Tailwind CSS**. Same business, same sourced content and logo — contemporary layout and UX.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve production build
npm run lint    # eslint
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home — hero, welcome, services overview, industries, testimonials, hire form |
| `/services` | Aggregated service list from site-wide content |
| `/trucking-solutions` | Trucking / Owner-Operator tax solutions |
| `/business-solutions` | Small–medium business tax solutions |
| `/farming-solutions` | Farming / agricultural tax solutions |
| `/about-us` | Firm background + team directory |
| `/contact-us` | Contact details, form, map embed, careers |
| `/industry-links` | Partner / organization logos |
| `/rs2000-tax-blog` | Blog index from live RSS titles & excerpts |

## Key components

- `Header` — sticky nav, desktop links, mobile hamburger
- `Footer` — contact, social, hours placeholder
- `ContactForm` — hire + contact field sets (mailto bridge)
- `Reveal` — scroll-triggered fade/slide
- `CtaBand` / `SectionHeading` — shared section patterns
- `src/lib/content.ts` — all sourced copy and facts

## Placeholders (not invented)

Content was extracted from the live Weebly site. These items were **not** clearly available and are marked in the UI:

- `[ADD BUSINESS HOURS]` — hours not listed on the source site
- `[ADD FORM BACKEND]` — forms open the user’s email client to `sales@rs2000tax.com`; wire a real handler when ready
- `[ADD DOWNLOADABLE RESOURCES]` — newsletter / tax tips PDFs from Industry Links not migrated
- `[ADD FULL BLOG ARTICLE MIGRATION]` — blog index uses RSS excerpts only

## Brand notes

- Logo: `public/images/logo.webp` (from live site `RS-2000-LOGO_d400.png`)
- Palette refined from logo blue (`#0B4F9C`) and site teal (`#0A7A8A`)
- Fonts: Outfit (UI) + Source Serif 4 (display)
