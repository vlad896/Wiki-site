import SectionHeading from "@/components/ui/SectionHeading";
import ComparisonTable from "@/components/ui/ComparisonTable";
import { RENDERING_COMPARISON } from "@/lib/constants";

export default function ComparisonMatrix() {
  return (
    <section id="comparison-matrix" className="mt-20 scroll-mt-20">
      <SectionHeading
        id="comparison-matrix-heading"
        badge="At a Glance"
        title="Rendering Strategies Comparison Matrix"
        subtitle="A side-by-side comparison of SEO visibility, performance, implementation complexity, and best use cases for each rendering architecture."
      />

      <div className="mt-8">
        <ComparisonTable
          headers={RENDERING_COMPARISON.headers}
          rows={RENDERING_COMPARISON.rows}
        />
      </div>

      {/* Key takeaway */}
      <div className="mt-8 flex gap-4 rounded-xl border border-primary-200 bg-primary-50/50 p-5">
        <div className="flex-shrink-0">
          <svg className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-semibold text-primary-800">Key Takeaway</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-700">
            For SEO, <strong>SSR, SSG, and Dynamic Rendering</strong> all deliver excellent
            visibility. The choice depends on your specific constraints: SSR for dynamic data,
            SSG for static content, and Dynamic Rendering for existing SPAs where a full
            rewrite isn&apos;t feasible.
          </p>
        </div>
      </div>
    </section>
  );
}
