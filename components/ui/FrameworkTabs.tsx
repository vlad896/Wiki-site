"use client";

import { useState } from "react";

interface TabContent {
  id: string;
  label: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

interface FrameworkTabsProps {
  tabs: TabContent[];
  className?: string;
}

export default function FrameworkTabs({ tabs, className = "" }: FrameworkTabsProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? "");

  return (
    <div className={className}>
      {/* Tab buttons */}
      <div
        className="flex gap-1 rounded-xl bg-slate-100 p-1"
        role="tablist"
        aria-label="JavaScript framework tabs"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
              activeTab === tab.id
                ? "bg-white text-primary-700 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <span className="hidden sm:inline" aria-hidden="true">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab panels */}
      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          className={activeTab === tab.id ? "mt-6 animate-fade-in" : "hidden"}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
