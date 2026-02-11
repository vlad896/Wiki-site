import SectionHeading from "@/components/ui/SectionHeading";
import ComparisonTable from "@/components/ui/ComparisonTable";
import { SERVICE_COMPARISON, SITE_CONFIG } from "@/lib/constants";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function ServiceComparison() {
  return (
    <section id="service-comparison" className="mt-20 scroll-mt-20">
      <SectionHeading
        id="service-comparison-heading"
        badge="Build vs. Buy"
        title="Prerender.io vs. Self-Hosted vs. RenderReady"
        subtitle="While Prerender.io is the market incumbent, it isn't the only game in town. Engineering teams often weigh the 'Build vs. Buy' decision."
      />

      <div className="mt-8">
        <ComparisonTable
          headers={SERVICE_COMPARISON.headers}
          rows={SERVICE_COMPARISON.rows}
          highlightColumn={3}
        />
      </div>

      {/* RenderReady value prop card */}
      <Card variant="gradient" padding="lg" className="mt-10">
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <div className="flex-shrink-0">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <svg
                className="h-8 w-8 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white">
              Why {SITE_CONFIG.name}?
            </h3>
            <p className="mt-2 text-base leading-relaxed text-white/80">
              We combine the speed of a SaaS solution with the customization of self-hosted —
              at the best price point. Cloud-native architecture with smart cache invalidation,
              expert engineering support, and optimized configs that deploy in hours, not weeks.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Button
              href="#contact"
              variant="secondary"
              size="lg"
              className="bg-white text-primary-700 hover:bg-white/90 shadow-none"
            >
              Get Started
            </Button>
          </div>
        </div>
      </Card>
    </section>
  );
}
