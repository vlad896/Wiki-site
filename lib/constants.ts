// ============================================
// Site-wide constants and content configuration
// ============================================

export const SITE_CONFIG = {
  name: "RenderReady",
  tagline: "Pre-rendering & Technical SEO Services",
  url: "https://renderready.io",
  author: "RenderReady Engineering Team",
  authorRole: "Technical SEO Lead / Full-Stack Engineer",
  email: "hello@renderready.io",
  year: 2026,
} as const;

// Navigation items for header + table of contents
export const NAV_ITEMS = [
  { label: "Part 1: Rendering", href: "#part-1" },
  { label: "Part 2: Prerendering", href: "#part-2" },
  { label: "Part 3: Diagnostics", href: "#part-3" },
  { label: "FAQ", href: "#faq" },
] as const;

// Detailed table of contents for sidebar
export const TOC_ITEMS = [
  {
    id: "part-1",
    label: "Part 1: The Rendering Landscape",
    children: [
      { id: "what-is-rendering", label: "What is Rendering?" },
      { id: "js-seo-problem", label: "The JavaScript SEO Problem" },
      { id: "rendering-architectures", label: "Core Rendering Architectures" },
      { id: "comparison-matrix", label: "Comparison Matrix" },
    ],
  },
  {
    id: "part-2",
    label: "Part 2: Prerendering & Frameworks",
    children: [
      { id: "prerendering-deep-dive", label: "Prerendering Deep Dive" },
      { id: "use-cases", label: "When to Use Prerendering" },
      { id: "service-comparison", label: "Service Comparison" },
      { id: "framework-optimization", label: "Framework Optimization" },
    ],
  },
  {
    id: "part-3",
    label: "Part 3: Troubleshooting & CWV",
    children: [
      { id: "troubleshooting", label: "Troubleshooting & Diagnostics" },
      { id: "core-web-vitals", label: "Core Web Vitals Impact" },
      { id: "code-examples", label: "Implementation Code" },
    ],
  },
  {
    id: "faq",
    label: "FAQ",
    children: [],
  },
] as const;

// Comparison matrix data
export const RENDERING_COMPARISON = {
  headers: [
    "Feature",
    "CSR (Client-Side)",
    "SSR (Server-Side)",
    "SSG (Static Gen)",
    "Dynamic Rendering",
  ],
  rows: [
    {
      feature: "SEO Visibility",
      values: ["low", "excellent", "excellent", "excellent"],
      labels: ["Low / Risky", "Excellent", "Excellent", "Excellent"],
    },
    {
      feature: "Indexing Speed",
      values: ["low", "excellent", "excellent", "excellent"],
      labels: ["Slow (Deferred)", "Instant", "Instant", "Instant"],
    },
    {
      feature: "TTFB (Server Response)",
      values: ["excellent", "low", "excellent", "excellent"],
      labels: ["Fast", "Slower (CPU heavy)", "Fastest", "Fast (Cached)"],
    },
    {
      feature: "Crawl Budget",
      values: ["low", "excellent", "excellent", "excellent"],
      labels: [
        "Inefficient (High Cost)",
        "High Efficiency",
        "High Efficiency",
        "Max Efficiency",
      ],
    },
    {
      feature: "Implementation",
      values: ["excellent", "low", "neutral", "neutral"],
      labels: [
        "Easy (Default)",
        "Complex (Node.js req)",
        "Moderate",
        "Moderate (Middleware)",
      ],
    },
    {
      feature: "Best Use Case",
      values: ["neutral", "neutral", "neutral", "neutral"],
      labels: [
        "Gated Dashboards",
        "News, E-commerce",
        "Blogs, Landing Pages",
        "Legacy SPAs, Large Apps",
      ],
    },
  ],
} as const;

// Service comparison data
export const SERVICE_COMPARISON = {
  headers: [
    "Feature",
    "Prerender.io (SaaS)",
    "Self-Hosted (Puppeteer)",
    "RenderReady (Modern)",
  ],
  rows: [
    {
      feature: "Setup Speed",
      values: ["neutral", "low", "excellent"],
      labels: ["Fast (Plug & Play)", "Slow (DevOps heavy)", "Fastest (Optimized Configs)"],
    },
    {
      feature: "Scalability",
      values: ["excellent", "low", "excellent"],
      labels: ["High (but expensive)", "Hard (Browser mgmt)", "High (Cloud-Native)"],
    },
    {
      feature: "Cache Management",
      values: ["neutral", "low", "excellent"],
      labels: ["Manual / API", "Custom Engineering", "Smart Invalidation"],
    },
    {
      feature: "Cost",
      values: ["low", "neutral", "excellent"],
      labels: ["$$$ (Per page view)", "$$ (Server costs)", "$ (Best Value)"],
    },
    {
      feature: "Support",
      values: ["neutral", "low", "excellent"],
      labels: ["Standard", "None (Community)", "Expert Engineering Support"],
    },
  ],
} as const;

// FAQ data
export const FAQ_ITEMS = [
  {
    question: "Pre-rendering versus Server-Side Rendering — are there any differences?",
    answer:
      "Yes, they are fundamentally different strategies. Pre-rendering uses middleware to create static HTML snapshots of your JavaScript pages specifically for bots — it sits in front of your existing app like a caching layer. Server-Side Rendering (SSR), on the other hand, rebuilds the entire page on the server for every request from both users and bots. Pre-rendering is a targeted workaround you can deploy in days; SSR is a full architectural shift that requires framework support (like Next.js or Nuxt.js) and deeper engineering investment.",
  },
  {
    question: "In 2026, can Google index a JavaScript site?",
    answer:
      "Google can render and index JavaScript content, but it comes with significant caveats. The Web Rendering Service (WRS) processes JS in a deferred queue, meaning there's a lag between crawling and indexing. For time-sensitive content — product launches, news, promotions — this delay can cost you critical visibility. Dynamic Rendering or SSR eliminates this lag by delivering ready-to-index HTML upfront.",
  },
  {
    question: "Are there requirements for using Pre-render for WordPress?",
    answer:
      "Standard WordPress sites (PHP-rendered) don't need prerendering because they already serve static HTML. However, if you're running a headless WordPress setup with a JavaScript frontend (React, Vue, or Next.js), then your site behaves like a Single Page Application (SPA) and faces all the same JS SEO challenges. In that case, prerendering or SSR becomes essential for proper indexation.",
  },
  {
    question: 'Is Dynamic Rendering considered "cloaking"?',
    answer:
      "No. Google has explicitly endorsed Dynamic Rendering as an acceptable technique for JavaScript-heavy sites. The key requirement is that the content served to bots must be substantively the same as what users see. Cloaking — serving entirely different content to manipulate rankings — is a violation. Dynamic Rendering simply delivers the same content in a more bot-friendly format.",
  },
] as const;

// Reviews / testimonials
export const REVIEWS = [
  {
    quote:
      "Their prerendering service cut our indexing time from 2 weeks to under 2 hours. Our organic traffic jumped 340% in 3 months.",
    author: "Marcus Chen",
    role: "CTO",
    company: "ShopStream (E-commerce SaaS)",
    rating: 5,
  },
  {
    quote:
      "We had a massive React SPA with 50K+ product pages invisible to Google. RenderReady had us fully indexed within a week — no frontend rewrite needed.",
    author: "Sarah Kowalski",
    role: "VP of Engineering",
    company: "ListingHub",
    rating: 5,
  },
  {
    quote:
      "The technical SEO audit alone was worth it. They found critical Soft 404 issues our team had missed for months, plus set up rendering that actually works.",
    author: "David Okafor",
    role: "Head of SEO",
    company: "TravelNow",
    rating: 5,
  },
] as const;

// Stats for social proof
export const STATS = [
  { value: "340%", label: "Avg. organic traffic increase" },
  { value: "< 2hrs", label: "Indexing time (from weeks)" },
  { value: "200+", label: "Engineering teams served" },
  { value: "99.9%", label: "Crawlability score achieved" },
] as const;
