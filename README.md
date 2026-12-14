# mtdegoes.com

Matthew De Goes' personal portfolio site — a static rebuild replacing the previous Figma Sites-built version.

**Live site:** [www.mtdegoes.com](https://www.mtdegoes.com)

## Stack

- **[Astro](https://astro.build)** — static output, no client framework.
- **Tailwind CSS v4** via `@tailwindcss/vite` — CSS-first config (no `tailwind.config.js`).
- **[Fontsource](https://fontsource.org)** — self-hosted webfonts (`@fontsource/figtree`, `@fontsource/dm-serif-text`, `@fontsource/comic-neue`).
- All interactivity is hand-written, dependency-free TypeScript in `src/scripts/` (no UI framework, no state library).

## Getting started

Requires Node `>=22.12.0`.

```sh
npm install
npm run dev       # local dev server
npm run build     # static build to dist/
npm run preview   # preview the production build locally
npm run check     # astro check (type-checking)
```

## Design system

Design tokens live in `src/styles/`:

- `tokens.css` — Tailwind `@theme` block: color palette (`--color-ink`, `--color-paper`, `--color-muted`, `--color-onyx`, `--color-accent`, `--color-gold`, `--color-surface-100/200/300`) and font tokens (`--font-heading`, `--font-body`).
- `fonts.css` — Fontsource imports plus the font-theme indirection variables (`--font-heading-current`, `--font-body-current`) that make fonts swappable at runtime. The `@theme` tokens forward to these via `var()` rather than `@theme inline`, since `@theme inline` resolves at build time and would break runtime swapping.
- `global.css` — imports Tailwind + the above, plus base `body` styles and a couple of shared cross-component rules (e.g. the side-panel scroll lock).

Button styling is centralized in `src/lib/button-variants.ts` (variants: `primary`, `secondary`, `chip`, `chipOutline`) rather than hardcoded per-component, so the `Button` atom and any script-generated buttons (e.g. the Ask-Me chips) stay visually consistent.

## Project structure

Components follow **atomic design** under `src/components/`:

- `atoms/` — `Button`, `Logo`, `NavLink`, `NavButton` (button-styled nav trigger), `IconLink`, `HamburgerButton`, `PanelMinimizeButton`, `Swatch`
- `molecules/` — `NavLinkList`, `MobileMenuPanel`, `SocialLinks`, `FontThemeToggle`, `QuestionChip`, `MetricStat`, `LeadershipAreaItem`, `CaseStudyStat`, `TestimonialCard`, `PortfolioCard`, `BodyOfWorkEntry`
- `organisms/` — `TopNav`, `SiteFooter`, `Hero`, `MetricsBar`, `Statement`, `AboutSection`, `CaseStudyCard`, `CaseStudiesSection`, `PortfolioPanel`, `BodyOfWorkPanel`, `AskMeSection`, `TestimonialsSection`, `ContactSection`
- `templates/` — `BaseLayout` (head shell + font-theme FOUC-prevention script), `PageShell` (`BaseLayout` + `TopNav` + slot + `SiteFooter`)

Pages should compose `PageShell`, not `BaseLayout` directly — the exception is `src/pages/style-guide.astro`, which uses bare `BaseLayout` so components render without a duplicate nav. The style guide renders the color palette, both font themes side by side, buttons, and shared organisms for visual review; it always imports the real components rather than duplicating markup, so it reflects what's actually live on the site.

Other top-level directories:

```
src/
  data/       # typed content: portfolioItems.ts, bodyOfWork.ts, askMeQuestions.ts
  scripts/    # vanilla TS behavior: font-theme, side-panel, smooth-scroll, header-offset, ...
  lib/        # button-variants.ts (shared button styling)
  pages/      # index.astro, style-guide.astro
public/
  images/     # static image assets (portfolio screenshots, avatar)
```

## Features

- **Hero, metrics bar, statement, About** — the main scrolling narrative of the homepage.
- **Case studies** — a few in-depth write-ups of past work.
- **Portfolio** — a slide-in side panel (opened from the nav) showing a randomized, varied-size image collage of past projects and process artifacts; order and sizing reshuffle on every page load, packed into rows that always span the full width, with decorative light-grey filler blocks taking up any leftover space (and occasionally sitting between tiles) for a more abstract, grid-like layout, and details revealed on hover/focus. Clicking a tile (`src/scripts/portfolio-expand.ts`) fades everything else out in place and grows that image to fill the grid's visible area with its caption; click or Escape shrinks it back.
- **"1 Role, 3 Years, Tracked"** — a second slide-in panel with a filterable log of ~100 individual projects/accomplishments from one role, browsable by category.
- **Ask Me Some Questions** — a lightweight interactive Q&A widget.
- **Testimonials & Contact**.
- **Font-theme toggle** — swaps the whole site between an editorial ("For Business") and playful ("For Fun") font theme, persisted via `localStorage`.
- **Mobile nav** — a hamburger menu below the `sm` breakpoint, reusing the same panel system as Portfolio/Projects.
- **`/style-guide`** — a living reference page for the design system (see above).

## Deployment

Hosted on GitHub Pages, deployed from the [`mdegoes/mtdegoes.com`](https://github.com/mdegoes/mtdegoes.com) repo.

- `.github/workflows/deploy.yml` builds and deploys on every push to `main` (via `withastro/action` + `actions/deploy-pages`). Repo Settings → Pages has source set to "GitHub Actions".
- `public/CNAME` holds the custom domain (`www.mtdegoes.com`) — this is the canonical domain configured in Pages settings.
- The apex domain (`mtdegoes.com`) also resolves to GitHub Pages (see DNS below), so GitHub auto-redirects apex → `www`.
- GitHub issues/manages the HTTPS certificate for the custom domain automatically once DNS resolves correctly; this can take a while (up to ~24h) after DNS changes, and can be nudged along by clearing and re-setting the custom domain (`gh api -X PUT repos/mdegoes/mtdegoes.com/pages -f cname=''` then again with the real value) if it seems stuck.

**DNS** (registrar: GoDaddy, nameservers `ns71/72.domaincontrol.com`) — replaced records that previously pointed `www` at a Figma Sites-hosted version of this site:

| Type | Name | Value |
|---|---|---|
| CNAME | `www` | `mdegoes.github.io` |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |

## Working in this repo

See [`CLAUDE.md`](./CLAUDE.md) for the technical specs and conventions Claude Code follows when making changes here (the fixed-header height mechanism, the font-theme toggle's exact mechanics, the slide-in side-panel system, verification policy, etc.).
