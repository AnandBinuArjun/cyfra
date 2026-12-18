"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MEGA_MENU_GROUPS, type MegaMenuGroup } from "@/lib/site-config";
import { CyfraLogo } from "./CyfraLogo";

export function SiteHeader() {
  const pathname = usePathname();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setOpenMenuId(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenuId(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenuId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const activeGroup: MegaMenuGroup | undefined = MEGA_MENU_GROUPS.find(
    (g) => g.id === openMenuId
  );

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[#E2E8F0]/90 bg-white/95 backdrop-blur-md"
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <CyfraLogo size="md" />

          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {MEGA_MENU_GROUPS.map((group) => {
                const isOpen = openMenuId === group.id;
                return (
                  <li key={group.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`megamenu-${group.id}`}
                      onClick={() => setOpenMenuId(isOpen ? null : group.id)}
                      className={[
                        "inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] px-3 py-2 text-sm font-semibold transition-colors",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]",
                        isOpen
                          ? "bg-[#F5F7FA] text-[#B51235]"
                          : "text-[#091426] hover:bg-[#F5F7FA] hover:text-[#1755B8]",
                      ].join(" ")}
                    >
                      <span>{group.label}</span>
                      <span aria-hidden="true" className="text-xs">
                        {isOpen ? "▲" : "▼"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden min-h-[44px] items-center justify-center rounded-[10px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#960E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B51235] sm:inline-flex"
          >
            Contact Sales
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] border border-[#CBD5E1] px-3 text-sm font-semibold text-[#091426] hover:bg-[#F5F7FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8] lg:hidden"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Panel */}
      {activeGroup ? (
        <div
          id={`megamenu-${activeGroup.id}`}
          className="hidden border-t border-[#E2E8F0] bg-white shadow-lg lg:block"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-8 py-8">
            <div className="col-span-4 border-r border-[#E2E8F0] pr-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#B51235]">
                {activeGroup.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {activeGroup.summary}
              </p>
            </div>
            <div className="col-span-8 grid grid-cols-2 gap-4">
              {activeGroup.items.map((item) => (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  onClick={() => setOpenMenuId(null)}
                  className="group rounded-[10px] border border-transparent p-3 transition-colors hover:border-[#E2E8F0] hover:bg-[#F5F7FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#091426] group-hover:text-[#1755B8]">
                      {item.label}
                    </span>
                    {item.badge ? (
                      <span className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-semibold text-[#1E40AF]">
                        {item.badge}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="max-h-[80vh] overflow-y-auto border-t border-[#E2E8F0] bg-white px-4 py-6 lg:hidden"
        >
          <div className="flex flex-col gap-6">
            {MEGA_MENU_GROUPS.map((group) => (
              <div key={group.id} className="border-b border-[#E2E8F0] pb-4 last:border-b-0">
                <p className="text-xs font-bold uppercase tracking-wider text-[#B51235]">
                  {group.label}
                </p>
                <ul className="mt-2 flex flex-col gap-1">
                  {group.items.map((item) => (
                    <li key={item.href + item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[44px] items-center justify-between rounded-[8px] px-2 py-2 text-sm font-semibold text-[#091426] hover:bg-[#F5F7FA] hover:text-[#1755B8]"
                      >
                        <span>{item.label}</span>
                        {item.badge ? (
                          <span className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-semibold text-[#1E40AF]">
                            {item.badge}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[10px] bg-[#B51235] px-5 py-3 text-sm font-semibold text-white hover:bg-[#960E2B]"
            >
              Contact Sales
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
