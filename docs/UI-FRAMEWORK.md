# Big Sky Salvage UI Framework

Status: LOCKED baseline unless explicitly changed.

## Purpose

All current and future Big Sky Salvage public pages must use one shared visual system so the redesigned site feels like the existing Big Sky Salvage website while retaining the new React + TypeScript, static HTML, Cloudflare Pages, SalvagePilot, sales-team, and SEO architecture.

The framework is MOBILE-FIRST. Approximately 99% of customer traffic is expected to be mobile. Desktop is a secondary enhancement, not the primary layout target.

## Locked performance principles

- Use native system fonts only. Do not load Google Fonts, Adobe Fonts, icon fonts, or custom web fonts.
- Public pages must render as static HTML/CSS with minimal JavaScript.
- Do not ship a client-side React SPA to public pages. React + TypeScript is a build-time component framework only.
- Do not hydrate pages unless a future feature explicitly requires it.
- JavaScript must be deferred and limited to actual interactions such as forms, attribution, search, and lightweight navigation behavior.
- Prefer semantic HTML and CSS over JavaScript-driven layout or animation.
- Avoid third-party JavaScript unless it has a clear business requirement.
- Avoid large frameworks for icons; use inline SVG only when an icon materially helps.
- Images must be compressed production formats, normally WebP or AVIF, with explicit dimensions/aspect ratios where practical to reduce layout shift.
- Hero/LCP images must be intentionally optimized and must not be lazy-loaded when they are the above-the-fold LCP asset.
- Below-the-fold images should use lazy loading and asynchronous decoding.
- Keep CSS shared and cacheable; avoid page-specific duplicate style bundles.
- Use Cloudflare caching/CDN for static assets.
- Avoid unnecessary redirects and network requests.
- Forms submit directly to the existing Python/Render backend; do not add another frontend application layer.
- Performance is a release requirement. New features should not materially regress Core Web Vitals without explicit approval.

## Mobile-first interaction rules

- Design the base CSS for mobile first; larger-screen layouts are progressive enhancements.
- Minimum practical tap target: approximately 44x44 CSS pixels.
- Primary conversion action must be visible and easy to reach on a phone.
- Form controls should use at least 16px input text to avoid mobile browser zoom behavior.
- Prefer one-column forms and content on small screens.
- Do not require hover for any important action.
- Avoid horizontal scrolling.
- Keep navigation compact on mobile and expose only the most useful customer actions.
- Use responsive images and avoid sending desktop-sized image payloads to mobile users when practical.
- Content order must make sense without desktop columns because mobile is the canonical layout.

## Future mobile app compatibility

The web UI and future mobile app should share concepts, naming, data models, API contracts, validation rules, design tokens, and business logic, but should not force identical rendering code across web and native platforms.

Reusable cross-platform foundation:

- Big Sky / PilotCore design tokens and naming.
- SalvagePilot/PostgreSQL as source of truth.
- Python/Render API contracts.
- Sales-team identifiers and attribution model.
- Form schemas and validation rules.
- Product, customer, order, lead, and sales-team domain models.
- Content and routing configuration.

Web-specific React components remain optimized for static HTML. A future React Native or other mobile client may consume the same APIs, domain models, and design tokens without turning the public website into a SPA.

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

**Old Big Sky look and feel + new Big Sky architecture + mobile-first performance.**
