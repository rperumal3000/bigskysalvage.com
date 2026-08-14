# Big Sky Salvage UI Framework

Status: LOCKED baseline unless explicitly changed.

## Purpose

All current and future Big Sky Salvage public pages must use one shared visual system so the redesigned site feels like the existing Big Sky Salvage website while retaining the new React + TypeScript, static HTML, Cloudflare Pages, SalvagePilot, sales-team, and SEO architecture.

## Locked visual baseline

- Primary brand color: `#243b8f`.
- Primary dark hover: `#1f3277`.
- Main text: `#111111`.
- Secondary text: `#4b5563`.
- Page background: `#f8f9fa`.
- Soft section background: `#f3f6ff`.
- Border: `#e7e9f2`.
- Font stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`.
- Body: 16px, line-height 1.6.
- H1: 42px desktop, weight 600.
- H2: 32px desktop, weight 600.
- H3: 20px desktop, weight 600.
- Maximum content width: 1240px.
- Header background: `#243b8f` with white navigation.
- Footer background: `#243b8f` with near-white text.
- Primary button: `#243b8f` with white text; in the blue header use a white button with blue text.
- Secondary button: white with `#243b8f` text/border.
- Button radius: 6px.
- Card radius: 14px.
- Cards: white with a light border and restrained shadow.

## Required shared components

New pages must use the shared components in `src/ui/` wherever applicable:

- `SiteHeader.tsx`
- `SiteFooter.tsx`
- `PageHero.tsx`

Do not create page-specific copies of the corporate header or footer unless a page is intentionally a sales-team Google Ads landing page with its own controlled conversion header.

## Assets

- Corporate logo: `/assets/logo.webp`.
- Corporate hero/facility photo: `/assets/hero.webp`.
- Used engine photo: `/assets/engine-bigsky.webp`.
- Used transmission photo: `/assets/transmission-bigsky.webp`.

The actual Big Sky logo must be used instead of temporary text or BSS icon marks.

## Architecture boundaries

The visual identity from the legacy site is preserved, but old routing and Team 1 bias are not.

- No Team 1 phone/email in the corporate header or footer.
- Corporate pages remain neutral across all sales teams.
- Sales-team pages remain under `/sales/team-XXX/`.
- Organic category pages remain `/used-engines/`, `/used-transmissions/`, `/used-abs-modules/`, and `/used-parts/`.
- Transaction SEO pages remain `/used-parts/{year}-{make}-{model}-{part}/`.
- Team Google Ads pages remain `noindex,follow` unless deliberately changed.

## Styling rule

`public/styles.css` contains legacy/current application styles. `public/ui-framework.css` is the locked design-system override and must load after `styles.css`. New reusable UI rules should normally be added to `ui-framework.css` rather than creating arbitrary page-specific colors, typography, or spacing.

## Design principle

**Old Big Sky look and feel + new Big Sky architecture.**
