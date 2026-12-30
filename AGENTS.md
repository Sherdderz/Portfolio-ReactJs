# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project Overview

Personal portfolio SPA for **Muhammad Rizky Gaez** (Software Developer & Odoo Specialist).

- **Stack**: Create React App (`react-scripts` 5.0.1), React 18.2, plain JavaScript (`.js`, no TypeScript), plain CSS, `react-router-dom` v6 (`HashRouter`), and `react-vertical-timeline-component` v3.6.
- **Deployment**: GitHub Pages via `.github/workflows/deploy.yml` (runs `npm ci` and `CI=true npm run build` on PRs and pushes to `master`, and deploys `build/` via `actions/deploy-pages` on `master` pushes), alongside the manual `npm run deploy` (`gh-pages`) script. Note that `package.json` sets `"homepage": "https://sherdderz.github.io/Portfolio-ReactJs"` while the git remote is `Portfolio.git`. Do not change `homepage` or run `npm run deploy` unless explicitly requested.

## Commands

Run from the repository root (`d:\Learning-Project\Portfolio`):

- `npm install` — Install dependencies (`node_modules` may not be pre-installed).
- `npm start` — Start the dev server at `http://localhost:3000` (also configured in `.claude/launch.json`).
- `npm run build` — Build production bundle to `build/`. Runs CRA ESLint checks (`react-app` / `react-app/jest`); keep builds warning-free.
- `npm test` — Run Jest + React Testing Library. No test files currently exist in `src/`. When tests exist, run non-interactively in PowerShell with `$env:CI="true"; npm test`.
- `npm run deploy` — Runs `predeploy` (`npm run build`) and publishes `build/` via `gh-pages -d build`. Only run when explicitly asked.

## Architecture & Key Files

- `.github/workflows/deploy.yml` — GitHub Actions CI/CD workflow that installs dependencies, runs `CI=true npm run build`, and deploys `build/` to GitHub Pages via `actions/deploy-pages` on pushes to `master` (or manual `workflow_dispatch`).
- `public/index.html` — Actual CRA HTML entry point (meta/OG tags, Plus Jakarta Sans Google Font). **Pitfall**: the root `index.html` is an unused legacy placeholder and is ignored by CRA.
- `public/CV-Muhammad-Rizky-Gaez.pdf` — Static CV served via `${process.env.PUBLIC_URL}/CV-Muhammad-Rizky-Gaez.pdf`.
- `src/App.js` — `HashRouter` shell with `ScrollToTop`, `Navbar`, `Routes` (`/`, `/projects`, `/projects/:id`, `/experience`), and `Footer`. Keep `HashRouter` so GitHub Pages deep links work without 404s.
- `src/App.css` — Global design tokens (`:root` light theme and `[data-theme="dark"]`, Soft UI Evolution / Executive 3D palette), base resets, `.skip-link`, shared UI classes (`.page`, `.section-heading`, `.eyebrow`, `.card`, `.tag`, `.tag-accent`, `.tag-live`, `.btn`, `.btn-primary`, `.btn-ghost`, `.rise`), and `prefers-reduced-motion`.
- `src/helpers/profile.js` — Exports `PROFILE` (including optional `heroImage` slot), `STATS`, `ODOO_VERSIONS`, and `SKILL_GROUPS`.
- `src/helpers/ProjectList.js` — Exports `CATEGORIES` (includes `"AI & Automation"`), `ProjectList` (supporting optional `liveUrl` and `gallery` arrays), and `getProjectById(id)` (matches slug `id` with a legacy numeric index fallback).
- `src/helpers/useTheme.js` — Light/dark theme hook persisting `"portfolio-theme"` in `localStorage`, defaulting to `prefers-color-scheme`, and setting `data-theme` on `<html>`.
- `src/pages/Home.js` — Hero (interactive CSS 3D Executive Profile Card with optional `PROFILE.heroImage` slot and subtle pointer tilt), stats, first 6 `featured: true` projects (`.slice(0, 6)`), Odoo version milestone cards, and skills grid.
- `src/pages/Projects.js` — Category chip filter (`CATEGORIES`) and text search across `name`, `company`, `summary`, `odoo`, and `skills`.
- `src/pages/ProjectDisplay.js` — Project detail view with 404 fallback, highlights, metadata card, and link to GitHub repositories.
- `src/pages/Experience.js` — `TIMELINE` array plus a hardcoded high-school (`SMA Negeri 100`) timeline item using `react-vertical-timeline-component`, followed by `SIDE_ROLES`.
- `src/components/` — `Navbar.js`, `Footer.js`, `Icons.js`, `ProjectItem.js`, `ScrollToTop.js`.
- `src/styles/` — One plain CSS file per page/component, imported directly by its matching `.js` file.
- `src/assets/` — Static project screenshots imported as ES modules in `src/helpers/ProjectList.js`.

## Conventions & Maintenance Checklists

- **Content language**: Keep all user-facing portfolio text in English. Occasional inline code comments in the repository are written in Indonesian.
- **Updating career / experience data**: Career details appear in multiple places; keep them in sync when updating roles, companies, or Odoo versions:
  - `TIMELINE` and section intro in `src/pages/Experience.js`
  - Hardcoded `HERO_HIGHLIGHTS` / executive snapshot subtitle in `src/pages/Home.js`
  - `PROFILE`, `STATS`, and `ODOO_VERSIONS` in `src/helpers/profile.js`
- **Adding or editing projects**: Modify `ProjectList` in `src/helpers/ProjectList.js`.
  - Use a unique kebab-case `id`.
  - Set `category` to a valid entry from `CATEGORIES` (excluding `"All"`).
  - Statically import screenshots from `src/assets/` for `image` (card/banner) and optional `gallery` (`[{ src, alt, caption }]`), or leave `image: null` / `gallery: []` (renders CSS 3D isometric mockups tinted by category in `ProjectItem` and `ProjectDisplay`).
  - Set `liveUrl` when a project has a live deployment to surface `Live` badges and external action links.
  - Remember `src/pages/Home.js` only displays the first 6 projects with `featured: true`.
- **Updating the CV**: Replace `public/CV-Muhammad-Rizky-Gaez.pdf` and keep the filename synchronized with `PROFILE.cv` (`src/helpers/profile.js`) and the `download` attributes in `src/pages/Home.js` and `src/components/Footer.js`.
- **Styling & theming**: Use CSS custom properties from `src/App.css` instead of hardcoded colors so both light and dark modes stay consistent. Reuse shared classes, and preserve `:focus-visible` outlines and `prefers-reduced-motion` handling.
- **Icons**: Add new icons in `src/components/Icons.js` using the local `<Svg>` wrapper (24×24 `viewBox`, `aria-hidden="true"`). Do not add `@material-ui/icons` v4 or other heavy icon libraries.
- **Unused dependency**: `jspdf` is listed in `package.json` but is not used in `src/`; CV download uses the static PDF in `public/`. Do not assume dynamic PDF generation unless asked to build it.
