import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";

const USE_CASES = [
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: "Large-Scale SPAs",
    description:
      "E-commerce or listing sites built on React/Vue/Angular where rewriting the entire frontend for Next.js or Nuxt.js (SSR) is too costly or technically impossible.",
    highlight: "50K+ page sites",
    color: "text-primary-500",
    bg: "bg-primary-50",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Legacy Codebases",
    description:
      "Older JS applications that cannot support server-side hydration but need immediate SEO visibility. No architectural rewrite required.",
    highlight: "Zero code changes",
    color: "text-secondary-500",
    bg: "bg-sky-50",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Budget Constraints",
    description:
      "When a frontend rewrite would take months of engineering time, prerendering can be implemented in just a few days — at a fraction of the cost.",
    highlight: "Days, not months",
    color: "text-accent-500",
    bg: "bg-emerald-50",
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="mt-20 scroll-mt-20">
      <SectionHeading
        id="use-cases-heading"
        as="h3"
        title="When Should You Use Prerendering?"
        subtitle="Not every site needs this. It's a critical solution for specific architectural scenarios:"
      />

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {USE_CASES.map((uc) => (
          <Card key={uc.title} variant="elevated" padding="lg" className="group">
            <div className={`inline-flex rounded-xl ${uc.bg} p-3 ${uc.color}`}>
              {uc.icon}
            </div>
            <h4 className="mt-4 text-lg font-bold text-slate-900">{uc.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {uc.description}
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              <span className={`h-1.5 w-1.5 rounded-full ${uc.color.replace("text-", "bg-")}`} aria-hidden="true" />
              {uc.highlight}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
