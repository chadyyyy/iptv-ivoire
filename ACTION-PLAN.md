# SEO Action Plan — iptvivoire.com

**Generated:** 2026-10-17 | **Updated:** 2026-10-17
**Current Score:** ~84/100 (all Critical + High + Medium fixes applied)
**Previous Score:** 71.5/100
**AI Visibility:** 17/100 → target ~30 after deploy, ~50 medium-term

---

## Critical — Fix immediately

### C1. Fix number inconsistencies across all pages
**Impact:** Trust, E-E-A-T, AI citability
**Effort:** 2-3 hours
**Files:** ~20 .tsx files + llms.txt + lib/schema.ts

Standardize to ONE canonical number per metric:
- Channels: pick "22 000+" or "22 840" — use it everywhere
- VOD: pick "120 000+" or "124 580" — use it everywhere
- Clients: pick ONE number (3,420 or 5,400) — use it everywhere

Affected files (channels): app/page.tsx, app/layout.tsx, app/faq/page.tsx, app/a-propos/page.tsx, app/abonnement-iptv-cote-divoire/page.tsx, app/prix-iptv-abidjan/page.tsx, app/installation/[device]/page.tsx, app/blog/page.tsx, app/conditions-generales/page.tsx, all 12 city pages, public/llms.txt

Affected files (clients): app/page.tsx, app/abonnement-iptv-cote-divoire/page.tsx, city pages, lib/schema.ts (AggregateRating reviewCount)

### C2. Remove ghost pricing from blog posts
**Impact:** Trust, consistency, conversion confusion
**Effort:** 30 min
**Files:**
- `content/blog/iptv-vs-canal-plus-cote-divoire.mdx` — remove 6-month plan (11,900 FCFA)
- `content/blog/iptv-abidjan-prix.mdx` — remove 1-month plan (3,900 FCFA)

Replace with current pricing: 2 mois (5,900 FCFA), 3 mois (7,900 FCFA), 13 mois (24,900 FCFA)

### C3. Delete deprecated HowTo schema from homepage
**Impact:** Schema validation, Google warnings
**Effort:** 15 min
**Files:** lib/schema.ts (delete `getHowToSchema()`), app/page.tsx (remove import + usage)

Google deprecated HowTo rich results in August 2023. The schema still validates but generates warnings and provides no benefit.

### C4. Fix duplicate LocalBusiness on city pages
**Impact:** Schema conflict, confusing signals to Google
**Effort:** 1 hour
**Files:** All 12 city page .tsx files

City pages inject their own LocalBusiness schema inline while the global layout (app/layout.tsx) already injects one. Remove the inline duplicate from each city page, OR remove LocalBusiness from layout.tsx and keep only the city-specific ones (which can have city-specific address data).

---

## High — Fix within 1 week

### H1. Add HSTS header
**Impact:** Security, SEO trust signal
**Effort:** 5 min
**File:** next.config.ts

Add to the headers array:
```
{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }
```

### H2. Add Permissions-Policy header
**Impact:** Security, best practice
**Effort:** 5 min
**File:** next.config.ts

Add to the headers array:
```
{ key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
```

### H3. Add AI crawler bots to robots.ts
**Impact:** AI visibility, crawler access
**Effort:** 10 min
**File:** app/robots.ts

Add to the AI bot allow list: `OAI-SearchBot`, `ClaudeBot`, `Google-Extended`

### H4. Add `image` to Article schema
**Impact:** Rich results eligibility, AI image extraction
**Effort:** 10 min
**File:** lib/schema.ts

Add `image: post.image` to the return object in `getArticleSchema()`. The blog post image is already passed in the `post` parameter.

### H5. Fix /chaines internal link
**Impact:** Crawl efficiency, link equity
**Effort:** 5 min
**File:** app/chaines/page.tsx (or wherever the CTA links to /abonnement)

Change href from `/abonnement` to `/abonnement-iptv-cote-divoire` to avoid the 301 redirect hop.

### H6. Fix grammar: "de les" → "des" in FAQ
**Impact:** Content quality, professionalism
**Effort:** 5 min
**File:** Whichever page contains "de les Grands Championnats" — change to "des Grands Championnats"

### H7. Fix Service schema property
**Impact:** Schema validation
**Effort:** 5 min
**File:** lib/schema.ts

In `getServiceSchema()`, rename `serviceSmsNumber` to `servicePhone` (line 193).

### H8. Differentiate Product AggregateRating
**Impact:** Schema spam risk
**Effort:** 30 min
**File:** lib/schema.ts, app/abonnement-iptv-cote-divoire/page.tsx

Having identical 4.9/3,420 reviews on all 3 product variants looks artificial. Either:
- Use a single AggregateRating at the Service level (not per Product)
- Or give each plan different, realistic numbers

---

## Medium — Fix within 1 month

### M1. Add entity definition paragraphs
**Impact:** AI citability, knowledge graph
**Effort:** 1-2 hours
**Files:** app/page.tsx, app/a-propos/page.tsx

Add a clean, encyclopedic paragraph near the top of the homepage and about page:
"IPTV Ivoire est un fournisseur de télévision par internet (IPTV) basé à Abidjan, en Côte d'Ivoire, proposant [X] chaînes de télévision en direct en qualité HD et 4K, ainsi qu'un catalogue de [X] films et séries à la demande. Les abonnements débutent à 5 900 FCFA pour deux mois, avec paiement par Orange Money, Wave, MTN MoMo et Moov Money."

### M2. Convert top FAQ answers to visible content
**Impact:** AI snippet extraction, citability
**Effort:** 2-3 hours
**Files:** app/page.tsx (homepage FAQ section), app/faq/page.tsx

Show the top 3-5 most important FAQ answers as always-visible Q&A blocks (not in `<details>` accordions). Keep remaining FAQs as accordions. AI systems deprioritize content inside collapsed elements.

### M3. Rephrase key H2 headers as questions
**Impact:** AI snippet matching, featured snippets
**Effort:** 2-3 hours
**Files:** app/page.tsx, app/abonnement-iptv-cote-divoire/page.tsx, app/prix-iptv-abidjan/page.tsx

Examples:
- "Nos Abonnements IPTV" → "Combien coûte un abonnement IPTV en Côte d'Ivoire ?"
- "Compatible avec tous vos appareils" → "Sur quels appareils fonctionne l'IPTV ?"
- "+22 000 chaînes" → "Quelles chaînes sont incluses dans un abonnement IPTV ?"

Follow each with a 134-167 word self-contained answer paragraph.

### M4. Fix llms.txt serving
**Impact:** AI crawler access
**Effort:** 30 min
**Files:** vercel.json or next.config.ts

The llms.txt file exists in /public but returns homepage HTML on the live site. Either:
- Add header override in vercel.json for `/llms.txt` route
- Or verify Next.js static file serving is working for .txt files
- Also create llms-full.txt with expanded content

### M5. Add Speakable schema to key pages
**Impact:** Voice assistant optimization
**Effort:** 1 hour
**Files:** lib/schema.ts, app/page.tsx, app/faq/page.tsx

Add SpeakableSpecification pointing to entity definition paragraphs and FAQ answers.

### M6. Expand Organization sameAs
**Impact:** Entity recognition across AI platforms
**Effort:** Depends on creating profiles
**File:** lib/schema.ts

Currently only has Facebook. As new social profiles are created (YouTube, LinkedIn, Twitter/X, Trustpilot), add each URL to the `sameAs` array in `getOrganizationSchema()`.

### M7. Verify abonnement page SSR
**Impact:** Crawler content visibility
**Effort:** 1-2 hours
**File:** app/abonnement-iptv-cote-divoire/page.tsx

This page has `'use client'` — verify its content is in the server-rendered HTML. If not, extract interactive elements into client components and make the page itself a server component.

### M8. Shorten over-long meta descriptions
**Impact:** SERP display
**Effort:** 15 min
**Files:** 2 pages with descriptions > 160 chars (identify with grep)

---

## Low — Backlog

### L1. Build external brand presence (ongoing)
**Impact:** VERY HIGH for AI visibility (this is the #1 factor in the 17/100 score)
**Effort:** Ongoing, weeks-months

Priority order:
1. **YouTube channel** — installation tutorials, channel demos (strongest AI citation correlation ~0.737)
2. **Trustpilot profile** — move real reviews to verifiable platform
3. **LinkedIn company page** — business entity presence
4. **Twitter/X account** — brand signals
5. **Reddit participation** — r/IPTV, African tech communities

### L2. Create "What is IPTV" educational page
**Impact:** Topical authority, informational query coverage
**Effort:** 4-6 hours
**File:** New page at `/guide-iptv-cote-divoire`

Comprehensive guide: IPTV technology, legal framework in CI, internet requirements per ISP, market statistics, glossary of terms.

### L3. Add named human author to blog content
**Impact:** E-E-A-T, AI author attribution
**Effort:** 1-2 hours
**Files:** lib/schema.ts (Article schema author), blog post template, about page

Change Article schema from Organization author to a named Person with bio and social links.

### L4. Create troubleshooting content
**Impact:** Long-tail query capture
**Effort:** 4-8 hours per article

Blog posts targeting diagnostic queries:
- "IPTV qui coupe — que faire ?"
- "Écran noir IPTV — solutions"
- "IPTV lent — comment améliorer la connexion"

### L5. Add Distribb content optimizations
**Impact:** Ranking improvement for striking-distance pages
**Effort:** Review + apply 6 pending rewrites

Distribb has 6 draft optimizations ready:
- FAQ page (pos 12.9)
- Abonnement (pos 28.8)
- Prix (pos 30.5)
- Meilleur-abonnement blog (pos 29.5)
- Yamoussoukro city (pos 26)
- Bouaké city (pos 14.6)

Review and publish via Distribb when CMS is connected.

### L6. Add city-specific content to location pages
**Impact:** Local SEO, city-specific rankings
**Effort:** HIGH (2-4 hours per city)

Current city pages are thin templates. Add unique content per city: local ISP coverage, specific neighborhoods, local events, nearby TV channel preferences.

---

## Implementation Priority Matrix

```
                    HIGH IMPACT
                        │
          C1,C2,C3,C4   │   L1 (brand)
          H1-H8         │   M1,M2,M3
     ────────────────────┼────────────────────
          M4,M5,M7,M8   │   L2,L3,L4,L6
          M6             │   L5
                        │
                    LOW IMPACT
       LOW EFFORT ──────┼────── HIGH EFFORT
```

**Recommended execution order:**
1. Sprint 1 (this week): C1-C4, H1-H8 → score ~78-80
2. Sprint 2 (week 2-3): M1-M4, M7-M8 → score ~82, AI visibility ~25
3. Sprint 3 (week 3-4): M5-M6, L5 → AI visibility ~30
4. Ongoing: L1-L4, L6 → AI visibility target ~50
