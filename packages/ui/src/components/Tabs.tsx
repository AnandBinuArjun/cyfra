"use client";

import React, { useState } from "react";

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export function Tabs({ items, defaultId }: { items: TabItem[]; defaultId?: string }) {
  const [activeId, setActiveId] = useState(defaultId ?? items[0]?.id ?? "");

  return (
    <div>
      <div role="tablist" className="flex flex-wrap gap-2 border-b border-[#E2E8F0] pb-2">
        {items.map((tab) => {
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(tab.id)}
              className={[
                "min-h-[44px] rounded-[6px] px-4 py-2 text-sm font-semibold transition-colors duration-150",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]",
                selected
                  ? "bg-[#091426] text-white"
                  : "text-[#475569] hover:bg-[#F5F7FA] hover:text-[#091426]",
              ].join(" ")}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" className="pt-4">
        {items.find((t) => t.id === activeId)?.content}
      </div>
    </div>
  );
}
