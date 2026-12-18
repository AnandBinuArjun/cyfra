"use client";

import React, { useState } from "react";

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#E2E8F0] rounded-[10px] border border-[#E2E8F0] bg-white">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex min-h-[48px] w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-[#091426] hover:bg-[#F5F7FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]"
            >
              <span>{item.title}</span>
              <span aria-hidden="true" className="ml-4 font-mono text-xs text-[#475569]">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen ? (
              <div className="px-5 pb-5 text-sm leading-relaxed text-[#475569]">
                {item.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
