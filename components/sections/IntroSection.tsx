import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";

const PIPELINE_STEPS = [
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    step: "1",
    title: "Fetch",
    description: "Googlebot hits your server and grabs the raw code — HTML, CSS, and JavaScript files.",
    color: "text-secondary-500",
    bg: "bg-secondary-50",
    border: "border-secondary-200",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    step: "2",
    title: "Execute",
    description:
      "The Web Rendering Service (WRS) tries to make sense of your JavaScript, parsing the code to build the DOM.",
    color: "text-warning-500",
    bg: "bg-yellow-50",
    border: "border-yellow-200",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    step: "3",
    title: "Render & Index",
    description:
      "The final visual output gets analyzed, categorized, and dumped into the search index for ranking.",
    color: "text-accent-500",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
  },
];

export default function IntroSection() {
  return (
    <section id="what-is-rendering" className="scroll-mt-20">
      <SectionHeading
        id="what-is-rendering-heading"
        badge="Definitions & Entities"
        title='What Does "Rendering" Actually Mean?'
        subtitle="Think of website rendering as the translation layer. It is the technical process that turns raw lines of code — HTML, CSS, and JavaScript — into the visual, interactive interface users actually experience in their browser."
      />

      <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
        For SEO professionals, rendering is the gatekeeper: it determines whether a search bot
        successfully &ldquo;reads&rdquo; your content or just hits a blank wall. Google&apos;s path from finding
        your URL to ranking it isn&apos;t a straight line. The indexing pipeline is actually a{" "}
        <strong className="font-semibold text-slate-800">three-step grinder</strong>:
      </p>

      {/* Pipeline diagram */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {PIPELINE_STEPS.map((step, index) => (
          <Card key={step.title} variant="bordered" padding="md" className={`relative ${step.border}`}>
            {/* Connector arrow (visible between cards on desktop) */}
            {index < PIPELINE_STEPS.length - 1 && (
              <div className="absolute -right-3.5 top-1/2 z-10 hidden -translate-y-1/2 sm:block" aria-hidden="true">
                <svg className="h-6 w-6 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
                </svg>
              </div>
            )}

            <div className={`inline-flex rounded-xl ${step.bg} p-3 ${step.color}`}>
              {step.icon}
            </div>
            <div className="mt-4">
              <span className={`text-xs font-bold uppercase tracking-wider ${step.color}`}>
                Step {step.step}
              </span>
              <h4 className="mt-1 text-xl font-bold text-slate-900">{step.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
