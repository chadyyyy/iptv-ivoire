# SEO Audit Report — iptvivoire.com

**Audit Date:** 2026-10-17
**Auditor:** Claude Opus 4.6
**Site:** https://iptvivoire.com
**Stack:** Next.js 16 (App Router), Tailwind CSS v4, React 19, Vercel (CDG1)
**Locale:** fr-CI

---

## Executive Summary

### Overall SEO Health Score: 71.5 / 100

| Category | Weight | Score | Weighted |
|---|---|---|---|
| Technical SEO | 22% | 19.0 / 22 | 86.4% |
| Content Quality | 23% | 14.5 / 23 | 63.0% |
| On-Page SEO | 20% | 16.0 / 20 | 80.0% |
| Schema / Structured Data | 10% | 6.0 / 10 | 60.0% |
| Performance (CWV) | 10% | 8.0 / 10 | 80.0% |
| AI Search Readiness | 10% | 4.5 / 10 | 45.0% |
| Images | 5% | 3.5 / 5 | 70.0% |

**Business type:** IPTV subscription service — Local Service + E-commerce hybrid
**Detected region:** Côte d'Ivoire / West Africa
**Languages:** French (fr-CI)

### Top 5 Critical Issues
1. Number inconsistencies across pages (3,420 vs 5,400 clients; 120,000 vs 124,580 VOD; +22,000 vs 22,840 channels)
2. Ghost pricing in blog posts (6-month and 1-month plans that don't exist)
3. Deprecated HowTo schema still on homepage
4. Duplicate LocalBusiness schema on city pages (global layout + inline)
5. llms.txt returns homepage HTML on live site (Next.js routing issue)

### Top 5 Quick Wins
1. Add HSTS and Permissions-Policy security headers to next.config.ts
2. Add OAI-SearchBot, ClaudeBot, Google-Extended to robots.ts
3. Add `image` property to Article schema
4. Fix /chaines internal link from `/abonnement` to `/abonnement-iptv-cote-divoire`
5. Fix grammar "de les" → "des" in FAQ

### Distribb Live Data (28 days to 2026-10-17)
- **GSC:** 25 clicks, 120 impressions, avg position 7.7
- **AI Visibility:** 17/100, share of voice 3%
- **AI Citations:** 8 total on ChatGPT, Gemini, Perplexity, AI Mode
- **Backlinks:** 0 received, 0 given (network participation: active)
- **Pending optimizations:** 6 content rewrites in draft

### Striking Distance Keywords (position < 15)
| Page | Avg Position | Impressions |
|---|---|---|
| /blog/comment-installer-iptv-smarters-pro | 2.6 | 8 |
| /blog/iptv-orange-money-wave | 3.3 | — |
| /iptv-abidjan | 6.7 | — |
| / (homepage) | 7.1 | — |
| /abonnement-iptv-cote-divoire | 13.8 | — |

---

## 1. Technical SEO — 19.0 / 22

### Crawlability & Indexability
- **robots.ts:** Properly configured. Allows all AI crawlers (GPTBot, ChatGPT-User, Anthropic-ai, Claude-Web, PerplexityBot). Missing: OAI-SearchBot, ClaudeBot, Google-Extended.
- **Sitemap:** 40+ URLs, dynamically generated, includes blog posts, city pages (indexed ones), installation guides. Correct `lastModified` dates.
- **Canonicals:** Present on all pages with full URLs. No self-referencing issues.
- **Redirects:** 3 permanent redirects configured (abonnement, blog slug, revendeur). All correct.
- **404 handling:** Next.js `notFound()` used properly for blog slugs.

### Security Headers
| Header | Status |
|---|---|
| X-Content-Type-Options: nosniff | ✅ Present |
| X-Frame-Options: DENY | ✅ Present |
| X-XSS-Protection | ✅ Present |
| Referrer-Policy | ✅ Present |
| Strict-Transport-Security (HSTS) | ❌ Missing |
| Permissions-Policy | ❌ Missing |
| Content-Security-Policy | ⚠️ Missing (low priority) |

### URL Structure
- Clean, semantic, keyword-rich URLs throughout
- French language URLs matching target queries
- Proper hierarchy: /installation/[device], /blog/[slug], /iptv-[city]

### Issues Found
1. **HSTS header missing** — browsers don't enforce HTTPS upgrade
2. **Permissions-Policy header missing** — no browser feature restrictions declared
3. **/chaines page** links to `/abonnement` (which 301s to `/abonnement-iptv-cote-divoire`) — internal links should point directly to final URL
4. **2 meta descriptions exceed 160 chars** — may get truncated in SERPs
5. ~~11 city pages missing from sitemap~~ — FALSE POSITIVE: these pages are noindexed, correctly excluded

---

## 2. Content Quality — 14.5 / 23

### E-E-A-T Assessment
- **Experience:** Installation guides show hands-on expertise. Blog posts demonstrate service knowledge.
- **Expertise:** Technical content (bandwidth requirements, device compatibility) is specific and accurate.
- **Authoritativeness:** Weak. No named human authors. Organization-only attribution on all articles. No external validation (press, reviews, citations).
- **Trustworthiness:** Legal pages exist (CGU, privacy). Contact page with WhatsApp. But: unverifiable review counts, fabricated-looking testimonials, contradictory numbers undermine trust.

### Content Consistency Issues (CRITICAL)

| Data Point | Values Found | Pages Affected |
|---|---|---|
| Channel count | "+22 000", "22 840" | ~20 pages, llms.txt, schema |
| VOD catalog | "120 000+", "124 580" | ~15 pages, schema |
| Client count | "3 420", "5 400", "3 000" | homepage, abonnement, city pages |
| Plans offered | Current: 2mo, 3mo, 13mo | All pricing pages |
| Ghost: 6-month | "11 900 FCFA" | blog/iptv-vs-canal-plus-cote-divoire |
| Ghost: 1-month | "3 900 FCFA" | blog/iptv-abidjan-prix |

### Blog Content (26 articles)
- Good topical coverage across installation, comparison, payment, regional
- Related posts system working (keyword overlap scoring)
- Cross-links to conversion pages on every post
- Categories: Guide, Comparatif, Installation, Paiement, Actualité
- Missing: "What is IPTV?" educational pillar, troubleshooting content, glossary

### Grammar Issue
- FAQ: "de les Grands Championnats" should be "des Grands Championnats" (French contraction)

---

## 3. On-Page SEO — 16.0 / 20

### Title Tags
- All pages have unique title tags
- Homepage: "IPTV Côte d'Ivoire : Abonnement dès 5 900 F — IPTV Ivoire" (good, keyword + price + brand)
- 2 titles slightly over recommended 60-char length but acceptable
- City pages use location-specific titles

### Meta Descriptions
- All pages have unique meta descriptions
- Good keyword integration with calls to action
- 2 descriptions exceed 160 chars — risk of truncation

### Heading Structure
- H1 present on every page, unique per page
- H2/H3 hierarchy generally clean
- Weakness: Most H2s are statement-based, not question-phrased (hurts AI snippet extraction)

### Internal Linking
- Breadcrumbs on all pages with BreadcrumbList schema
- Blog posts: dynamic related posts + "À lire aussi" nav to conversion pages
- Footer: comprehensive links to all sections + city pages
- Installation hub links to all device guides
- One issue: /chaines links to redirect URL instead of canonical

### Keyword Targeting
- Primary keywords well-targeted: "IPTV Côte d'Ivoire", "abonnement IPTV", "IPTV Abidjan"
- Long-tail coverage through blog: installation guides, payment methods, device-specific
- City pages target "IPTV [ville]" patterns
- Missing: informational queries like "qu'est-ce que l'IPTV", troubleshooting queries

---

## 4. Schema / Structured Data — 6.0 / 10

### Implemented Schemas

| Schema | Location | Status |
|---|---|---|
| Organization | Global layout | ✅ Good |
| LocalBusiness | Global layout | ✅ Good |
| WebSite | Global layout | ✅ Good |
| Product (×3 plans) | Abonnement page | ⚠️ Issues |
| FAQPage | Homepage, FAQ, + 4 pages | ✅ Good |
| HowTo | Homepage | ❌ Deprecated — remove |
| Article | Blog posts | ⚠️ Missing `image` |
| BreadcrumbList | All pages | ✅ Good |
| Service | Homepage | ✅ Good |
| SoftwareApplication (×3) | Installation page | ✅ Good |

### Issues Found

1. **HowTo schema deprecated by Google** (since Aug 2023) — still on homepage. Remove to avoid validation warnings.
2. **Duplicate LocalBusiness on city pages** — global layout injects one, city pages inject another inline. Google sees 2 conflicting LocalBusiness entities.
3. **Identical AggregateRating** (4.9 / 3,420 reviews) on all 3 Product schemas — suspicious pattern. Should differentiate or use a single Service-level rating.
4. **Article schema missing `image` property** — required for rich results.
5. **Service schema: `serviceSmsNumber`** should be `servicePhone` — `serviceSmsNumber` is not a valid Schema.org property for voice contact.
6. **Organization `sameAs`** only has 1 link (Facebook) — extremely weak for entity recognition.

### Missing Schemas
- **Speakable** — for voice assistant snippet selection
- **ItemList** — for channel categories or city listing
- **VideoObject** — when videos are added

---

## 5. Performance (CWV) — 8.0 / 10 (estimated)

- **SSG (Static Site Generation):** All pages pre-rendered at build time — excellent TTFB
- **Image optimization:** Next.js Image component with AVIF/WebP, responsive sizes, lazy loading
- **Compression:** Enabled in next.config.ts
- **poweredByHeader:** Disabled (good)
- **Font loading:** Google Fonts with Outfit typeface
- **No direct CWV measurement** — site not yet redeployed with latest changes

### Potential Issues
- Abonnement page uses `'use client'` — content may not be in initial HTML for crawlers
- No direct Lighthouse/PageSpeed data available for local build

---

## 6. AI Search Readiness — 4.5 / 10

### Distribb AI Visibility: 17/100

| Platform | Cited | Score |
|---|---|---|
| ChatGPT | Yes (3 pages) | 4/10 |
| Gemini | Yes (1 page) | 3/10 |
| Perplexity | Yes (3 pages) | 4/10 |
| AI Mode | Yes (2 pages) | 3/10 |
| AI Overviews | Mentioned only | 2/10 |
| Bing Copilot | Not found | 1/10 |

### Most-Cited Pages
1. Homepage — 10 citations across AI Mode, ChatGPT, Gemini, Perplexity
2. /faq — 5 citations on ChatGPT + Perplexity
3. /prix-iptv-abidjan — 1 citation (ChatGPT)
4. /blog/comment-installer-iptv-smarters-pro — 1 citation (AI Mode)
5. /abonnement — 1 citation (Perplexity)
6. /blog/meilleur-abonnement — 1 citation (Perplexity)

### llms.txt
- File exists in `/public/llms.txt` with good content
- **BROKEN on live site** — returns homepage HTML instead of text file
- Missing: RSL 1.0 header, llms-full.txt, structured metadata

### AI Crawler Access
- GPTBot, ChatGPT-User, Anthropic-ai, Claude-Web, PerplexityBot: ✅ Allowed
- OAI-SearchBot: ❌ Not specified
- ClaudeBot: ❌ Not specified
- Google-Extended: ❌ Not in source (present on live — code/deploy mismatch)

### Citability Weaknesses
1. **FAQ in `<details>` accordions** — AI systems deprioritize collapsed content
2. **No entity definition paragraph** — no Wikipedia-style factual description anywhere
3. **Marketing-heavy headers** — statement-based H2s don't match user queries
4. **External brand presence: near-zero** — only 1 social link (Facebook), no YouTube, Reddit, LinkedIn, Trustpilot

### GEO Health Score Breakdown (from GEO agent)

| Dimension | Score |
|---|---|
| Citability | 5.8/10 |
| Structural Readability | 6.0/10 |
| Multi-Modal Content | 2.3/10 |
| Authority & Brand Signals | 5.2/10 |
| Technical Accessibility | 7.8/10 |

---

## 7. Images — 3.5 / 5

- OG images present for homepage, blog posts, and key pages
- Next.js Image component used with responsive sizing and modern formats
- Blog posts have featured images with proper alt text (post title)
- Article schema missing `image` property (validation issue)
- OG images are JPG format (correct for social sharing compatibility)
- No oversized raw images detected

---

## Competitor Snapshot (from Distribb)

| Site | AI Citations | Share of Voice |
|---|---|---|
| selectra.info | 15 | Highest |
| iptvivoire.com | 8 | 3% |
| iptvabidjan.com | 3 | Low |

---

## Path Forward

**Current: 71.5/100** → After Critical + High fixes: **~82/100**
**AI Visibility: 17/100** → After quick wins: **~30/100** → After medium-term: **~50/100**

See ACTION-PLAN.md for prioritized implementation steps.
