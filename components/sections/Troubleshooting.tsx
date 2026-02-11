import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";

const VERIFICATION_TOOLS = [
  {
    name: "Google Search Console (URL Inspection)",
    description:
      'The gold standard. Use the "View Crawled Page" > "HTML" tab. If your content isn\'t in the HTML source here, it\'s not indexed.',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    color: "text-primary-500",
    bg: "bg-primary-50",
  },
  {
    name: "Mobile-Friendly Test",
    description:
      "A quick way to see a visual screenshot of how Google renders your page on mobile devices.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    color: "text-secondary-500",
    bg: "bg-sky-50",
  },
  {
    name: "Rich Results Test",
    description:
      "Verifies if your structured data (JSON-LD) is readable and will produce rich snippets in SERPs.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    color: "text-accent-500",
    bg: "bg-emerald-50",
  },
  {
    name: "Screaming Frog SEO Spider",
    description:
      'Configure it to "JavaScript Rendering" mode. Compare "Source" vs. "Rendered" tabs to spot discrepancies.',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: "text-warning-500",
    bg: "bg-yellow-50",
  },
];

export default function Troubleshooting() {
  return (
    <section id="troubleshooting" className="scroll-mt-20">
      <SectionHeading
        id="troubleshooting-heading"
        badge="Diagnostics"
        title="Technical Troubleshooting & Diagnostics"
        subtitle='Implementing rendering solutions isn&apos;t "set it and forget it." Technical SEOs must constantly monitor how bots interact with the site.'
      />

      {/* Soft 404 + Crawl Budget — two columns */}
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {/* Soft 404 */}
        <Card variant="elevated" padding="lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-danger-50 text-danger-500">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900">Soft 404 Errors in SPAs</h3>
          </div>

          <p className="text-sm leading-relaxed text-slate-600">
            In a typical server setup, a missing page issues a{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-danger-600">
              404 Not Found
            </code>{" "}
            HTTP header. In a Single Page Application, the router might show a &ldquo;Page Not Found&rdquo;
            component, but the server responds with{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-danger-600">
              200 OK
            </code>.
          </p>

          <div className="mt-4 rounded-lg border border-danger-200 bg-red-50/50 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-danger-600">Negative Effects</p>
            <p className="mt-1 text-sm text-slate-700">
              Google continues crawling these useless pages, wasting your crawl budget and
              negatively impacting your index quality.
            </p>
          </div>

          <div className="mt-4 rounded-lg border border-accent-200 bg-emerald-50/50 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-accent-600">The Fix</p>
            <p className="mt-1 text-sm text-slate-700">
              Configure your server (or prerendering middleware) to identify bad routes and
              return a proper{" "}
              <code className="rounded bg-white px-1 py-0.5 font-mono text-xs text-accent-700 border border-accent-200">
                404
              </code>{" "}
              HTTP header alongside the visual error component.
            </p>
          </div>
        </Card>

        {/* Crawl Budget */}
        <Card variant="elevated" padding="lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning-400/10 text-warning-500">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900">Crawl Budget Optimization</h3>
          </div>

          <p className="text-sm leading-relaxed text-slate-600">
            Crawl budget is the number of pages Googlebot is willing and able to crawl on your
            site. Heavy JavaScript execution consumes more processing power on Google&apos;s end,
            leading to a reduced crawl rate.
          </p>

          <div className="mt-4 space-y-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Symptom</p>
              <p className="mt-1 text-sm text-slate-700">
                New content takes days or weeks to appear in search results.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Diagnosis</p>
              <p className="mt-1 text-sm text-slate-700">
                Use <strong>Log File Analysis</strong>. Look for the time lag between Googlebot
                requesting a page and that page appearing in the index.
              </p>
            </div>
            <div className="rounded-lg border border-accent-200 bg-emerald-50/50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-accent-600">Remedy</p>
              <p className="mt-1 text-sm text-slate-700">
                Prerendering drastically reduces the computational cost for Google, often leading
                to a direct increase in crawl frequency and depth.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Verification Tools */}
      <div className="mt-12">
        <h3 className="text-xl font-bold text-slate-900">
          How to Verify Google Sees Your Content
        </h3>
        <p className="mt-2 text-base text-slate-600">
          Don&apos;t guess — verify. Here are the tools you need:
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {VERIFICATION_TOOLS.map((tool) => (
            <div
              key={tool.name}
              className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md"
            >
              <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${tool.bg} ${tool.color}`}>
                {tool.icon}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">{tool.name}</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-500">
                  {tool.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
