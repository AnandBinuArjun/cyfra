import React from "react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  renderLink?: (item: BreadcrumbItem, className: string) => React.ReactNode;
}

export function Breadcrumb({ items, renderLink }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-[#475569]">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
              {idx > 0 ? (
                <span aria-hidden="true" className="text-[#94A3B8]">
                  /
                </span>
              ) : null}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isLast ? "font-semibold text-[#091426]" : "text-[#475569]"}
                >
                  {item.label}
                </span>
              ) : renderLink ? (
                renderLink(
                  item,
                  "text-[#1755B8] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]"
                )
              ) : (
                <a
                  href={item.href}
                  className="text-[#1755B8] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
