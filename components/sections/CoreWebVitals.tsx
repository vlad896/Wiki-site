import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";

const VITALS = [
  {
    metric: "LCP",
    fullName: "Largest Contentful Paint",
    target: "< 2.5s",
    description:
      "Client-Side Rendering often hurts LCP because the browser must download, parse, and execute JS before the main content appears.",
    solution:
      "SSR and Prerendering solve this by delivering the main content in the initial HTML payload, significantly boosting LCP scores.",
    iconColor: "text-accent-500",
    bgColor: "bg-accent-500",
    bgLight: "bg-emerald-50",
    barWidth: "w-[85%]",
  },
  {
    metric: "CLS",
    fullName: "Cumulative Layout Shift",
    target: "< 0.1",
    description:
      "Late-loading elements (ads, images, dynamic widgets) injected via JavaScript often cause layout shifts that frustrate users.",
    solution:
      "SSR helps stabilize the layout by defining dimensions in the initial HTML. Always set explicit width/height on images and embeds.",
    iconColor: "text-secondary-500",
    bgColor: "bg-secondary-500",
    bgLight: "bg-sky-50",
    barWidth: "w-[92%]",
  },
  {
    metric: "INP",
    fullName: "Interaction to Next Paint",
    target: "< 200ms",
    description:
      "Heavy hydration processes can block the main thread, making the page unresponsive to user clicks for several seconds.",
    solution:
      'Optimize JS bundles and use Partial Hydration (or "Island Architecture" like Astro) to hydrate only interactive components.',
    iconColor: "text-primary-500",
    bgColor: "bg-primary-500",
    bgLight: "bg-primary-50",
    barWidth: "w-[78%]",
  },
];

export default function CoreWebVitals() {
  return (
    <section id="core-web-vitals" className="mt-20 scroll-mt-20">
      <SectionHeading
        id="core-web-vitals-heading"
        badge="Performance"
        title="Rendering's Impact on Core Web Vitals"
        subtitle="In 2026, Core Web Vitals are a mature ranking factor. Your rendering strategy directly correlates with these metrics."
      />

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {VITALS.map((vital) => (
          <Card key={vital.metric} variant="elevated" padding="lg" className="flex flex-col">
            {/* Metric header */}
            <div className="flex items-center justify-between">
              <div className={`inline-flex rounded-xl ${vital.bgLight} px-4 py-2`}>
                <span className={`text-2xl font-extrabold ${vital.iconColor}`}>
                  {vital.metric}
                </span>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">
                Target: {vital.target}
              </span>
            </div>

            <p className="mt-1 text-sm font-medium text-slate-400">{vital.fullName}</p>

            {/* Visual performance bar */}
            <div className="mt-5" aria-hidden="true">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                <span>With prerendering</span>
                <span className={`font-semibold ${vital.iconColor}`}>Optimized</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100">
                <div
                  className={`h-2.5 rounded-full ${vital.bgColor} ${vital.barWidth} transition-all duration-1000`}
                />
              </div>
            </div>

            {/* Problem */}
            <div className="mt-5 flex-1">
              <h4 className="text-xs font-bold uppercase tracking-wide text-slate-400">
                The Impact
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {vital.description}
              </p>
            </div>

            {/* Solution */}
            <div className="mt-4 rounded-lg border border-accent-200 bg-emerald-50/50 p-3">
              <p className="text-xs font-bold uppercase tracking-wide text-accent-600">
                How Prerendering Helps
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                {vital.solution}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
