"use client";

import { useState, useEffect, useCallback } from "react";
import { TOC_ITEMS } from "@/lib/constants";

export default function TableOfContents() {
  const [activeId, setActiveId] = useState<string>("");

  // Intersection Observer to track which section is in view
  useEffect(() => {
    const allIds: string[] = [];
    for (const section of TOC_ITEMS) {
      allIds.push(section.id);
      for (const child of section.children) {
        allIds.push(child.id);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-80px 0px -70% 0px",
        threshold: 0,
      }
    );

    for (const id of allIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // Update URL hash without jumping
      window.history.pushState(null, "", `#${id}`);
    }
  }, []);

  return (
    <nav
      className="sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto pr-4 xl:block"
      aria-label="Table of contents"
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
        On this page
      </p>
      <ul className="space-y-1 text-sm">
        {TOC_ITEMS.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={(e) => handleClick(e, section.id)}
              className={`block rounded-md px-3 py-2 font-semibold transition-colors ${
                activeId === section.id
                  ? "bg-primary-50 text-primary-700"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {section.label}
            </a>

            {section.children.length > 0 && (
              <ul className="ml-3 mt-1 space-y-0.5 border-l border-slate-200 pl-3">
                {section.children.map((child) => (
                  <li key={child.id}>
                    <a
                      href={`#${child.id}`}
                      onClick={(e) => handleClick(e, child.id)}
                      className={`block rounded-md px-2 py-1.5 text-[13px] transition-colors ${
                        activeId === child.id
                          ? "bg-primary-50 text-primary-600 font-medium"
                          : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                      }`}
                    >
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
