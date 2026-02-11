import { STATS, SITE_CONFIG } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-surface-dark"
      aria-labelledby="hero-heading"
    >
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Gradient orbs */}
        <div className="absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-primary-600/15 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-secondary-500/10 blur-[120px]" />
        <div className="absolute left-1/2 top-1/3 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-primary-500/8 blur-[80px]" />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8 lg:pb-32 lg:pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Text content */}
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-500/30 bg-primary-500/10 px-4 py-1.5">
              <span className="h-2 w-2 animate-pulse-subtle rounded-full bg-accent-400" aria-hidden="true" />
              <span className="text-sm font-medium text-primary-300">
                2026 Definitive Guide
              </span>
            </div>

            {/* H1 */}
            <h1
              id="hero-heading"
              className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              JavaScript SEO &amp;{" "}
              <span className="bg-gradient-to-r from-primary-400 via-secondary-400 to-accent-400 bg-clip-text text-transparent">
                Rendering
              </span>
              : The Definitive Guide
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-lg leading-relaxed text-slate-300 sm:text-xl">
              Master SSR, CSR, Dynamic Rendering &amp; Prerendering. Learn how to make your JavaScript site
              fully visible to Google, optimize Core Web Vitals, and stop leaving organic traffic on the table.
            </p>

            {/* Author attribution */}
            <div className="mt-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600/40 text-sm font-bold text-primary-300">
                {SITE_CONFIG.authorRole.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium text-white">By {SITE_CONFIG.author}</p>
                <p className="text-xs text-slate-400">{SITE_CONFIG.authorRole}</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="#contact" variant="primary" size="lg">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Get Free Rendering Audit
              </Button>
              <Button href="#part-1" variant="ghost" size="lg" className="text-slate-300 hover:text-white hover:bg-white/10 border border-slate-600 hover:border-slate-500">
                Read the Guide
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </Button>
            </div>
          </div>

          {/* Right: Decorative code/rendering visual */}
          <div className="hidden lg:block" aria-hidden="true">
            <div className="relative">
              {/* Floating "before" card - CSR problem */}
              <div className="absolute -left-4 -top-4 z-20 rounded-xl border border-danger-500/30 bg-surface-darker/90 p-4 shadow-2xl backdrop-blur-sm">
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-danger-500" />
                  <span className="text-xs font-semibold text-danger-400">CSR — What Google sees</span>
                </div>
                <pre className="font-mono text-xs leading-relaxed text-slate-400">
                  <code>
                    <span className="text-secondary-400">&lt;body&gt;</span>{"\n"}
                    {"  "}<span className="text-secondary-400">&lt;div</span> <span className="text-warning-400">id</span>=<span className="text-accent-400">&quot;root&quot;</span><span className="text-secondary-400">&gt;&lt;/div&gt;</span>{"\n"}
                    {"  "}<span className="text-slate-600">{"<!-- Empty! -->"}</span>{"\n"}
                    <span className="text-secondary-400">&lt;/body&gt;</span>
                  </code>
                </pre>
              </div>

              {/* Main visual card */}
              <div className="rounded-2xl border border-slate-700/60 bg-gradient-to-br from-surface-darker to-slate-800 p-6 shadow-2xl">
                {/* Terminal header */}
                <div className="mb-4 flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500/80" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <span className="h-3 w-3 rounded-full bg-green-500/80" />
                  <span className="ml-3 text-xs text-slate-500">rendering-pipeline.ts</span>
                </div>
                {/* Pseudo code */}
                <pre className="font-mono text-sm leading-relaxed">
                  <code>
                    <span className="text-slate-500">{"// Google's Indexing Pipeline"}</span>{"\n"}
                    <span className="text-primary-400">const</span> <span className="text-white">pipeline</span> = {"{"}{"\n"}
                    {"  "}<span className="text-accent-400">1</span>: <span className="text-warning-400">&quot;Fetch&quot;</span>,     <span className="text-slate-500">{"// Googlebot hits URL"}</span>{"\n"}
                    {"  "}<span className="text-accent-400">2</span>: <span className="text-warning-400">&quot;Execute&quot;</span>,   <span className="text-slate-500">{"// WRS runs JavaScript"}</span>{"\n"}
                    {"  "}<span className="text-accent-400">3</span>: <span className="text-warning-400">&quot;Render&quot;</span>,    <span className="text-slate-500">{"// Build the DOM"}</span>{"\n"}
                    {"  "}<span className="text-accent-400">4</span>: <span className="text-warning-400">&quot;Index&quot;</span>,     <span className="text-slate-500">{"// Add to search index"}</span>{"\n"}
                    {"};"}{"\n\n"}
                    <span className="text-primary-400">if</span> (<span className="text-white">prerendered</span>) {"{"}{"\n"}
                    {"  "}<span className="text-slate-500">{"// Skip steps 2-3 entirely"}</span>{"\n"}
                    {"  "}<span className="text-accent-400">index</span>(<span className="text-warning-400">&quot;instantly&quot;</span>); <span className="text-accent-400">{"// ✓"}</span>{"\n"}
                    {"}"}
                  </code>
                </pre>
              </div>

              {/* Floating "after" card - SSR/Prerender result */}
              <div className="absolute -bottom-4 -right-4 z-20 rounded-xl border border-accent-500/30 bg-surface-darker/90 p-4 shadow-2xl backdrop-blur-sm">
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent-500" />
                  <span className="text-xs font-semibold text-accent-400">Prerendered — Full HTML</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-accent-500/10 p-2">
                    <svg className="h-6 w-6 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">100% Crawlable</p>
                    <p className="text-xs text-slate-400">Indexed in &lt; 2 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 gap-6 border-t border-slate-700/50 pt-10 sm:grid-cols-4 sm:gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-extrabold text-white sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
