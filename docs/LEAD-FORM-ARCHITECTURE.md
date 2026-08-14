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

## 3. Market price and estimated-availability panel

Preserve the advanced result-panel UX. After Step 1, show:
- Starting / Low Estimated Price
- Market Price Range
- Part Locations Found
- Estimated Availability
- Refresh Availability action

**Part Locations Found is enabled from day one.** It replaces the old `Yards Found` label and preserves the prototype location-count conversion signal while using terminology appropriate for Big Sky Salvage's nationwide multi-location / multi-warehouse sourcing model.

The existing prototype behavior that generates availability and location-count guidance for conversion/urgency is preserved. The quantity must be labeled **Estimated Availability** so it is not represented as a verified real-time inventory count. `Part Locations Found` is a sourcing/availability guidance metric and must not be described as a confirmed warehouse inventory count unless backed by verified data.

The result panel should remain conversion-oriented and may use urgency messaging such as inventory changing quickly, while clearly distinguishing estimated availability from confirmed availability.

## 4. Two separate pricing tables

Big Sky Salvage uses two distinct pricing datasets with different purposes. They must not be merged.

### A. Lead-form market range table

Purpose: fast customer-facing guidance inside the shared LeadForm.

Recommended table: `lead_form_price_profiles`

The lookup key is **Make + Model + Part only**. Year is intentionally excluded to keep this dataset compact for browser bootstrap caching, fast searching, and repeated client-side form changes.

Core fields:
- `id`
- `tenant_id`
- `make`
- `model`
- `part_key`
- `part_name`
- `category`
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

Recommended unique lookup/index key: `(tenant_id, make, model, part_key)`.

This is the table delivered in the lightweight lead-form bootstrap payload.

### B. Ecommerce auto-pricing table

Purpose: year-sensitive pricing for ecommerce product/listing creation, automated pricing, checkout/product results, and related SalvagePilot commerce workflows.

This table **does include Year** because the ecommerce price can vary by vehicle year as well as Make + Model + Part.

Recommended table: `ecommerce_auto_price_profiles`.

Canonical lookup dimension:
- `tenant_id`
- `vehicle_year`
- `make`
- `model`
- `part_key`

This table remains separate from the lead-form market range table and is not sent as the complete lead-form bootstrap dataset.

## 5. Order-driven pricing updates

Every qualifying order updates both pricing systems according to its purpose.

### Lead-form range update

A qualifying order contributes its realized/approved selling price to the **Make + Model + Part** lead-form profile, regardless of Year. This gradually improves the broad customer-facing price range while keeping the table small.

Recommended behavior:
- With no qualifying orders: use seed range.
- With limited order history: use a blended seed/actual range.
- After a configurable minimum sample threshold: transaction history becomes authoritative.
- Exclude cancelled, refunded, fraudulent, test, duplicate, or otherwise non-qualifying orders from learning statistics.
- Use robust range logic instead of raw lifetime min/max so outliers do not permanently distort displayed market ranges.

### Ecommerce auto-pricing update

The same qualifying order also updates the matching **Year + Make + Model + Part** ecommerce pricing profile. This is the more granular table used for automated ecommerce pricing/listing decisions.

Order creation/update processing should therefore publish one pricing event that can update both aggregates without duplicating business logic.

Recommended processing concept:

`Order created/qualified -> pricing update service -> update lead-form Make+Model+Part profile -> update ecommerce Year+Make+Model+Part profile -> increment versions/cache invalidation`

PostgreSQL remains authoritative for both tables.

## 6. Nationwide availability terminology

Big Sky Salvage is modeled as a nationwide multi-location / multi-warehouse sourcing operation.

Preferred public terms:
- `Part Locations Found` — enabled from day one
- `Estimated Availability` — estimated quantity label
- `Availability` / `Refresh Availability`
- `Nationwide Sourcing` — descriptive brand/support wording where appropriate

Do not use `Yards Found` in the new customer-facing UI.

## 7. Minimize lead-form database reads

The browser must not query PostgreSQL every time the customer changes Year, Make, Model, or Part.

Canonical approach:

1. On the customer's first interaction that needs pricing/catalog intelligence, call one lightweight bootstrap/config endpoint.
2. The backend returns a versioned, compact dataset containing the active parts catalog and the **Make + Model + Part lead-form price profiles only**.
3. Store that dataset in browser memory and `sessionStorage` or equivalent session cache.
4. Subsequent field changes use the cached client-side dataset only.
5. Year changes do not require another lead-form price-profile read because Year is not part of the lead-form pricing key.
6. Do not send the larger Year-sensitive ecommerce pricing table to the lead form.
7. A new API/data read occurs only when the bootstrap cache is absent, expired, or its version is stale, or when the customer explicitly requests a fresher availability check.

Recommended response metadata:
- `catalog_version`
- `lead_price_profile_version`
- `generated_at`
- `expires_at`

The bootstrap endpoint should itself use application/distributed caching so even first-session requests do not repeatedly hit PostgreSQL. Static/versioned bootstrap payloads may also be served through Cloudflare/CDN where practical.

The Year-sensitive ecommerce pricing table can use server-side application/Redis caching independently for ecommerce listing and pricing operations. It is not part of ordinary lead-form field-change behavior.

## 8. Estimated availability versus confirmed availability

The initial Big Sky result panel preserves the prototype's generated availability quantity and location-count behavior as conversion aids.

- Generated quantity is labeled **Estimated Availability**.
- Generated sourcing/location count is labeled **Part Locations Found**.
- Do not label generated quantity as `In Stock` or otherwise claim it is a verified live count.

Ordinary Year/Make/Model/Part changes calculate or display these guidance values from already-loaded client-side/bootstrap logic and must not trigger additional PostgreSQL reads.

The explicit `Refresh Availability` action is separate. It may call the backend when Big Sky wants to perform a fresher sourcing/availability check. If that call returns verified inventory/location data, the UI may distinguish it as **Confirmed Availability** or another clearly factual label.

Estimated and confirmed availability are separate states and must not be presented as the same thing.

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
