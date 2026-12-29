# Technical SEO Audit Checklist

Use this checklist before launching or auditing any production website.

## Crawlability & Indexing
- [ ] `robots.txt` is reachable at `/robots.txt` and does not block key pages or CSS/JS assets.
- [ ] Clean XML sitemap at `/sitemap.xml` submitted in Google Search Console (GSC).
- [ ] Every indexable page returns HTTP `200` (no accidental `302` chains or soft `404`s).
- [ ] `<link rel="canonical">` points to the preferred URL on every page.
- [ ] Duplicate HTTP/HTTPS or `www`/non-`www` variants 301-redirect to one canonical host.
- [ ] No orphan money pages — every important page is reachable within 3 clicks from the homepage.

## On-Page Foundations
- [ ] Unique `<title>` (30–65 chars) matching search intent.
- [ ] Unique `<meta name="description">` (70–160 chars) written for click-through rate.
- [ ] Exactly one clear `<h1>` per page with logical `<h2>` / `<h3>` hierarchy.
- [ ] Descriptive, short URL slugs (lowercase, hyphen-separated).
- [ ] Every content image has concise `alt` text and explicit `width` / `height`.
- [ ] Open Graph (`og:title`, `og:description`, `og:image`) and Twitter Card tags set.

## Performance & Core Web Vitals
- [ ] LCP < 2.5 s (preload hero image, compress to WebP/AVIF).
- [ ] INP < 200 ms (defer non-critical JS, avoid long main-thread tasks).
- [ ] CLS < 0.1 (reserve image/embed dimensions, avoid layout-shifting banners).
- [ ] Mobile viewport meta tag present and zero horizontal scrolling on `360px`–`430px` screens.

## Structured Data & Trust
- [ ] Valid JSON-LD schema (`Organization` / `LocalBusiness` / `FAQPage` / `BreadcrumbList`).
- [ ] Tested in Google Rich Results Test with zero errors.
- [ ] HTTPS enforced with valid certificate and zero mixed-content warnings.
- [ ] Clear contact details, privacy policy, and terms linked in the footer.
