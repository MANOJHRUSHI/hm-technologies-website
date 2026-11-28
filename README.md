# HM Technologies Website

Static, fast, SEO- and GEO-optimized temporary website for **HM Technologies** (*Your Problem = Our Solution*), led by co-founders **N.Manoj** and **B.Hrushikesh** in Andhra Pradesh, India.

## Project Structure

```text
.
├── index.html                  # Home overview, service families, live proofs, FAQs
├── services.html               # 13 services + quick decision table
├── demos.html                  # Live working demos + AI assistant scenarios
├── works.html                  # Delivered client projects & verified 5/5 review
├── about.html                  # Co-founders N.Manoj & B.Hrushikesh + principles
├── contact.html                # Direct WhatsApp, email, call booking & validated brief form
├── project-edu-skills.html     # Edu Skills AI delivered client case study
├── project-hospital.html       # Hospital Token System live demo breakdown
├── project-restaurant.html     # Restaurant Website template breakdown
├── 404.html                    # Custom noindex 404 recovery page
├── partials/                   # Shared nav, CTA band, founder modal & footer templates
├── src/
│   ├── styles/main.css         # Centralized stylesheet
│   └── scripts/
│       ├── config.js           # Single source of truth for numbers, email, URLs & socials
│       └── app.js              # Transitions, Three.js scenes, modal, FAQ, form validation
├── assets/
│   ├── images/                 # Optimized portraits, logo, banner & project screenshots
│   └── vendor/                 # Local Three.js bundle & license
├── scripts/
│   ├── sync-site.mjs           # Syncs partials, siteUrl, and lastmod across all pages
│   ├── verify-site.mjs         # Automated link, asset, HTML, JSON-LD & SEO/GEO verifier
│   └── ping-indexnow.mjs       # IndexNow search-engine ping utility
├── docs/
│   └── seo-content-plan.md     # SEO & GEO strategy, query map & checkpoints
├── robots.txt                  # Crawler directives + Sitemap reference
├── sitemap.xml                 # XML sitemap with real lastmod dates
├── llms.txt & llms-full.txt    # GEO / LLM discovery references
├── site.webmanifest            # Web app manifest
└── vercel.json                 # Clean rewrites, security headers & asset caching
```

## Common Commands

```bash
# Sync shared partials and siteUrl from src/scripts/config.js across all pages
npm run sync

# Update siteUrl across all pages, sitemap, robots.txt, and llms.txt
node scripts/sync-site.mjs --url=https://your-domain.vercel.app

# Verify links, assets, JSON-LD, accessibility, JS syntax, and SEO/GEO metadata
npm run verify

# Preview IndexNow submission payload (or run without --dry-run after deploy)
node scripts/ping-indexnow.mjs --dry-run
```

## Updating Contact Details or Social Links

Edit `src/scripts/config.js`:
- Update `whatsappNumber`, `hrushiNumber`, `email`, `location`, or demo URLs.
- Add real URLs inside `socials: { instagram, linkedin, youtube }` to automatically reveal those footer icons (empty social entries stay hidden so no broken links appear).
- Update `siteUrl` and run `npm run sync` whenever switching to a custom domain such as `https://www.hmtechnologies.in`.
