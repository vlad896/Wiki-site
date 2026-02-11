import { SITE_CONFIG, FAQ_ITEMS } from "./constants";

// Article structured data (JSON-LD)
export function getArticleStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline:
      "JavaScript SEO & Rendering: The Definitive Guide (SSR, CSR, Prerendering)",
    description:
      "Master JavaScript rendering for SEO. Learn the differences between Server-Side (SSR) and Client-Side (CSR), how to configure Dynamic Rendering, and optimize React/Angular for Googlebot.",
    image: `${SITE_CONFIG.url}/og-image.png`,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.url}/logo.png`,
      },
    },
    datePublished: "2026-01-15T08:00:00+00:00",
    dateModified: "2026-02-12T08:00:00+00:00",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": SITE_CONFIG.url,
    },
    about: [
      { "@type": "Thing", name: "JavaScript SEO" },
      { "@type": "Thing", name: "Server-Side Rendering" },
      { "@type": "Thing", name: "Client-Side Rendering" },
      { "@type": "Thing", name: "Dynamic Rendering" },
      { "@type": "Thing", name: "Prerendering" },
      { "@type": "Thing", name: "Core Web Vitals" },
    ],
    proficiencyLevel: "Expert",
  };
}

// FAQ structured data (JSON-LD)
export function getFAQStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

// BreadcrumbList structured data
export function getBreadcrumbStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "JavaScript SEO & Rendering Guide",
        item: `${SITE_CONFIG.url}/`,
      },
    ],
  };
}

// Organization structured data
export function getOrganizationStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.tagline,
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE_CONFIG.email,
      contactType: "sales",
    },
    sameAs: [],
  };
}
