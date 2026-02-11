# RenderReady — JavaScript SEO & Rendering Guide

A high-performance, SEO-optimized Next.js marketing website for a pre-rendering and technical SEO services company. Built as a long-form definitive guide that doubles as a lead generation page.

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 15.5 | App Router, React Server Components, SSG |
| React | 19.1 | UI framework |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Utility-first styling |
| next/font | built-in | Inter + JetBrains Mono with font subsetting |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (with Turbopack)
npm run dev

# Production build
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
Wiki_site/
├── app/
│   ├── layout.tsx              # Root layout (fonts, metadata, JSON-LD)
│   ├── page.tsx                # Home page — assembles all sections
│   ├── globals.css             # Tailwind v4 + design system tokens
│   └── icon.svg                # Favicon (if added)
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Sticky nav with glass blur
│   │   ├── MobileMenu.tsx      # Animated slide-out mobile menu
│   │   └── Footer.tsx          # 4-column footer
│   ├── sections/
│   │   ├── Hero.tsx            # H1, CTAs, stats, code visual
│   │   ├── TableOfContents.tsx # Sticky scroll-spy sidebar
│   │   ├── IntroSection.tsx    # Rendering definition + pipeline
│   │   ├── JsSeoProblem.tsx    # "Empty Shell" problem
│   │   ├── RenderingArchitectures.tsx  # 4 architecture cards
│   │   ├── ComparisonMatrix.tsx        # Feature comparison table
│   │   ├── PrerenderingDeepDive.tsx    # 4-step flow diagram
│   │   ├── UseCases.tsx        # When to use prerendering
│   │   ├── ServiceComparison.tsx       # 3-way vendor comparison
│   │   ├── FrameworkOptimization.tsx   # React/Angular/Vue tabs
│   │   ├── Troubleshooting.tsx # Soft 404s, crawl budget
│   │   ├── CoreWebVitals.tsx   # LCP/CLS/INP metric cards
│   │   ├── CodeExamples.tsx    # Nginx config with syntax highlighting
│   │   ├── ReviewsBlock.tsx    # 3 testimonial cards
│   │   ├── FAQSection.tsx      # Accordion FAQ
│   │   └── Conclusion.tsx      # Closing summary
│   └── ui/
│       ├── Button.tsx          # Polymorphic button/link
│       ├── Badge.tsx           # Status badges
│       ├── Card.tsx            # 5 card variants
│       ├── CodeBlock.tsx       # Syntax-highlighted code
│       ├── SectionHeading.tsx  # Consistent headings
│       ├── CTABanner.tsx       # CTA banners (3 variants)
│       ├── Accordion.tsx       # FAQ accordion
│       ├── ComparisonTable.tsx # Data comparison table
│       ├── StepIndicator.tsx   # Numbered step flow
│       └── FrameworkTabs.tsx   # ARIA tablist
├── lib/
│   ├── constants.ts            # All content data
│   ├── metadata.ts             # SEO metadata config
│   └── structured-data.ts      # JSON-LD schemas
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Performance

- **First Load JS:** 110 kB (entire page)
- **Rendering:** 100% Static Site Generation (SSG) — prerendered at build time
- **Client Components:** Only 4 out of 26 components ship JavaScript (MobileMenu, TableOfContents, CodeBlock, Accordion/Tabs)
- **Fonts:** Subseted via next/font with `display: swap`
- **Security Headers:** X-Content-Type-Options, X-Frame-Options, Referrer-Policy

## SEO Features

- Full Metadata API configuration (title, description, Open Graph, Twitter Cards)
- 4 JSON-LD structured data schemas (TechArticle, FAQPage, BreadcrumbList, Organization)
- Semantic HTML5 with proper heading hierarchy
- Canonical URL and robots directives
- Alt text patterns for images

## Accessibility (WCAG 2.2)

- Skip-to-content link
- ARIA roles on all interactive elements (tablist, dialog, region, status)
- Keyboard navigation with focus-visible outlines
- Color contrast ratio > 4.5:1
- Semantic landmarks (banner, main, contentinfo)

## Deployment

Optimized for [Vercel](https://vercel.com):

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

The `output: "standalone"` config in `next.config.ts` also supports Docker/self-hosted deployments.
