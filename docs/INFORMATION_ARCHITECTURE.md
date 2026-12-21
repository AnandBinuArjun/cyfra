# Information Architecture

## Public Website (`apps/web`)
- **Utility Bar**: Trust Centre (`/trust`), Resources (`/resources`), Support (`/contact`), Locale (`EN (IN)`).
- **Main Navigation**: Solutions (`/solutions/*`), Services (`/guard/*`), Products (`/products`, `/shield/*`), Academy (`/academy/*`), Resources (`/resources/*`, `/tools/*`), Company (`/company`, `/partners`, `/careers`, `/contact`), Search dialog, and `Speak to an Expert` (`/contact`).
- **Restricted / Internal**: `/admin/leads` (`noindex`), `/design-system` (`noindex`).

## Separate Authenticated Origins
- **CYFRA Shield (`apps/shield`)**: Tenant-isolated workspace (`/`, `/partner`) with `noindex` and OIDC/MFA + PostgreSQL RLS.
- **CYFRA Academy LMS**: Hosted separately from corporate and customer networks.
