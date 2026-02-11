import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import CodeBlock from "@/components/ui/CodeBlock";

const EMPTY_SHELL_CODE = `<body>
  <div id="root"></div>
  <script src="app.js"></script>
</body>`;

export default function JsSeoProblem() {
  return (
    <section id="js-seo-problem" className="mt-20 scroll-mt-20">
      <SectionHeading
        id="js-seo-problem-heading"
        badge="The Core Problem"
        title="Why Google Might Be Blind to Your Site"
        subtitle="Frameworks like React, Vue, and Angular run the web. But while they create fluid, app-like user experiences, they introduce a massive friction point for SEO."
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* Left: Explanation */}
        <div>
          <h3 className="text-xl font-bold text-slate-900">
            The &ldquo;Empty Shell&rdquo; Phenomenon
          </h3>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            If Googlebot hits a page built purely on{" "}
            <strong className="font-semibold text-slate-800">Client-Side Rendering (CSR)</strong>,
            it often gets nothing back but a hollow HTML skeleton. Your actual value — product
            descriptions, internal links, metadata — is locked inside that{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-primary-600">
              app.js
            </code>{" "}
            bundle.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            To see it, the bot has to download the file, execute the script, fetch data from
            external APIs, and paint the DOM. That burns computing power. While Google claims to
            handle JS well, in reality, this forces{" "}
            <strong className="font-semibold text-slate-800">deferred indexing</strong> — a
            significant lag between crawling and ranking — or results in content being ignored
            entirely because you blew your{" "}
            <strong className="font-semibold text-slate-800">Crawl Budget</strong> before
            execution finished.
          </p>

          {/* AEO Warning card */}
          <Card variant="bordered" padding="md" className="mt-6 border-warning-400/50 bg-yellow-50/50">
            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-warning-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-bold text-warning-500 uppercase tracking-wide">
                  AEO Critical
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  If your content relies heavily on client-side execution, you are effectively{" "}
                  <strong>invisible to LLMs and AI search agents</strong> that prioritize speed
                  and low computational cost over executing complex scripts.
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Right: Code example */}
        <div>
          <p className="mb-2 text-sm font-medium text-slate-500">
            What Googlebot receives from a CSR page:
          </p>
          <CodeBlock
            code={EMPTY_SHELL_CODE}
            language="html"
            filename="index.html (CSR output)"
            showLineNumbers={false}
          />

          {/* Visual indicator */}
          <Card variant="dark" padding="md" className="mt-4">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-danger-500/20">
                <svg className="h-6 w-6 text-danger-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-white">Result: Empty DOM</p>
                <p className="mt-1 text-sm text-slate-400">
                  No text content. No metadata. No internal links. Google sees
                  an empty page until JavaScript executes — if it executes at all.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
