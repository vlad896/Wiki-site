import SectionHeading from "@/components/ui/SectionHeading";
import StepIndicator from "@/components/ui/StepIndicator";
import Card from "@/components/ui/Card";

const PRERENDER_STEPS = [
  {
    number: 1,
    title: "Detection",
    description:
      "Your web server (Nginx, Apache, Node.js) identifies a crawler by its User-Agent string (e.g., Googlebot, bingbot, Twitterbot).",
  },
  {
    number: 2,
    title: "Proxying",
    description:
      "Instead of serving the regular JS-heavy index.html, the request is proxied to the prerendering middleware.",
  },
  {
    number: 3,
    title: "Snapshot",
    description:
      "The middleware triggers a headless browser (usually Chrome), executes all JavaScript, waits for API calls, and captures a static HTML snapshot.",
  },
  {
    number: 4,
    title: "Delivery",
    description:
      "The fully constructed HTML is sent back to the bot. It sees text, links, and metadata without running any JS.",
  },
];

export default function PrerenderingDeepDive() {
  return (
    <section id="prerendering-deep-dive" className="scroll-mt-20">
      <SectionHeading
        id="prerendering-deep-dive-heading"
        badge="The SEO Weapon"
        title="Prerendering: How It Actually Works"
        subtitle="Prerendering isn't a rendering 'method' like SSR or CSR — it's a middleware strategy. An implementation of Dynamic Rendering that acts as a bridge between modern JavaScript frameworks and search engine crawlers."
      />

      <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
        Prerender services create a headless browser that operates on your server. When a bot
        arrives, it gets a fully-rendered HTML page instead of an empty JavaScript shell. Here&apos;s the
        exact flow:
      </p>

      {/* 4-step flow */}
      <div className="mt-12">
        <StepIndicator steps={PRERENDER_STEPS} />
      </div>

      {/* Technical note */}
      <Card variant="bordered" padding="md" className="mt-10 border-secondary-200 bg-sky-50/40">
        <div className="flex gap-3">
          <div className="flex-shrink-0">
            <svg
              className="h-6 w-6 text-secondary-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-secondary-700">Technical Note</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              This process essentially creates a <strong>&ldquo;cached&rdquo;</strong> version
              of your site specifically for bots, drastically reducing{" "}
              <strong>Crawl Budget consumption</strong> and eliminating the
              &ldquo;deferred indexing&rdquo; queue. Bot requests are served in milliseconds
              instead of seconds.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}
