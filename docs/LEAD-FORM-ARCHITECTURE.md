# Big Sky Salvage Lead Form Architecture — Locked Baseline

Last updated: 2026-08-14

This document is the canonical baseline for Big Sky Salvage lead capture, market-price guidance, nationwide multi-warehouse availability messaging, SalvagePilot lead creation, attribution, and checkout handoff.

## 1. Lead-to-checkout workflow

1. Customer selects vehicle and part.
2. The shared LeadForm shows market/availability guidance.
3. Customer enters contact details.
4. Browser submits to the Python/Render SalvagePilot API.
5. SalvagePilot creates the lead in PostgreSQL before any redirect.
6. API returns an opaque lead/session reference and destination.
7. Customer is redirected to the product/shop flow for optional self-checkout.
8. Customer is not charged immediately.
9. Assigned sales team verifies fitment, actual availability, final price, shipping, and order details before final charge/fulfillment.
10. If checkout is abandoned, the lead remains in SalvagePilot for sales-team follow-up.

## 2. Shared mobile-first LeadForm

The shared LeadForm is the canonical form for corporate pages, category pages, transaction SEO pages, sales-team pages, Google Ads pages, and future mobile-app clients.

Step 1: Vehicle & Part
- Year
- Make
- Model
- Part
- Optional VIN where appropriate
- Dependent Year -> Make -> Model behavior
- Full initial parts catalog

Step 2: Contact
- First name
- Last name
- Phone
- Email
- ZIP
- Notes

The public site remains static HTML/CSS with minimal JavaScript. Native system fonts remain mandatory.

## 3. Market price and availability panel

Preserve the advanced result-panel UX. After Step 1, show:
- Starting / Low Estimated Price
- Market Price Range
- Quantity Available
- Nationwide Locations Available
- Refresh Availability action

Do not use "Yards Found" as the customer-facing label. Big Sky Salvage is a nationwide multi-warehouse / multi-location sourcing network. The preferred customer-facing label is **Nationwide Locations Available**. If the underlying data is specifically warehouse-level, **Warehouse Locations Available** may be used.

Never fabricate availability, quantity, reviews, certifications, pricing, or performance claims.

## 4. Initial pricing catalog table

The existing full-parts catalog and configured market price ranges are seed/initial values and must be stored in PostgreSQL rather than hardcoded in the public page.

Recommended table: `product_market_profiles`

Core fields:
- `id`
- `tenant_id`
- `product_key`
- `product_name`
- `category`
- `year_from` nullable
- `year_to` nullable
- `seed_min_price`
- `seed_max_price`
- `actual_min_price` nullable
- `actual_max_price` nullable
- `sample_count` default 0
- `display_min_price`
- `display_max_price`
- `price_source` (`seed`, `blended`, `actual`)
- `active`
- `created_at`
- `updated_at`

`display_min_price` and `display_max_price` are server-maintained values used by the frontend. The frontend must not calculate long-term ranges independently.

## 5. Learning price range from sales

Every completed qualifying sale updates the market profile for the sold Product and applicable vehicle/year scope.

The price table gradually transitions from seed values to actual Big Sky transaction-derived values.

Recommended behavior:
- With no qualifying sales: use seed range.
- With limited sales: use a blended range so one outlier does not replace the seed range.
- After a configurable minimum sample threshold: actual transaction history becomes authoritative.
- Preserve sample count and source/status so the UI/backend knows whether a range is seed, blended, or actual.
- Exclude cancelled, refunded, fraudulent, test, duplicate, or otherwise non-qualifying transactions.
- Use robust range logic (for example trimmed/percentile boundaries) rather than raw lifetime min/max so one abnormal transaction cannot permanently distort the market range.

## 6. Nationwide availability terminology

Big Sky Salvage is modeled as a nationwide multi-location / multi-warehouse sourcing operation.

Preferred public terms:
- `Nationwide Locations Available`
- `Warehouse Locations Available` when warehouse-level data is known
- `Quantity Available`
- `Availability` / `Refresh Availability`

Avoid `Yards Found` in the new customer-facing UI.

## 7. Minimize database reads

The browser must not query PostgreSQL every time the customer changes Year, Make, Model, or Part.

Canonical approach:

1. On the customer's first interaction that needs pricing/catalog intelligence, call one lightweight bootstrap/config endpoint.
2. The backend returns a versioned, compact lead-form dataset containing the active parts catalog and display price profiles needed by the form.
3. Store that dataset in browser memory and `sessionStorage` (or equivalent session cache).
4. Subsequent field changes use the cached client-side dataset only.
5. Do not re-read PostgreSQL for ordinary form changes.
6. A new DB/API read occurs only when the cache is absent, expired, or its version is stale, or when the user explicitly requests a true live availability refresh.

Recommended response metadata:
- `catalog_version`
- `price_profile_version`
- `generated_at`
- `expires_at`

The bootstrap endpoint itself should use an application/distributed cache (for example Render process cache and/or Redis when available) so even first-session requests do not repeatedly hit PostgreSQL.

Static/versioned catalog payloads may also be served from Cloudflare/CDN where practical. PostgreSQL remains the system of record.

## 8. Live availability versus cached market guidance

Price ranges and the parts catalog are cacheable market guidance.

Actual current quantity/location availability is different. If displayed as factual current availability, it must come from a verified availability source. The `Refresh Availability` action may make a backend call for current data.

If current inventory cannot be verified, use clearly labeled guidance such as `Estimated Availability` rather than presenting invented quantities.

## 9. Attribution and routing

Every lead preserves end-to-end attribution:
- `tenant_id`
- `sales_team_id`
- `site_url`
- `source`
- `campaign`
- `landing_page`
- `gclid`
- UTM fields
- contact data
- vehicle/part data in `business_data`

Sales-team Google Ads pages inject a fixed sales team ID. Corporate/category/organic pages may initially leave the team unassigned for SalvagePilot routing.

Lead ID and sales team ID must continue through checkout, order, invoice, payment, reporting, and review workflows.

## 10. Privacy and redirect

Lead creation always occurs before redirect.

Do not place customer PII such as name, email, phone, ZIP, VIN, or notes in the checkout URL. Use an opaque lead/session reference. Non-sensitive product context may be included when useful.

## 11. Future mobile application

Reuse the same API contracts, PostgreSQL data, product catalog, market profiles, attribution model, validation rules, and business logic in the future mobile app. Web and mobile may use different rendering layers, but the platform/backend contract remains shared.
