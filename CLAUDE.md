# mtdegoes.com

Rebuild of Matthew de Goes' personal portfolio website, replacing the previous Figma Sites-built version.

## Stack

- **Astro** (static output) — deployed to GitHub Pages on the custom domain `mtdegoes.com`.
- **Tailwind CSS v4** via the `@tailwindcss/vite` plugin — CSS-first config, no `tailwind.config.js`.
- **Fontsource** for self-hosted webfonts (`@fontsource/figtree`, `@fontsource/dm-serif-text`, `@fontsource/comic-neue`).

## Design system

All design tokens live in `src/styles/`:
- `tokens.css` — Tailwind `@theme` block: color palette (`--color-ink`, `--color-paper`, `--color-muted`, `--color-onyx`, `--color-accent`, `--color-surface-100/200/300`) and font tokens (`--font-heading`, `--font-body`).
- `fonts.css` — Fontsource imports plus the font-theme indirection variables (`--font-heading-current`, `--font-body-current`) that make fonts swappable at runtime. The `@theme` tokens forward to these via `var()` rather than `@theme inline`, since `@theme inline` resolves at build time and would break runtime swapping.
- `global.css` — imports Tailwind + the above, plus base `body` styles.

Components follow **atomic design** under `src/components/`:
- `atoms/` — Logo, NavLink, IconLink, Button, Swatch
- `molecules/` — NavLinkList, SocialLinks, FontThemeToggle, MetricStat, LeadershipAreaItem, CaseStudyStat, TestimonialCard
- `organisms/` — TopNav, SiteFooter, Hero, MetricsBar, Statement, AboutSection, CaseStudyCard, CaseStudiesSection, TestimonialsSection, ContactSection
- `templates/` — BaseLayout (head shell + font-theme FOUC-prevention script), PageShell (BaseLayout + TopNav + slot + SiteFooter)

Pages should compose `PageShell`, not `BaseLayout` directly (the exception is `style-guide.astro`, which uses bare `BaseLayout` so components render without a duplicate nav).

### Font-theme toggle

A segmented control in `TopNav` (via the `FontThemeToggle` molecule) swaps the whole site between two font themes, labeled "For Business" and "For Fun":
- **editorial** / "For Business" (default) — DM Serif Text headings, Figtree body. Matches the original site's brand.
- **comic** / "For Fun" — Comic Neue throughout, set via `[data-font-theme="comic"]` on `<html>`.

Each option is its own button (`data-font-theme-option="editorial"|"comic"`) rather than a blind flip-toggle, so clicking sets that theme directly; `aria-pressed` reflects the active option and is kept in sync with the actual theme (including on load, in case it was restored from `localStorage`).

Toggle logic is in `src/scripts/font-theme.ts`. The choice persists via `localStorage` (`font-theme` key), and an inline blocking script at the top of `BaseLayout`'s `<head>` applies the stored theme before first paint to avoid a flash of the wrong font.

### Style guide

`src/pages/style-guide.astro` renders the color palette, both font themes side by side, buttons, and the TopNav/SiteFooter organisms for visual review — no Storybook or separate tooling.

## Verification

The user handles all verification themselves — interactive behavior and visual/style checks alike (running the dev server, clicking through the site, checking it in-browser). Don't build test harnesses, headless-browser simulations, or jsdom rigs, and don't chase Chrome-extension connectivity to get a visual check — `npm run build` and `astro check` passing is sufficient before handing off.

## Commands

- `npm run dev` — local dev server
- `npm run build` — static build to `dist/`
- `npm run preview` — preview the production build locally

## Deployment

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main` (via `withastro/action` + `actions/deploy-pages`). `public/CNAME` holds the custom domain (`mtdegoes.com`); GitHub repo Settings → Pages should have source set to "GitHub Actions" with the custom domain configured.

## Status / next steps

Content has been migrated from the original live site into `index.astro`: Hero, metrics bar, "AI & Product Teams" statement, About/leadership areas, 3 Peek Travel case studies, testimonials, and Contact. The "Chat with Matthew" AI chat widget section was intentionally **not** migrated (per explicit request) and has no equivalent yet — revisit if that functionality is wanted later.
