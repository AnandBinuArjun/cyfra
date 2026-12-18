# UI/UX Specification

## Visual Direction
White-first enterprise editorial layout combining clarity, structured information hierarchy, and restrained SaaS product framing without cloning third-party layouts or assets.

## Information Architecture
- **Public Website (`apps/web`)**: Home (`/`), Guard (`/guard/*`), Products (`/products`), Shield (`/shield`, `/shield/early-access`, `/shield/pricing`), Academy (`/academy`, `/academy/workshops`, `/academy/certificate-verification`), Industries (`/industries/[slug]`), Solutions (`/solutions/[slug]`), Tools (`/tools/readiness`, `/tools/exposure`), Resources (`/resources`, `/resources/[slug]`), Company (`/company`, `/partners`, `/careers`, `/contact`), Trust Centre (`/trust`, `/trust/security`, `/trust/disclosure`, `/trust/subprocessors`), Legal (`/legal/privacy`, `/legal/terms`), and internal `/design-system` (`noindex`).
- **Shield Workspace (`apps/shield`)**: Separate tenant-isolated origin (`noindex`) with Readiness Score vs. Assessment Coverage separation, Assets, Controls, Risks, and Phase 4 Partner View (`/partner`).

## Navigation
Sticky white header with keyboard-operable MegaMenus (`Solutions`, `Services`, `Products`, `Academy`, `Industries`, `Resources`, `Company`, `Trust Centre`), `Contact Sales` primary CTA (`#B51235`), mobile drawer, and breadcrumbs on all internal pages.
