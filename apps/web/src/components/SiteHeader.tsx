"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "@cyfra/ui";
import { MEGA_MENU_GROUPS, type MegaMenuGroup } from "@/lib/site-config";
import { CyfraLogo } from "./CyfraLogo";

const PRIMARY_NAV_IDS = new Set([
  "solutions",
  "services",
  "products",
  "academy",
  "resources",
  "company",
]);

export function SiteHeader() {
  const pathname = usePathname();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  const primaryGroups = useMemo(
    () => MEGA_MENU_GROUPS.filter((g) => PRIMARY_NAV_IDS.has(g.id)),
    []
  );

  const allSearchItems = useMemo(
    () =>
      MEGA_MENU_GROUPS.flatMap((g) =>
        g.items.map((item) => ({ ...item, group: g.label }))
      ),
    []
  );

  const filteredSearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allSearchItems.slice(0, 8);
    return allSearchItems.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [allSearchItems, searchQuery]);

  useEffect(() => {
    setOpenMenuId(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const activeGroup: MegaMenuGroup | undefined = primaryGroups.find(
    (g) => g.id === openMenuId
  );

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md transition-all duration-150"
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Utility Navigation Bar */}
      <div className="hidden bg-[#091426] text-xs text-[#E2E8F0] lg:block">
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <p className="font-mono text-[11px] tracking-wider text-[#CBD5E1]">
            CYFRA &bull; PROTECT &bull; EMPOWER &bull; INNOVATE
          </p>
          <div className="flex items-center gap-5">
            <Link href="/trust" className="hover:text-white hover:underline">
              Trust Centre
            </Link>
            <Link href="/resources" className="hover:text-white hover:underline">
              Resources
            </Link>
            <Link href="/contact" className="hover:text-white hover:underline">
              Support
            </Link>
            <span className="font-mono text-[11px] text-[#94A3B8]">EN (IN)</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={[
          "mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 transition-all duration-150 sm:px-6 lg:px-10",
          scrolled ? "h-16" : "h-20",
        ].join(" ")}
      >
        <CyfraLogo size="md" />

        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryGroups.map((group) => {
              const isOpen = openMenuId === group.id;
              return (
                <li key={group.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`megamenu-${group.id}`}
                    onClick={() => setOpenMenuId(isOpen ? null : group.id)}
                    className={[
                      "inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] px-3 py-2 text-sm font-semibold transition-colors duration-150",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]",
                      isOpen
                        ? "bg-[#F6F8FB] text-[#B51235]"
                        : "text-[#091426] hover:bg-[#F6F8FB] hover:text-[#1755B8]",
                    ].join(" ")}
                  >
                    <span>{group.label}</span>
                    <span aria-hidden="true" className="text-[10px]">
                      {isOpen ? "▲" : "▼"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search CYFRA"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[6px] border border-[#E2E8F0] px-3 text-sm font-semibold text-[#091426] transition-colors duration-150 hover:bg-[#F6F8FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-4 w-4"
            >
              <circle cx="9" cy="9" r="5.5" />
              <path d="M13.5 13.5L17 17" strokeLinecap="round" />
            </svg>
            <span className="hidden sm:inline">Search</span>
          </button>

          <Link
            href="/contact"
            className="hidden min-h-[44px] items-center justify-center rounded-[6px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#94102C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B51235] sm:inline-flex"
          >
            Speak to an Expert
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[#CBD5E1] px-3 text-sm font-semibold text-[#091426] hover:bg-[#F6F8FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8] lg:hidden"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Full-Width Enterprise Mega Menu */}
      {activeGroup ? (
        <div
          id={`megamenu-${activeGroup.id}`}
          className="hidden border-t border-[#E2E8F0] bg-white shadow-lg transition-all duration-200 lg:block"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-10 py-8">
            <div className="col-span-4 flex flex-col justify-between border-r border-[#E2E8F0] pr-6">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#B51235]">
                  {activeGroup.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {activeGroup.summary}
                </p>
              </div>
              <Link
                href="/contact"
                onClick={() => setOpenMenuId(null)}
                className="mt-6 inline-flex text-xs font-bold text-[#1755B8] hover:underline"
              >
                Speak with a practitioner &rarr;
              </Link>
            </div>
            <div className="col-span-8 grid grid-cols-2 gap-3">
              {activeGroup.items.map((item) => (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  onClick={() => setOpenMenuId(null)}
                  className="group rounded-[8px] border border-transparent p-3.5 transition-colors duration-150 hover:border-[#E2E8F0] hover:bg-[#F6F8FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#091426] group-hover:text-[#1755B8]">
                      {item.label}
                    </span>
                    {item.badge ? (
                      <span className="rounded-full border border-[#BFDBFE] bg-[#EEF4FF] px-2 py-0.5 text-[11px] font-semibold text-[#1755B8]">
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

      {/* Mobile Full-Screen Drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="h-[calc(100vh-5rem)] overflow-y-auto border-t border-[#E2E8F0] bg-white px-5 py-6 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {MEGA_MENU_GROUPS.map((group, idx) => (
              <details
                key={group.id}
                open={idx < 2}
                className="rounded-[8px] border border-[#E2E8F0] bg-[#F6F8FB] px-4 py-2"
              >
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between font-mono text-xs font-bold uppercase tracking-wider text-[#B51235]">
                  <span>{group.label}</span>
                  <span aria-hidden="true" className="text-[#475569]">+</span>
                </summary>
                <ul className="mt-1 flex flex-col gap-1 pb-2">
                  {group.items.map((item) => (
                    <li key={item.href + item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[44px] items-center justify-between rounded-[6px] px-2 py-2 text-sm font-semibold text-[#091426] hover:bg-white hover:text-[#1755B8]"
                      >
                        <span>{item.label}</span>
                        {item.badge ? (
                          <span className="rounded-full border border-[#BFDBFE] bg-[#EEF4FF] px-2 py-0.5 text-[11px] font-semibold text-[#1755B8]">
                            {item.badge}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center rounded-[6px] bg-[#B51235] px-5 py-3 text-sm font-semibold text-white hover:bg-[#94102C]"
            >
              Speak to an Expert
            </Link>
          </div>
        </nav>
      ) : null}

      {/* Accessible Global Search Dialog */}
      <Dialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Search CYFRA"
        description="Find services, software platforms, Academy programmes, tools, and trust documentation."
      >
        <div className="space-y-4">
          <label htmlFor="site-search-input" className="sr-only">
            Search pages
          </label>
          <input
            id="site-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search VAPT, Shield, Academy, DPDP, Aegis..."
            className="min-h-[44px] w-full rounded-[6px] border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#091426] focus-visible:outline-2 focus-visible:outline-[#1755B8]"
          />
          <ul className="max-h-72 space-y-1.5 overflow-y-auto">
            {filteredSearch.map((item) => (
              <li key={item.href + item.label}>
                <Link
                  href={item.href}
                  onClick={() => setSearchOpen(false)}
                  className="block rounded-[8px] border border-transparent p-2.5 hover:border-[#E2E8F0] hover:bg-[#F6F8FB]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#091426]">{item.label}</span>
                    <span className="font-mono text-[11px] text-[#475569]">{item.group}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#475569]">{item.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Dialog>
    </header>
  );
}
