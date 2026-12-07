# UI implementation notes

Current reference — 7 December 2026.

The authoritative product and visual constraints are in [AGENTS.md](../AGENTS.md), the [README](../README.md) and [editorial system](EDITORIAL_SYSTEM_V2.md). This note summarizes the current implementation; it is not permission to redesign approved components.

## Direction

EMPV is a bilingual editorial technology portfolio. The React/TypeScript/Vite implementation uses project-owned components and CSS, with selective inspiration from shadcn/ui, Tailark, Magic UI and React Bits.

## Visual system

- Preserve the approved Hero, including Scanner/Galaxy and responsive behavior; the specifically approved 29 November changes are recorded in AGENTS.md.
- Use the existing Customize palette and native cursor. Keep local optical and card effects.
- Use the official color photographs in `public/team/`, with white portrait circles and dark Team cards.
- Preserve the Optical Glass footer and Glass Cards on the separate Projects and AI Lab indexes.
- Use Manrope and DM Mono and the shared editorial typography in `src/editorial.css` outside the Hero.

## Homepage and routes

After the Hero, the homepage includes the people, services, contact prompt, Connected Network and FAQ. Projects and AI Lab have separate bilingual indexes. Research Notes use paginated archives of ten entries and the existing individual article routes. Follow the [Research Notes editorial guide](RESEARCH_NOTES_EDITORIAL_GUIDE.md).

## Verification

Keep React and prerendered HTML aligned, preserve IT/EN routes, SEO metadata, consent, accessibility and reduced motion. Before releasing UI changes, verify the approved layouts and interactions at 320, 390, 768, 1440 and 1920 px. Do not remove active effects or assets solely for performance scores.
