# bigskysalvage.com

Canonical source repository for the Big Sky Salvage public website.

## Architecture

- PostgreSQL / SalvagePilot is the source of truth for business and sales-team configuration.
- React + TypeScript is the build-time component framework.
- Public pages are generated as static HTML/CSS with minimal JavaScript.
- Cloudflare Pages serves the generated static site.
- Lead forms submit to the existing Python backend hosted on Render.com.
- Google Ads sales-team pages live under `/sales/team-XXX/`.
- Transaction-driven organic SEO pages use `/used-parts/{year}-{make}-{model}-{part}/`.

## Build approach

Pages are developed and approved page-by-page. Generated HTML is a deployment artifact and is never the source of truth.
