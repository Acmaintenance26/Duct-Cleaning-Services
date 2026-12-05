# Stage 4 report: Release 1 frontend

Branch `stage-4-release-1-frontend`, built on the existing platform.

## Completed

| Area | What changed |
| --- | --- |
| Brand (Stage 3) | Colour tokens (obsidian, steel, royal, arctic, gold, orange, platinum, mist), Space Grotesk and IBM Plex Sans, royal blue focus ring, new logo mark C (inspection frame) in the header, footer and favicon, orange `cta` button variant with navy text |
| Home hero | Price-first headline, one orange "Get my price" button that jumps to the estimator, WhatsApp and call as secondary buttons |
| Estimator | Replaced with a three-step, price-first flow: property type, then bedrooms, AC systems and area, then the result. Commercial properties, and visitors who don't know their system count, are told a survey comes first. No contact details are asked for. WhatsApp message is prefilled with the choices |
| Service pages | New villa and apartment/FCU (district cooling) pages; the commercial page gains the long-form content. Each has signs, what's included, steps, a note and FAQs. The general, residential and HVAC pages link to the pages by property type |
| FAQ page | `/faq`, grouping the general and per-service questions, with FAQ markup |
| Reviews page | `/reviews` shows only reviews approved in the admin panel. With none approved it says so and is kept out of search (`noindex`) |
| Footer and sitemap | FAQ and Reviews linked in the footer; `/faq` and the new service pages in the sitemap. `/reviews` stays out of the sitemap while it is `noindex` |

## Not done in this stage

| Item | Why |
| --- | --- |
| Gallery photos and credentials page | `/gallery` (added on main in parallel) shows a "coming soon" note until real job photos exist. No trade licence or certificates yet for a credentials page. Nothing invented |
| Arabic and right-to-left layout | Planned as its own pull request, with a reviewed translation |
| Hero restyle of inner pages (`PageHero`) | Uses the new colours and fonts, but keeps the existing layout |
| Online prices | Pricing rules are empty, so the estimator returns "we'll reply with a price" until prices are entered in the admin panel |
| Browser and accessibility (axe) tests | Not run in this stage. Typecheck, unit tests and production builds were run |

## Test results

| Check | Result |
| --- | --- |
| Typecheck (`pnpm -r lint`) | Pass: frontend, admin, backend, packages |
| Unit tests (`pnpm -r test`) | 37 of 37 pass: validation 5, frontend 16 (7 new for the estimator), backend 16 |
| Production builds | Frontend and admin build; 40 frontend pages generated |
| Local smoke test | Home, the three property pages, residential, FAQ, Reviews, Pricing and sitemap return 200; Reviews carries `noindex` while empty |

## Unconfirmed claims

These statements are on the new service pages and need the owner's confirmation before launch:

- Floors and furniture under the work are covered.
- Villa and commercial systems are cleaned one at a time, so other zones stay cool.
- A summary of what was found is given after the visit (a written one for commercial).
- Kitchen exhaust cleaning is described as a separate job, and visitors are told to ask.

Removed or softened from the source copy: duct cleaning inside annual maintenance contracts (now "ask us about a planned programme"), and "we do not publish fixed prices" (replaced by the estimator wording).
