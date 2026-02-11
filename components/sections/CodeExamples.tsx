import SectionHeading from "@/components/ui/SectionHeading";
import CodeBlock from "@/components/ui/CodeBlock";
import Card from "@/components/ui/Card";

const NGINX_CONFIG = `# Detect bots
map $http_user_agent $is_bot {
    default 0;
    ~*(googlebot|bingbot|yandex|baiduspider|twitterbot|facebookexternalhit|rogerbot|linkedinbot|embedly|quora link preview|showyoubot|outbrain|pinterest|slackbot|vkShare|W3C_Validator) 1;
}

server {
    location / {
        if ($is_bot) {
            # Proxy to your prerender service (e.g., self-hosted or SaaS)
            # Ensure you pass the full requested URL
            proxy_pass http://service.prerender.io/https://$host$request_uri;
            break;
        }
        # Fallback to standard index.html for users
        try_files $uri /index.html;
    }
}`;

export default function CodeExamples() {
  return (
    <section id="code-examples" className="mt-20 scroll-mt-20">
      <SectionHeading
        id="code-examples-heading"
        badge="Implementation"
        title="Production-Ready Code"
        subtitle="Copy-paste configurations to implement prerendering on your own infrastructure. These are battle-tested patterns used by engineering teams worldwide."
      />

      {/* Nginx config */}
      <div className="mt-8">
        <h3 className="text-lg font-bold text-slate-900">
          Nginx Configuration for Prerendering
        </h3>
        <p className="mt-2 text-base text-slate-600">
          This configuration detects bot User-Agents and proxies their requests to a prerender
          service, while serving the standard SPA to human visitors.
        </p>

        <CodeBlock
          code={NGINX_CONFIG}
          language="nginx"
          filename="nginx.conf"
          showLineNumbers
        />
      </div>

      {/* Explanation cards */}
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <Card variant="bordered" padding="md">
          <div className="flex items-center gap-2 mb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-50 text-sm font-bold text-primary-600">
              1
            </span>
            <h4 className="text-sm font-bold text-slate-900">Bot Detection</h4>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            The <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-primary-600">map</code> directive
            checks the <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-primary-600">User-Agent</code> header
            against known bot patterns and sets a flag variable.
          </p>
        </Card>

        <Card variant="bordered" padding="md">
          <div className="flex items-center gap-2 mb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-50 text-sm font-bold text-primary-600">
              2
            </span>
            <h4 className="text-sm font-bold text-slate-900">Conditional Proxy</h4>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            When a bot is detected, <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-primary-600">proxy_pass</code> routes
            the request to the prerender service with the full original URL.
          </p>
        </Card>

        <Card variant="bordered" padding="md">
          <div className="flex items-center gap-2 mb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-50 text-sm font-bold text-primary-600">
              3
            </span>
            <h4 className="text-sm font-bold text-slate-900">User Fallback</h4>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            Human visitors bypass the prerender layer entirely and get the standard SPA experience
            via <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-primary-600">try_files</code>.
          </p>
        </Card>
      </div>

      {/* Pro tip */}
      <Card variant="bordered" padding="md" className="mt-8 border-primary-200 bg-primary-50/30">
        <div className="flex gap-3">
          <div className="flex-shrink-0">
            <svg className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-primary-800">Pro Tip</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              Replace{" "}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-primary-600 border border-primary-200">
                http://service.prerender.io/
              </code>{" "}
              with your own prerender service URL if self-hosting. For cloud-native solutions
              with smart cache invalidation,{" "}
              <a href="#contact" className="font-semibold text-primary-600 underline decoration-primary-300 underline-offset-2 hover:text-primary-700">
                talk to our engineering team
              </a>.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}
