# mtdegoes.com

See [`README.md`](./README.md) for the project overview, page/section structure, design system, and setup commands. This file covers technical specs and conventions for whoever — human or AI agent — is editing this codebase.

## Fixed header

`TopNav`'s `<header>` is `fixed inset-x-0 top-0`. The actual rendered header height is measured by `src/scripts/header-offset.ts` (via `ResizeObserver`) and written to the `--header-height` CSS custom property (fallback `4.5rem` defined in `global.css`), which is then used to: offset `<main>` in `PageShell` (`pt-[var(--header-height)]`), set `scroll-padding-top` on `html`, offset the target position in `smooth-scroll.ts`, and offset the top padding inside each slide-in side panel (see below) — keep all of these in sync if the header's structure changes materially.

## Font-theme toggle

A segmented control in `TopNav` (via the `FontThemeToggle` molecule) swaps the whole site between two font themes, labeled "For Business" and "For Fun":
- **editorial** / "For Business" (briefcase icon, default) — DM Serif Text headings, Figtree body. Matches the original site's brand.
- **comic** / "For Fun" (coffee cup icon) — Comic Neue throughout, set via `[data-font-theme="comic"]` on `<html>`.

Each option is its own button (`data-font-theme-option="editorial"|"comic"`) rather than a blind flip-toggle, so clicking sets that theme directly; `aria-pressed` reflects the active option and is kept in sync with the actual theme (including on load, in case it was restored from `localStorage`).

Toggle logic is in `src/scripts/font-theme.ts`. The choice persists via `localStorage` (`font-theme` key), and an inline blocking script at the top of `BaseLayout`'s `<head>` applies the stored theme before first paint to avoid a flash of the wrong font.

## Smooth scroll

`src/scripts/smooth-scroll.ts` (loaded globally in `BaseLayout`) intercepts clicks on same-page anchor links, animating `scrollY` over 350ms with an ease-out curve instead of jumping instantly, offset by `--header-height` so the target lands below the fixed header. Falls back to an instant `scrollIntoView()` for `prefers-reduced-motion`.

## Slide-in side panels

Portfolio, "1 Role, 3 Years, Tracked," and the mobile nav menu are all built on the same generalized panel contract rather than three separate mechanisms:

- Any trigger button gets `data-panel-trigger aria-controls="<panel-id>"`. Any panel gets `data-panel inert aria-hidden="true"` and that matching `id`. Multiple triggers can point at the same panel id (e.g. Portfolio has one trigger in the desktop header and a duplicate one inside the mobile menu) — `src/scripts/side-panel.ts` groups triggers by panel id, so all of them stay in sync regardless of which one was clicked.
- `side-panel.ts` is shared by every panel component; each imports it from its own `<script>` tag, but since it's the same module specifier, Vite/the browser only loads and runs it once. It toggles `.is-open`, `inert`, and `aria-hidden` on the panel, and `aria-expanded` on every trigger sharing that panel id — it does not own any visual styling.
- Opening a panel closes all others (`openOnly`) — only one panel is ever open at once. Clicking a same-page nav anchor (`nav a[href^="/#"]`), clicking a panel's own `[data-panel-minimize]` button, or pressing Escape all close everything (`closeAll`).
- Visual treatment is each component's own scoped `<style>` block reacting to `.is-open` — they intentionally look different: `PortfolioPanel`/`BodyOfWorkPanel` slide in from the left (`transform: translateX(-100%)` → `translateX(0)`), full height, width `min(100vw, calc(3rem + var(--container-content) + 60px))` — the exact complement of `.side-gutter-texture`'s own width formula in `BaseLayout.astro`, so the panel always stops right where the gutter begins and never covers it. `MobileMenuPanel` is a lightweight dropdown instead (`opacity`/`translateY`, anchored `absolute top-full` under the header) since it's just a nav list, not a content panel.
- The big panels' `Minimize` button (`PanelMinimizeButton` atom) is shared between `PortfolioPanel` and `BodyOfWorkPanel` — always an opaque `bg-paper` background (so scrolled content behind it never shows through), collapsing to an icon-only "X" below `sm` and expanding to a text pill above it.
- `body.panel-open { overflow: hidden }` (in `global.css`) locks page scroll while any panel is open.

## Astro scoped-style gotcha

Don't assume Astro's scoped-style compiler prunes selectors that only ever match a class/attribute value added by client-side JS (e.g. `.is-open`, `[aria-pressed='true']` when every button starts `aria-pressed="false"` in the static markup). This was suspected twice while building the side panels and both times turned out to be a false alarm — checked by actually grepping the built `dist/` output (the rule can land in an external `_astro/*.css` chunk *or* get inlined into a `<style>` tag in `<head>`, depending on Astro's size heuristics — check both before concluding a rule was dropped).

## Style guide

Always import the real component from `src/components/` in `src/pages/style-guide.astro` rather than duplicating markup, so the style guide reflects what's actually used on the site.

## Verification

The user handles all verification themselves — interactive behavior and visual/style checks alike (running the dev server, clicking through the site, checking it in-browser). Don't build test harnesses, headless-browser simulations, or jsdom rigs, and don't chase Chrome-extension connectivity to get a visual check — `npm run build` and `astro check` passing is sufficient before handing off.
