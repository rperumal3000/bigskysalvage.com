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

## Build

```bash
npm install
npm run build
```

The build writes static output to `dist/`. Generated HTML is a deployment artifact and is never the source of truth.

## Page status

- [x] `/` Corporate homepage — Page 1
- [ ] `/sales/` Sales Team Directory
- [ ] `/sales/team-001/`
- [ ] `/sales/team-001/abs-module/`
- [ ] `/sales/team-002/`
- [ ] `/sales/team-003/`
- [ ] Corporate product/category and policy pages
- [ ] SalvagePilot transaction-driven SEO publishing

## Page 1 configuration still required

`src/config/site.ts` intentionally leaves `corporatePhone`, `corporateEmail`, and `leadApiEndpoint` blank until approved values are supplied. The corporate homepage does not fall back to Team 1 contact details.
