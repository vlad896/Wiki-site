import SectionHeading from "@/components/ui/SectionHeading";
import FrameworkTabs from "@/components/ui/FrameworkTabs";
import Card from "@/components/ui/Card";

/* ── React tab content ─────────────────────────────────── */
function ReactContent() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Problem */}
      <Card variant="bordered" padding="md" className="border-danger-200 bg-red-50/30">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-2.5 w-2.5 rounded-full bg-danger-500" aria-hidden="true" />
          <h4 className="text-sm font-bold uppercase tracking-wide text-danger-600">The Problem</h4>
        </div>
        <p className="text-sm leading-relaxed text-slate-700">
          Standard React apps render an empty root{" "}
          <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-primary-600 border border-slate-200">
            &lt;div&gt;
          </code>
          . Metadata is often missing or remains static across all pages. React Router may send{" "}
          <strong>200 OK</strong> for missing pages (Soft 404), confusing crawlers.
        </p>
      </Card>

      {/* Solution */}
      <Card variant="bordered" padding="md" className="border-accent-200 bg-emerald-50/30">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-2.5 w-2.5 rounded-full bg-accent-500" aria-hidden="true" />
          <h4 className="text-sm font-bold uppercase tracking-wide text-accent-600">The Solution</h4>
        </div>
        <ul className="space-y-3 text-sm leading-relaxed text-slate-700">
          <li className="flex gap-2">
            <span className="mt-1 flex-shrink-0 text-accent-500" aria-hidden="true">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            </span>
            <span><strong>Meta Tags:</strong> Use React Helmet (or react-helmet-async) to inject distinct &lt;title&gt; and &lt;meta description&gt; per route.</span>
          </li>
          <li className="flex gap-2">
            <span className="mt-1 flex-shrink-0 text-accent-500" aria-hidden="true">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            </span>
            <span><strong>Architecture:</strong> Ideally migrate to Next.js for native SSR. If not feasible, implement Dynamic Rendering via middleware.</span>
          </li>
          <li className="flex gap-2">
            <span className="mt-1 flex-shrink-0 text-accent-500" aria-hidden="true">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            </span>
            <span><strong>Status Codes:</strong> Ensure React Router correctly returns 404 headers for missing pages — not a 200 OK with a visual error component.</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}

/* ── Angular tab content ───────────────────────────────── */
function AngularContent() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card variant="bordered" padding="md" className="border-danger-200 bg-red-50/30">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-2.5 w-2.5 rounded-full bg-danger-500" aria-hidden="true" />
          <h4 className="text-sm font-bold uppercase tracking-wide text-danger-600">The Problem</h4>
        </div>
        <p className="text-sm leading-relaxed text-slate-700">
          Angular is a heavyweight framework that can exhaust crawl budgets quickly.
          Two-way data binding and heavy initial bundle sizes slow down the &ldquo;Execute&rdquo;
          phase of Google&apos;s pipeline dramatically.
        </p>
      </Card>

      <Card variant="bordered" padding="md" className="border-accent-200 bg-emerald-50/30">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-2.5 w-2.5 rounded-full bg-accent-500" aria-hidden="true" />
          <h4 className="text-sm font-bold uppercase tracking-wide text-accent-600">The Solution</h4>
        </div>
        <ul className="space-y-3 text-sm leading-relaxed text-slate-700">
          <li className="flex gap-2">
            <span className="mt-1 flex-shrink-0 text-accent-500" aria-hidden="true">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            </span>
            <span><strong>Angular Universal:</strong> Official SSR solution. Pre-renders pages on the server. Complex for existing apps but essential for SEO.</span>
          </li>
          <li className="flex gap-2">
            <span className="mt-1 flex-shrink-0 text-accent-500" aria-hidden="true">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            </span>
            <span><strong>Title/Meta Services:</strong> Use built-in Title and Meta services from @angular/platform-browser for dynamic tag updates.</span>
          </li>
          <li className="flex gap-2">
            <span className="mt-1 flex-shrink-0 text-accent-500" aria-hidden="true">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            </span>
            <span><strong>Lazy Loading:</strong> Implement module lazy loading to reduce initial JS payload, helping bots reach content faster.</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}

/* ── Vue tab content ───────────────────────────────────── */
function VueContent() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card variant="bordered" padding="md" className="border-danger-200 bg-red-50/30">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-2.5 w-2.5 rounded-full bg-danger-500" aria-hidden="true" />
          <h4 className="text-sm font-bold uppercase tracking-wide text-danger-600">The Problem</h4>
        </div>
        <p className="text-sm leading-relaxed text-slate-700">
          Vue offers better baseline performance but still suffers from client-side limitations.
          Like React, a vanilla Vue app relies heavily on client-side hydration. Hydration
          mismatches can cause CLS (Cumulative Layout Shift) and re-rendering penalties.
        </p>
      </Card>

      <Card variant="bordered" padding="md" className="border-accent-200 bg-emerald-50/30">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-2.5 w-2.5 rounded-full bg-accent-500" aria-hidden="true" />
          <h4 className="text-sm font-bold uppercase tracking-wide text-accent-600">The Solution</h4>
        </div>
        <ul className="space-y-3 text-sm leading-relaxed text-slate-700">
          <li className="flex gap-2">
            <span className="mt-1 flex-shrink-0 text-accent-500" aria-hidden="true">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            </span>
            <span><strong>Nuxt.js:</strong> The standard for Vue SSR. Handles meta tags (via useHead) and routing automatically with zero configuration.</span>
          </li>
          <li className="flex gap-2">
            <span className="mt-1 flex-shrink-0 text-accent-500" aria-hidden="true">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            </span>
            <span><strong>Vue Meta:</strong> For non-Nuxt projects, this library is essential for managing the document head dynamically.</span>
          </li>
          <li className="flex gap-2">
            <span className="mt-1 flex-shrink-0 text-accent-500" aria-hidden="true">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            </span>
            <span><strong>Hydration Mismatch:</strong> Watch for discrepancies between server-rendered HTML and client DOM, which cause layout shifts and re-rendering penalties.</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}

/* ── Tab icons ─────────────────────────────────────────── */
const ReactIcon = (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="2.5" />
    <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 12 12)" />
  </svg>
);

const AngularIcon = (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L3 6.5l1.4 11.4L12 22l7.6-4.1L21 6.5 12 2zm0 2.2l6.5 3.5-.9 7.1L12 18.3l-5.6-3.5-.9-7.1L12 4.2zM12 7l-3.5 8h1.4l.7-1.8h2.8l.7 1.8h1.4L12 7zm0 2.7l1 2.6h-2l1-2.6z" />
  </svg>
);

const VueIcon = (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M2 3h3.5L12 14.5 18.5 3H22L12 21 2 3zm5 0h3l2 3.5L14 3h3l-5 8.5L7 3z" />
  </svg>
);

/* ── Main component ────────────────────────────────────── */
export default function FrameworkOptimization() {
  const tabs = [
    { id: "react", label: "React", icon: ReactIcon, content: <ReactContent /> },
    { id: "angular", label: "Angular", icon: AngularIcon, content: <AngularContent /> },
    { id: "vue", label: "Vue.js", icon: VueIcon, content: <VueContent /> },
  ];

  return (
    <section id="framework-optimization" className="mt-20 scroll-mt-20">
      <SectionHeading
        id="framework-optimization-heading"
        badge="Framework Specifics"
        title="Optimizing JavaScript Frameworks for SEO"
        subtitle='Different frameworks have unique quirks when it comes to SEO. Here&apos;s how to handle the "Big Three" effectively.'
      />

      <div className="mt-8">
        <FrameworkTabs tabs={tabs} />
      </div>
    </section>
  );
}
