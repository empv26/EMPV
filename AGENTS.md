# EMPV agent instructions

EMPV is a bilingual editorial/creative/technology portfolio for Enrico Peruffo and Michele Valleri.

## Product direction
- EMPV is a portfolio, not an AI agency website.
- People first, then six clearly explained services under «Cosa facciamo» / «What we do», then the existing contact prompt («Da quale processo partiamo?» / «Which process should we start with?»), then the approved Connected Network technology showcase (official EMPV wordmark and ten technology marks), then FAQ. The technology showcase has no eyebrow, category legend or visible detail strip; retain the accessible status and keyboard-revealed pause control, with neither visible in the resting layout. Use a single 1px separator between the contact prompt and the technology showcase, matching the FAQ divider. Homepage sections below the Hero use a shared content gutter aligned to the Optical Glass footer and consistent vertical padding; the Hero and the approved component interiors remain unchanged. Selected work lives in the existing projects index and detail pages; keep the projects menu entry and route the unchanged Hero project cue to that index. Include a localized services link to #services immediately after the people link in both desktop and mobile homepage navigation. Preserve the AI Lab index and all research details at their original IT/EN URLs, reachable from the homepage header (desktop and mobile); do not restore the AI Lab card grid to the homepage.
- The first service is «EMPV Discovery»: a workflow mapping/needs-discovery method, not sales prospecting. The other services are custom software, automation/integrations, applied AI and local/private AI; preserve the distinction between AI use cases and AI deployment. The sixth service is AI Act consulting and compliance support, with its own bilingual page; do not promise certification or guaranteed compliance.
- Keep copy concise, specific and evidence-led.
- Avoid generic AI hype, generic SaaS visuals, conversion-funnel language and excessive CTAs.
- Current public portfolio names may be shown explicitly.
- Use the approved real Enrico/Michele portraits from `public/team/`; do not replace them with placeholders or synthetic portraits.

## UI source routing
Approved reference sources:
1. shadcn/ui — https://github.com/shadcn-ui/ui
2. Tailark — https://tailark.com/
3. Magic UI — https://github.com/magicuidesign/magicui
4. React Bits — https://github.com/DavidHDev/react-bits

Use them as selective sources of components/patterns. Do not clone entire upstream repositories by default. Prefer the smallest dependency surface that delivers the intended result.

## Visual principles
- Owner decision 29 November: no visible founder/location eyebrow in the homepage Hero (retain its original vertical rhythm with an empty aria-hidden line); native OS/browser cursor throughout the site, no global pointer-following glow or broad Connected Network pointer spotlight. Preserve Scanner/Galaxy, Customize palette, and local card/optical effects. This narrowly authorized exception does not permit other Hero edits.
- editorial hierarchy
- one measured, responsive typography scale across Projects, Labs, Research Notes, articles and Process pages; keep the approved homepage Hero as the sole expressive display exception
- technical motion used sparingly
- strong whitespace and grids
- responsive by default
- accessibility and reduced-motion support
- no fake portraits of Enrico or Michele

## Research Notes editorial standard
For any work involving Research Notes, article copy, source/link treatment, social copy, Open Graph cards or social-preview visuals, **follow `docs/RESEARCH_NOTES_EDITORIAL_GUIDE.md`**.

In particular:
- avoid generic AI hype and AI-slop copy or imagery;
- use factual, source-led editorial writing;
- when a subject has a recognizable visual identity, integrate that identity into the EMPV visual system instead of inventing generic AI artwork;
- keep the Dots NOTE / 007 social card as the reference logic for product-led Research Note covers;
- preserve EMPV hierarchy, palette and visual consistency across cards.

## Stack
React + TypeScript + Vite. Motion is used for progressive animation. Keep the site static-first unless a future requirement justifies backend infrastructure.

## Typography and spacing invariants
- Central scale: `src/editorial.css` (`--empv-type-*`, `--empv-leading-*`, `--empv-tracking-*`, `--empv-space-*`). Components must reuse the tokens instead of introducing isolated sizes for equivalent roles.
- Base semantic declarations are in `src/styles.css`. Keep `src/editorial.css` as a small composition layer, not a pile of conflicting size overrides.
- In article prose, body text and list items must remain sentence-case and readable at mobile sizes. Editorial metadata should not go below `--empv-type-meta`.
- Never edit the homepage `.hero` (including its typography, background, copy, interactions or mobile rules) or the approved Team card styling when changing global typography.
- Verify IT/EN pages and multiple viewports before release; preserve reduced motion and Customize palette behavior.

## Approved consultation landing pages (30 November 2026)
- The Owner-approved AI consulting and AI Act landing preview replaces the two existing IT/EN routes only. Keep the productivity calculator, AI Act self-assessment, regulatory sources, clear CTA near the top and original footer. The shared `src/consultationMarkup.ts` serves React and SEO prerender; styles are scoped to `.empv-consultation`. Preserve analytics consent; calculator and checklist inputs never leave the browser. Do not promise savings, certification or universal sanctions. The homepage Hero and other approved components remain untouched.

- Owner refinement (30 November 2026): AI consulting calculator controls must be dark blue/slate with high-contrast labels; AI Act FAQ is compact, with native accessible accordion and plus/minus indicators. Keep both changes scoped to their respective landing sections.

- Owner-approved AI Act credibility graphics: a clearly marked illustrative EMPV assessment dossier beside the service description, and a simplified risk-based overview linked to the European Commission. No real client data, certification, or implied EU endorsement. Maintain IT/EN parity and responsive layout.

- Owner-approved AI Act dossier: use the updated straight, parallel-page illustrative WebP with the Owner-approved EMPV. logo and official payoff on both document pages, uncropped and lazy-loaded, in IT/EN. Identify it clearly as an example dossier without implying client results or certification. Use confident commercial copy on both consultation routes; present time-value estimates as potential, before project costs, and retain necessary regulatory context. Preserve the risk overview, calculator, checklist and all other sections.

- Owner-approved Agent Mode A: compact Human/Agent selector in homepage topbar, separate bilingual static read-only Agent Mode pages. Preserve Hero and other approved interiors. Use the existing generated catalog, not demo data; no MCP implied.
