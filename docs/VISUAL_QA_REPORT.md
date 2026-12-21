# Visual QA Report

## Scope
Automated Playwright + `axe-core` verification in live Chromium across desktop (`1440px`) and mobile (`375px`) viewports, plus 11-viewport horizontal overflow checks (`320px` through `2560px`).

## Captured Screenshots (`tests/e2e/screenshots/`)
- `home-desktop-1440.png` & `home-mobile-375.png`
- `megamenu-desktop.png` & `mobile-drawer.png`
- `guard-desktop.png`, `service-vapt-desktop.png`, `shield-desktop.png`, `academy-desktop.png`
- `resources-desktop.png`, `company-desktop.png`, `contact-desktop.png`, `trust-desktop.png`

## Findings & Fixes Applied
1. Upgraded `#64748B` body/caption text on light grey surfaces to `#475569` so all text exceeds `4.5:1` WCAG 2.2 AA contrast.
2. Scoped form alert locators to exclude Next.js's internal route announcer.
3. Replaced single-level header with two-level utility + sticky main header and accessible Search dialog.
