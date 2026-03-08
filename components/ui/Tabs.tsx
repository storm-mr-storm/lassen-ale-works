"use client";

import { useState } from "react";

export interface Tab {
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
}

export default function Tabs({ tabs }: TabsProps) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-12 lg:gap-16">
      {/* Tab bar */}
      <div className="flex items-center gap-6 border-b border-black/10">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActive(i)}
            className={`pb-2 text-base leading-relaxed transition-colors whitespace-nowrap ${
              active === i
                ? "border-b-2 border-brand-dark text-brand-dark font-medium -mb-px"
                : "text-brand-dark/50 hover:text-brand-dark"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active pane */}
      <div>{tabs[active].content}</div>
    </div>
  );
}
