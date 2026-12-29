# SEO, AEO & GEO Audit Toolkit

A practical, open-source toolkit for **Technical SEO**, **Answer Engine Optimization (AEO)**, **Generative Engine Optimization (GEO)**, and **Local Business Schema** — built by **[Mohammed Abdul Hadi](https://mohammed-abdul-hadi-portfolio.vercel.app/)** from real production work on 20+ websites.

## What's Inside

| Path | Purpose |
| :--- | :--- |
| [`scripts/seo-audit.mjs`](scripts/seo-audit.mjs) | Zero-dependency Node.js CLI audit (title, meta description, canonical, H1, image `alt`, OG tags, JSON-LD, `robots.txt`, `sitemap.xml`) |
| [`checklists/technical-seo-checklist.md`](checklists/technical-seo-checklist.md) | Complete pre-launch & audit checklist for crawlability, indexing, CWV, and mobile |
| [`checklists/aeo-geo-checklist.md`](checklists/aeo-geo-checklist.md) | Checklist for AI Overviews, ChatGPT/Perplexity citations, and Local/GEO SEO |
| [`schemas/local-business.jsonld`](schemas/local-business.jsonld) | Copy-paste `LocalBusiness` JSON-LD structured data template |
| [`schemas/organization.jsonld`](schemas/organization.jsonld) | Copy-paste `Organization` JSON-LD template (`logo`, `contactPoint`, `sameAs`) |
| [`schemas/breadcrumb-list.jsonld`](schemas/breadcrumb-list.jsonld) | Copy-paste `BreadcrumbList` JSON-LD template for rich SERP breadcrumbs |
| [`schemas/faq-page.jsonld`](schemas/faq-page.jsonld) | Copy-paste `FAQPage` JSON-LD template for rich results & AI extraction |
| [`templates/robots.txt`](templates/robots.txt) | Production-ready `robots.txt` template with optional AI crawler notes |
| [`templates/llms.txt`](templates/llms.txt) | Starter `llms.txt` template for AI discovery & citation clarity |

## Quick Start — Run the Free SEO Audit CLI

Requires **Node.js 18+** (no `npm install` needed):

```bash
node scripts/seo-audit.mjs https://example.com
```

It fetches the live HTML, `robots.txt`, and `sitemap.xml`, then prints a clear **PASS / WARN / FAIL** scorecard with actionable recommendations.

## Contributing

Contributions are welcome! See [`CONTRIBUTING.md`](CONTRIBUTING.md) for guidelines on adding checks, schemas, or checklist items.

## License

MIT © [Mohammed Abdul Hadi](https://github.com/im-abdulhadi) — [Portfolio](https://mohammed-abdul-hadi-portfolio.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/mohammed-abdul-hadi-1a021b31a/)
