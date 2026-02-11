import type { Metadata } from "next";
import { SITE_CONFIG } from "./constants";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),

  title: {
    default: "What is Website Rendering? SSR vs. CSR [2026 Guide]",
    template: `%s | ${SITE_CONFIG.name}`,
  },

  description:
    "Master JavaScript rendering for SEO. Learn the differences between Server-Side (SSR) and Client-Side (CSR), how to configure Dynamic Rendering, and optimize React/Angular for Googlebot. Alternatives to Prerender.io.",

  keywords: [
    "JavaScript SEO",
    "website rendering",
    "SSR vs CSR",
    "server-side rendering",
    "client-side rendering",
    "dynamic rendering",
    "prerendering",
    "prerender.io alternative",
    "React SEO",
    "Angular SEO",
    "Vue SEO",
    "core web vitals",
    "crawl budget optimization",
    "Google indexing JavaScript",
    "Web Rendering Service",
    "technical SEO",
    "SPA SEO",
  ],

  authors: [
    {
      name: SITE_CONFIG.author,
      url: SITE_CONFIG.url,
    },
  ],

  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  openGraph: {
    type: "article",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "JavaScript SEO & Rendering: The Definitive Guide (SSR, CSR, Prerendering)",
    description:
      "Master JavaScript rendering for SEO. Learn SSR vs CSR differences, Dynamic Rendering configuration, and framework-specific optimization for Googlebot.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "JavaScript SEO & Rendering Guide — SSR, CSR, and Prerendering explained",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "JavaScript SEO & Rendering: The Definitive Guide [2026]",
    description:
      "Master SSR, CSR, Dynamic Rendering and prerendering for perfect JavaScript SEO.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: SITE_CONFIG.url,
  },
};
