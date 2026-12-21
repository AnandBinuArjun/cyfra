# Visual QA Report

## Scope
Independent creative-director audit and automated Playwright + `axe-core` verification in live Chromium across desktop (`1440px`) and mobile (`375px`), plus 11-viewport horizontal overflow checks (`320px` through `2560px`).

## Before -> After Improvements Applied
1. **3D Editorial Hero Illustration (`apps/web/public/images/hero-sculpture.jpg`)**:
   - *Before*: Vector isometric diagram inside a grey-bordered frame.
   - *After*: Photorealistic 16:9 3D interlocking architectural sculpture (optical glass, matte white ceramic, brushed aluminium, royal blue `#1755B8`, crimson `#B51235`) blended seamlessly onto the pure `#FFFFFF` hero canvas.
2. **Self-Hosted Typography (`@fontsource/manrope`, `@fontsource/inter`, `@fontsource/jetbrains-mono`)**:
   - *Before*: System fallback fonts when offline.
   - *After*: Self-hosted Manrope, Inter, and JetBrains Mono bundled directly into the Next.js build.
3. **Logo White-Paper Cleanup (`CyfraLogo.tsx`)**:
   - *Before*: Faint `#F7F7F7` JPEG paper square visible against pure `#FFFFFF` header.
   - *After*: `brightness-[1.03] contrast-[1.08] mix-blend-multiply` lifts the paper background cleanly into `#FFFFFF`.
4. **Mobile Navigation & Search Icon (`SiteHeader.tsx`)**:
   - *Before*: Mobile search button rendered `?` and mobile drawer expanded all 25 links simultaneously.
   - *After*: Magnifying-glass SVG icon for Search and full-height mobile drawer with collapsible `<details>` category groups.
5. **Layout Variety on `/guard` & `/contact`**:
   - *Before*: `/guard` repeated a 3-column card grid.
   - *After*: `/guard` uses an asymmetric editorial numbered service catalogue; `/contact` uses a crisp two-column practitioner expectation + white bordered form layout.
6. **WCAG 2.2 AA Scrollable Region (`HomeInteractiveSections.tsx`)**:
   - *Before*: `axe-core` flagged `scrollable-region-focusable` on mobile (`375px`) for the Shield preview table wrapper.
   - *After*: Added `tabIndex={0}`, `role="region"`, and `aria-label`; all **54** Playwright + `axe-core` checks pass with **0 violations**.

## Captured Screenshots (`tests/e2e/screenshots/`)
- `home-desktop-1440.png`, `home-mobile-375.png`, `megamenu-desktop.png`, `mobile-drawer.png`
- `guard-desktop.png`, `service-vapt-desktop.png`, `shield-desktop.png`, `academy-desktop.png`
- `resources-desktop.png`, `company-desktop.png`, `contact-desktop.png`, `trust-desktop.png`
