import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TableOfContents from "@/components/sections/TableOfContents";
import IntroSection from "@/components/sections/IntroSection";
import JsSeoProblem from "@/components/sections/JsSeoProblem";
import RenderingArchitectures from "@/components/sections/RenderingArchitectures";
import ComparisonMatrix from "@/components/sections/ComparisonMatrix";
import PrerenderingDeepDive from "@/components/sections/PrerenderingDeepDive";
import UseCases from "@/components/sections/UseCases";
import ServiceComparison from "@/components/sections/ServiceComparison";
import FrameworkOptimization from "@/components/sections/FrameworkOptimization";
import Troubleshooting from "@/components/sections/Troubleshooting";
import CoreWebVitals from "@/components/sections/CoreWebVitals";
import CodeExamples from "@/components/sections/CodeExamples";
import ReviewsBlock from "@/components/sections/ReviewsBlock";
import FAQSection from "@/components/sections/FAQSection";
import Conclusion from "@/components/sections/Conclusion";
import CTABanner from "@/components/ui/CTABanner";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        {/* Hero */}
        <Hero />

        {/* Content area with TOC sidebar */}
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-12 xl:grid-cols-[1fr_240px]">
            {/* Main content column */}
            <article className="content-section min-w-0">
              {/* ========== Part 1 ========== */}
              <div id="part-1" className="scroll-mt-20">
                <span className="inline-block rounded-full bg-slate-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Part 1
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Strategic Setup &amp; The Rendering Landscape
                </h2>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
                  Before diving into solutions, you need to understand the problem.
                  This section covers the foundational concepts behind how search engines
                  process JavaScript and the four architectures that power the modern web.
                </p>
              </div>

              <IntroSection />
              <JsSeoProblem />
              <RenderingArchitectures />
              <ComparisonMatrix />

              {/* CTA after Part 1 */}
              <div className="mt-16">
                <CTABanner
                  headline="Is your JavaScript site invisible to Google?"
                  description="Get a free rendering audit from our engineering team. We'll show you exactly what Googlebot sees — and what it's missing."
                  primaryLabel="Get Free Rendering Audit"
                  primaryHref="#contact"
                  secondaryLabel="See How It Works"
                  secondaryHref="#prerendering-deep-dive"
                  variant="gradient"
                />
              </div>

              {/* ========== Part 2 ========== */}
              <div id="part-2" className="mt-20 scroll-mt-20">
                <span className="inline-block rounded-full bg-slate-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Part 2
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Prerendering Deep Dive &amp; Framework Optimization
                </h2>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
                  Now that you understand the rendering landscape, let&apos;s go deep on the most
                  practical solution for existing JavaScript sites — and how to optimize the
                  three most popular frameworks for search engines.
                </p>
              </div>

              <PrerenderingDeepDive />
              <UseCases />
              <ServiceComparison />
              <FrameworkOptimization />

              {/* CTA after Part 2 */}
              <div className="mt-16">
                <CTABanner
                  headline="Need help with your React, Angular, or Vue SEO?"
                  description="Our engineers specialize in framework-specific rendering solutions. No rewrite needed — we work with your existing codebase."
                  primaryLabel="Talk to an Engineer"
                  primaryHref="#contact"
                  variant="dark"
                />
              </div>

              {/* ========== Part 3 ========== */}
              <div id="part-3" className="mt-20 scroll-mt-20">
                <span className="inline-block rounded-full bg-slate-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Part 3
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Troubleshooting, Core Web Vitals &amp; Conclusion
                </h2>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
                  Now let&apos;s get practical. This section covers how to diagnose rendering
                  issues, the direct link between rendering strategy and Core Web Vitals,
                  and production-ready implementation code.
                </p>
              </div>

              <Troubleshooting />
              <CoreWebVitals />
              <CodeExamples />

              {/* Conclusion */}
              <Conclusion />
            </article>

            {/* TOC sidebar */}
            <aside className="hidden xl:block">
              <TableOfContents />
            </aside>
          </div>
        </div>

        {/* Reviews — full-width dark section outside the article grid */}
        <ReviewsBlock />

        {/* FAQ — full-width section */}
        <FAQSection />

        {/* Final CTA */}
        <section id="contact" className="scroll-mt-20 pb-20 sm:pb-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <CTABanner
              headline="Don't let your code hide your content."
              description="Take control of your rendering pipeline today. Get a free audit from our engineering team — we'll show you exactly what Google sees and build a plan to fix it."
              primaryLabel="Start Free Audit"
              primaryHref="mailto:hello@renderready.io"
              secondaryLabel="View Our Services"
              secondaryHref="#service-comparison"
              variant="gradient"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
