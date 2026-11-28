# HM Technologies SEO & GEO Content Plan

*Applied from the SEO Content Plan framework (Sections 1–10). Updated: 2026-11-28.*

---

## 1. Plan Rules Applied

- **One primary query per page:** No two pages target the same primary search intent.
- **One change per page per 14 days:** After deployment, log changes with 14-day and 30-day Search Console checkpoints before making further edits.
- **Commodity test:** Every page pairs first-party proof (live deployed apps, screenshots, real client review, named founders N.Manoj & B.Hrushikesh) with structured comparison/decision tables and explicit disclosures.
- **Honesty over coverage:** No invented pricing tables or fake testimonials; pricing is explicitly stated as scoped on a call, and demo data is disclosed.

---

## 2. Keyword Data Hygiene

- **Research status:** External keyword tool pull (`Semrush` / `Ahrefs` / `Google Keyword Planner` IN database) has **not been pulled yet**.
- Per Section 2 rules, query targets below are recorded as `"None yet (seed targets documented)"` until live volume / KD / CPC numbers are pulled. No numbers are invented.

---

## 3. Map Existing Pages

| Page | Primary query | Supporting queries | First change | Status |
| --- | --- | --- | --- | --- |
| `/` (`index.html`) | None yet (seed: *software and AI company Andhra Pradesh*) | *websites and apps Andhra Pradesh*, *HM Technologies* | Answer-first lead under H1, rich ProfessionalService + FAQPage JSON-LD, absolute OG/Twitter metadata | Shipped (2026-11-28) |
| `/services.html` | None yet (seed: *website and AI bot development services Andhra Pradesh*) | *Android app development*, *WhatsApp bot agent India*, *voice agents* | Clear H1 ("Software & AI Services"), service anchor IDs, decision guide table, ItemList schema | Shipped (2026-11-28) |
| `/demos.html` | None yet (seed: *live website and clinic app demos*) | *hospital token system demo*, *restaurant WhatsApp ordering demo* | Clear H1 ("Live Software Demos"), comparison table, sample-data disclosure, SoftwareApplication schema | Shipped (2026-11-28) |
| `/works.html` | None yet (seed: *HM Technologies client projects and reviews*) | *Edu Skills AI review*, *delivered software portfolio* | Clear H1 ("Delivered Works"), verified 5/5 Review schema, direct case-study links | Shipped (2026-11-28) |
| `/about.html` | None yet (seed: *HM Technologies founders N.Manoj B.Hrushikesh*) | *software founders Andhra Pradesh* | Clear H1 ("About Founders"), AboutPage + Person schema, founder descriptions | Shipped (2026-11-28) |
| `/contact.html` | None yet (seed: *book a call HM Technologies*) | *WhatsApp software developer Andhra Pradesh* | Clear H1 ("Contact Us"), accessible WhatsApp brief validation, ContactPage schema | Shipped (2026-11-28) |
| `/project-edu-skills.html` | None yet (seed: *Edu Skills AI student study planner case study*) | *Groq AI Firebase study app* | Live browser-frame screenshot, project attribute table, Review schema | Shipped (2026-11-28) |
| `/project-hospital.html` | None yet (seed: *hospital token system queue web app*) | *clinic token queue React Supabase* | Fixed nav active state (`Demos`), live screenshot, 4-role capability table | Shipped (2026-11-28) |
| `/project-restaurant.html` | None yet (seed: *restaurant website template WhatsApp ordering*) | *cafe menu cart WhatsApp website* | Fixed nav active state (`Demos`), live screenshot, module breakdown table | Shipped (2026-11-28) |
| `/404.html` | Not a search target | — | Set `robots="noindex, follow"` and removed canonical | Shipped (2026-11-28) |

---

## 4. Plan New Pages (Priority Order, Post-Launch)

1. **WhatsApp & Telegram AI Bot Agents for Local Shops** (under `/services.html`).
   - **Targets:** Primary *WhatsApp order bot for shops India* (pull KD/CPC first); supporting *Telegram automation bot*.
   - **Sub-questions (H2s/FAQs):** How WhatsApp bots take orders, English vs Telugu replies, API/hosting limits.
   - **Needs:** Live screen recording/screenshots of a working bot flow + named founder walkthrough.
   - **Ships only if:** Live interactive bot demo URL is deployed.

2. **Clinic & Hospital Token System Solution Page** (commercial companion to `/project-hospital.html`).
   - **Targets:** Primary *clinic token queue software Andhra Pradesh*; supporting *hospital patient token app*.
   - **Ships only if:** Real clinic deployment feedback or full workflow walkthrough screenshots are added.

---

## 5. Page Clusters Rules

- If adding location or industry pages later (e.g., `/services/clinics`, `/services/restaurants`), each page must include industry-specific workflow tables, real screenshots, and explicit compliance/limit disclosures rather than word-swapped boilerplate.
- `/demos.html` owns "live demo / template" intent; `/services.html` owns commercial "hire/build" intent; `/works.html` owns delivered proof & reviews.

---

## 6. On-Page & GEO Checklist Verification

- Unique `<title>` and `<meta name="description">` on all 9 indexable pages.
- Static HTML `<h1>` and `<h2>` text populated (not empty pre-JS).
- Answer-first paragraph directly beneath every `<h1>`.
- Visible `Last updated: 2026-11-28` matching `sitemap.xml` `<lastmod>`.
- Absolute `canonical`, `og:image`, `twitter:image`, and `BreadcrumbList` + entity JSON-LD on all indexable pages.
- Geo metadata (`geo.region: IN-AP`, `geo.placename: Andhra Pradesh, India`, `og:locale: en_IN`).
- AI crawler knowledge files: `/llms.txt` and `/llms-full.txt`.

---

## 7. Checkpoints (Post-Deploy)

| Page | Change | Check on | Metric | Revert rule |
| --- | --- | --- | --- | --- |
| All 9 indexable pages | Initial Vercel deploy + sitemap + IndexNow submission | 14 and 30 days after deploy | Search Console: indexed status, impressions, clicks, average position; Vercel analytics / referrals | Request re-indexing if any URL is unindexed by day 14. Do not retitle before day 30. |

---

## 8. Content & Case-Study Queue

| Article / Case Study | Query it can earn | Supports which page | Data needed | Status |
| --- | --- | --- | --- | --- |
| Next client delivery case study | *custom software case study* | `/works.html` | Client approval + live URL + screenshot + review | Waiting for next client launch |
| Restaurant WhatsApp ordering setup guide | *how WhatsApp ordering works for restaurants* | `/project-restaurant.html` | Sample order flow timestamps & screenshots | Planned |

---

## 9. Technical Foundations (Shipped)

- `sitemap.xml` with `lastmod` (`2026-11-28`) across all 9 indexable URLs.
- `robots.txt` allowing indexing, disallowing `/partials/` and `/scripts/`, and pointing to `sitemap.xml`.
- IndexNow key file (`a7f3c91d4e8b2065f1a9c3d7e5b82410.txt`) + submission script (`npm run indexnow`).
- `llms.txt` & `llms-full.txt` for Generative Engine Optimization (GEO).

---

## 10. Still To Research

- **Service queries (IN database):** `website development Andhra Pradesh`, `WhatsApp chatbot for business India`, `clinic token management software`, `AI voice agent India`, `final year college software projects`.
- **US/UK spelling & local variants:** `custom software development`, `AI automation agency` (if targeting international remote clients).
