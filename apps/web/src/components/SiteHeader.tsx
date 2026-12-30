"use client";

import { CORE_PRODUCTS } from "@/lib/products-catalog";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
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

export function SiteHeader({
  initialTheme,
}: {
  initialTheme: "light" | "dark";
}) {
  const [theme, setTheme] = useState(initialTheme);
  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    document.cookie = `cyfra-theme=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    setTheme(next);
  }
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  const primaryGroups = useMemo(
    () => MEGA_MENU_GROUPS.filter((g) => PRIMARY_NAV_IDS.has(g.id)),
    [],
  );

  const allSearchItems = useMemo(
    () => [
      ...MEGA_MENU_GROUPS.flatMap((g) =>
        g.items.map((item) => ({ ...item, group: g.label })),
      ),
      ...CORE_PRODUCTS.map((p) => ({
        label: p.name,
        description: p.description,
        group: "Products",
        href: "/products/" + p.id,
      })),
    ],
    [],
  );

  const filteredSearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allSearchItems.slice(0, 8);
    return allSearchItems.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q),
    );
  }, [allSearchItems, searchQuery]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMobileOpen(false);
        setOpenMenuId(null);
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setOpenMenuId(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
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
    (g) => g.id === openMenuId,
  );

  return (
    <header
      data-compact={scrolled}
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white backdrop-blur-md transition-all duration-150"
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Main Navigation Bar */}
      <div
        className={[
          "frame flex items-center justify-between gap-1 transition-all duration-150",
          scrolled ? "h-16" : "h-20",
        ].join(" ")}
      >
        <CyfraLogo size="md" />

        <nav
          aria-label="Primary navigation"
          className="hidden min-[1140px]:block"
        >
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
                    <span aria-hidden="true" className="nav-chevron"></span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setOpenMenuId(null);
              setSearchOpen(true);
            }}
            aria-label="Search CYFRA"
            aria-keyshortcuts="Control+k Meta+k"
            title="Search (Ctrl or ⌘ + K)"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[6px] px-2 text-sm font-semibold text-[#091426] transition-colors duration-150 hover:bg-[#F6F8FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <circle cx="9" cy="9" r="5.5" />
              <path d="M13.5 13.5L17 17" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            className="theme-control"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Use light mode" : "Use dark mode"}
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {theme === "light" ? (
                <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z" />
              ) : (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                </>
              )}
            </svg>
          </button>

          <Link
            href="/contact"
            className="hidden ml-3 min-h-[44px] items-center justify-center rounded-[6px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#94102C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B51235] sm:inline-flex"
          >
            Contact us{" "}
            <span className="ml-3 text-lg" aria-hidden="true">
              ↗
            </span>
          </Link>

          {scrolled && !mobileOpen && (
            <Link href="/contact" className="quick-contact">
              Contact
            </Link>
          )}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] px-2 text-sm font-semibold text-[#091426] hover:bg-[#F6F8FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8] min-[1140px]:hidden"
          >
            <svg width="22" height="22" aria-hidden="true">
              <path
                d={
                  mobileOpen
                    ? "M4 4L18 18M18 4L4 18"
                    : "M1 5h20M1 11h20M1 17h20"
                }
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Full-Width Enterprise Mega Menu */}
      {activeGroup ? (
        <div
          id={`megamenu-${activeGroup.id}`}
          className="absolute inset-x-0 top-full hidden border-t border-[#E2E8F0] bg-white shadow-lg transition-all duration-200 min-[1140px]:block"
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
                className="menu-feature"
                onClick={() => setOpenMenuId(null)}
                href={
                  activeGroup.id === "products"
                    ? "/products/identity-sentinel"
                    : activeGroup.id === "company"
                      ? "/trust"
                      : activeGroup.id === "academy"
                        ? "/academy/workshops"
                        : "/labs"
                }
              >
                <span>Featured</span>
                {activeGroup.id === "products"
                  ? "Explore IdentitySentinel"
                  : activeGroup.id === "company"
                    ? "Visit the Trust Centre"
                    : activeGroup.id === "academy"
                      ? "Compare training options"
                      : "Build a security checklist"}{" "}
                →
              </Link>
              <Link
                href="/contact"
                onClick={() => setOpenMenuId(null)}
                className="mt-6 inline-flex text-xs font-bold text-[#1755B8] hover:underline"
              >
                Plan a consultation &rarr;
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
          className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto border-t border-[#E2E8F0] bg-white px-5 py-6 min-[1140px]:hidden"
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
                  <span aria-hidden="true" className="text-[#475569]">
                    +
                  </span>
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
              Contact us{" "}
              <span className="ml-3 text-lg" aria-hidden="true">
                ↗
              </span>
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
            Search pages · Ctrl or ⌘ + K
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
            {!filteredSearch.length && (
              <li role="status">
                No matches. Try “cloud”, “academy” or “VAPT”.
              </li>
            )}
            {filteredSearch.map((item) => (
              <li key={item.href + item.label}>
                <Link
                  href={item.href}
                  onClick={() => setSearchOpen(false)}
                  className="block rounded-[8px] border border-transparent p-2.5 hover:border-[#E2E8F0] hover:bg-[#F6F8FB]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#091426]">
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] text-[#475569]">
                      {item.group}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    {item.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Dialog>
    </header>
  );
}
