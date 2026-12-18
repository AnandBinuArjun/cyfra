# Responsive Design Specification

## Breakpoints & Grids
- **Container**: `max-width: 1440px` outer shell, `1280px` standard reading/content rhythm.
- **Desktop (>= 1024px)**: 12-column CSS grid, `96–128px` vertical section spacing.
- **Tablet (768px – 1023px)**: 8-column / 2-column adaptive grid, collapsed mobile/tablet drawer trigger below `lg`.
- **Mobile (< 768px)**: Single/4-column fluid stack, `48–64px` section spacing, minimum `44x44px` interactive touch targets.

## Fluid Typography (`clamp`)
- `h1`: `clamp(2.25rem, 4vw, 4rem)` (`36px` mobile to `64px` desktop)
- `h2`: `clamp(1.875rem, 2.8vw, 2.75rem)` (`30px` mobile to `44px` desktop)
- `body`: `1rem` (`16px` minimum)

## Verified Viewports
Playwright tests verify zero unintended horizontal overflow across:
`320px`, `375px`, `390px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`, and `2560px`.
