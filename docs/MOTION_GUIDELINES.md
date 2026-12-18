# Motion Guidelines

## Principles
Motion is restrained, functional, and never blocks reading or keyboard interaction.

## Duration Tokens
- **Buttons**: `150ms` colour/border transitions (`duration-150`)
- **Navigation / MegaMenu**: `180ms`
- **Cards**: `200ms` subtle shadow/border transitions
- **Drawers / Dialogs**: `250ms`

## Prohibited Patterns
- No scroll hijacking, heavy parallax, autoplay video backgrounds, or particle effects.
- Honour `@media (prefers-reduced-motion: reduce)` globally in `apps/web/src/app/globals.css` by collapsing animation and transition durations to `0.01ms`.
