import Link from "next/link";
import { SITE_CONFIG, NAV_ITEMS } from "@/lib/constants";

const RESOURCE_LINKS = [
  { label: "React SEO Guide", href: "#framework-optimization" },
  { label: "Angular SEO Guide", href: "#framework-optimization" },
  { label: "Vue.js SEO Guide", href: "#framework-optimization" },
  { label: "Core Web Vitals", href: "#core-web-vitals" },
  { label: "Nginx Prerender Config", href: "#code-examples" },
];

const SERVICE_LINKS = [
  { label: "Prerendering Setup", href: "#prerendering-deep-dive" },
  { label: "Technical SEO Audit", href: "#contact" },
  { label: "Crawl Budget Optimization", href: "#troubleshooting" },
  { label: "Framework Migration", href: "#framework-optimization" },
];

export default function Footer() {
  return (
    <footer
      className="border-t border-slate-200 bg-surface-dark text-slate-300"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
              aria-label={`${SITE_CONFIG.name} — home`}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary-400 to-primary-600">
                <svg
                  className="h-5 w-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold text-white">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              {SITE_CONFIG.tagline}. We help engineering teams make their
              JavaScript sites fully visible to search engines — without
              rewriting a single line of frontend code.
            </p>

            {/* Email */}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-primary-400 transition-colors hover:text-primary-300"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              {SITE_CONFIG.email}
            </a>
          </div>

          {/* Guide navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Guide
            </h4>
            <ul className="mt-4 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-primary-500"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Resources
            </h4>
            <ul className="mt-4 space-y-3">
              {RESOURCE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-primary-500"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="mt-4 space-y-3">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-primary-500"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-slate-800" />

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-slate-500">
            &copy; {SITE_CONFIG.year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-slate-500 transition-colors hover:text-slate-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-slate-500 transition-colors hover:text-slate-300"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-xs text-slate-500 transition-colors hover:text-slate-300"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
