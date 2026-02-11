import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";

const ARCHITECTURES = [
  {
    id: "csr",
    number: "1",
    title: "Client-Side Rendering (CSR)",
    tagline: "Browser does all the work",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    iconColor: "text-danger-500",
    iconBg: "bg-danger-50",
    mechanism:
      "JS is downloaded and executed by the browser, and the document is modified after the initial load.",
    seoRisk:
      "If the WRS times out, pages may never be indexed. CSR negatively affects INP (Interaction to Next Paint) because the main thread gets clogged with hydration tasks.",
    bestFor: "Gated dashboards, internal tools",
    rating: "low" as const,
  },
  {
    id: "ssr",
    number: "2",
    title: "Server-Side Rendering (SSR)",
    tagline: "Server builds every page on request",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
    iconColor: "text-accent-500",
    iconBg: "bg-emerald-50",
    mechanism:
      "Frameworks like Next.js or Nuxt.js run the logic on a Node.js server, compile the data, and ship the final markup for every request.",
    seoRisk:
      "Bots get instant access to content, meta tags, and links. The gold standard for dynamic news portals or large e-commerce feeds. Drawback: slower TTFB since the server builds the page before responding.",
    bestFor: "News sites, e-commerce feeds",
    rating: "excellent" as const,
  },
  {
    id: "ssg",
    number: "3",
    title: "Static Site Generation (SSG)",
    tagline: "Pre-built at deploy time",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    iconColor: "text-secondary-500",
    iconBg: "bg-sky-50",
    mechanism:
      "The build process generates static HTML files for every route. When a user visits, the server just serves the file — no calculation needed.",
    seoRisk:
      "Unbeatable performance, near-zero TTFB, and 100% crawlability. Drawback: doesn't scale well for sites with millions of pages or real-time data.",
    bestFor: "Blogs, landing pages, docs",
    rating: "excellent" as const,
  },
  {
    id: "dynamic",
    number: "4",
    title: "Dynamic Rendering",
    tagline: 'The "Swiss Army Knife" for JS sites',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
    iconColor: "text-primary-500",
    iconBg: "bg-primary-50",
    mechanism:
      "The server sniffs the User-Agent. Human users get the standard CSR version. Bots (Googlebot/Bingbot) are served a static HTML snapshot via pre-rendering middleware.",
    seoRisk:
      "Excellent SEO visibility with fast cached responses. This is the exact business model behind services like Prerender.io — which we dissect below.",
    bestFor: "Legacy SPAs, large-scale apps",
    rating: "excellent" as const,
  },
];

const ratingColors = {
  excellent: "bg-accent-500",
  low: "bg-danger-500",
};

export default function RenderingArchitectures() {
  return (
    <section id="rendering-architectures" className="mt-20 scroll-mt-20">
      <SectionHeading
        id="rendering-architectures-heading"
        badge="Technical Comparison"
        title="Core Rendering Architectures"
        subtitle="Picking a rendering strategy is always a balancing act between UX speed, server costs, and bot accessibility. Here are the four architectures that matter for SEO right now."
      />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {ARCHITECTURES.map((arch) => (
          <Card key={arch.id} variant="elevated" padding="lg" className="group relative overflow-hidden">
            {/* Subtle gradient accent top border */}
            <div
              className={`absolute left-0 right-0 top-0 h-1 ${ratingColors[arch.rating]}`}
              aria-hidden="true"
            />

            {/* Header */}
            <div className="flex items-start gap-4">
              <div className={`flex-shrink-0 rounded-xl ${arch.iconBg} p-3 ${arch.iconColor}`}>
                {arch.icon}
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Architecture {arch.number}
                </span>
                <h3 className="mt-1 text-lg font-bold text-slate-900">
                  {arch.title}
                </h3>
                <p className="text-sm italic text-slate-500">{arch.tagline}</p>
              </div>
            </div>

            {/* Mechanism */}
            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                How it Works
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {arch.mechanism}
              </p>
            </div>

            {/* SEO Impact */}
            <div className="mt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                SEO Impact
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {arch.seoRisk}
              </p>
            </div>

            {/* Best For tag */}
            <div className="mt-5 flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${ratingColors[arch.rating]}`} aria-hidden="true" />
              <span className="text-xs font-semibold text-slate-500">
                Best for: {arch.bestFor}
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* Dynamic rendering visual explanation */}
      <Card variant="bordered" padding="lg" className="mt-10 border-primary-200 bg-primary-50/30">
        <h3 className="text-lg font-bold text-slate-900">
          How Dynamic Rendering Routes Requests
        </h3>
        <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-0">
          {/* Incoming request */}
          <div className="flex flex-col items-center rounded-xl bg-white px-5 py-4 shadow-sm border border-slate-200 text-center">
            <svg className="h-6 w-6 text-slate-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
            </svg>
            <span className="text-sm font-semibold text-slate-700">Incoming Request</span>
          </div>

          {/* Arrow */}
          <svg className="h-6 w-8 text-slate-300 rotate-90 sm:rotate-0 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
          </svg>

          {/* User-Agent check */}
          <div className="flex flex-col items-center rounded-xl bg-primary-100 px-5 py-4 border border-primary-200 text-center">
            <svg className="h-6 w-6 text-primary-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-sm font-bold text-primary-700">Detect User-Agent</span>
          </div>

          {/* Fork arrows */}
          <div className="flex flex-col items-center gap-3 sm:flex-col sm:gap-2 flex-shrink-0">
            <svg className="h-6 w-8 text-slate-300 rotate-90 sm:rotate-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
            </svg>
          </div>

          {/* Two outcomes */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 shadow-sm border border-slate-200">
              <span className="text-lg" aria-hidden="true">👤</span>
              <div>
                <p className="text-xs font-bold text-slate-500">Human User</p>
                <p className="text-sm font-semibold text-slate-700">Standard CSR</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-accent-50 px-4 py-2.5 border border-accent-200">
              <span className="text-lg" aria-hidden="true">🤖</span>
              <div>
                <p className="text-xs font-bold text-accent-600">Bot / Crawler</p>
                <p className="text-sm font-semibold text-accent-700">Pre-rendered HTML</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
