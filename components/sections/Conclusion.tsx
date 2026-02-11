import Card from "@/components/ui/Card";

export default function Conclusion() {
  return (
    <section className="mt-16 mb-4">
      <Card variant="bordered" padding="lg" className="border-slate-300 bg-slate-50">
        <div className="flex gap-4">
          <div className="hidden flex-shrink-0 sm:block">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100">
              <svg
                className="h-6 w-6 text-primary-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Conclusion: Future-Proofing Your JS SEO
            </h3>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                The web is becoming increasingly interactive, and JavaScript isn&apos;t going anywhere.
                While search engines have improved their rendering capabilities, relying solely on
                Google&apos;s ability to execute your code is a{" "}
                <strong className="text-slate-800">risky strategy</strong> for any serious business.
              </p>
              <p>
                Whether you choose{" "}
                <strong className="text-slate-800">Server-Side Rendering (SSR)</strong> for a new
                project or{" "}
                <strong className="text-slate-800">Dynamic Rendering (Prerendering)</strong> for
                an existing application, the goal remains the same: minimize friction for search
                bots. By serving fast, clean, and accessible HTML, you ensure your content is
                indexed quickly, your crawl budget is maximized, and your rankings reflect the true
                quality of your work.
              </p>
              <p className="text-lg font-semibold text-slate-900">
                Don&apos;t let your code hide your content. Take control of your rendering
                pipeline today.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
