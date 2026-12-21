# Performance Report

## Build & Bundle Measurements (Lab)
- Next.js 15.5.31 static/SSG pre-rendering enabled across all public routes (`apps/web`: 45 routes; `apps/shield`: 5 routes).
- Shared First Load JS: ~`103 kB`; homepage route bundle: ~`108 kB`.
- Self-contained CSS system/font variables eliminate build-time font-fetch blocking; hero isometric artwork uses lightweight inline SVG instead of heavy WebGL bundles.

## Field Metrics Status
- Real-user field metrics (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1` at p75) and live Lighthouse 95+ audits against production CDN/TLS remain pending public deployment of `cyfra.abarjun.online`.
