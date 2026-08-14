# Big Sky Salvage LeadForm API Contract

## Bootstrap endpoint

The shared public LeadForm performs one bootstrap read per browser session and caches the response in `sessionStorage`.

Expected response shape:

```json
{
  "catalog_version": "2026-08-14-1",
  "price_profile_version": "2026-08-14-1",
  "generated_at": "2026-08-14T13:00:00Z",
  "expires_at": "2026-08-15T13:00:00Z",
  "parts": [
    {"part_key":"Engine","part_name":"Engine"}
  ],
  "vehicles": [
    {"make":"Ford","models":["F-150","Escape","Explorer"]}
  ],
  "price_profiles": [
    {
      "make":"Ford",
      "model":"F-150",
      "part_key":"Engine",
      "display_min_price":700,
      "display_max_price":2400,
      "price_source":"seed",
      "sample_count":0
    }
  ]
}
```

Lead-form price profiles are keyed by `tenant_id + make + model + part_key`. Year is intentionally not part of this table.

The browser must not make another bootstrap/database request merely because Year, Make, Model, or Part changes. Those interactions use the cached response.

## Lead creation endpoint

The lead endpoint must persist the lead in SalvagePilot/PostgreSQL before returning success.

Request includes sales-team attribution, Google Ads attribution, contact data, and `business_data` containing Year, Make, Model, Part, VIN, and notes.

Successful response should preferably return:

```json
{
  "lead_id": "12345",
  "lead_ref": "opaque-public-reference",
  "checkout_url": "https://checkout.example.com/session/opaque-reference"
}
```

`checkout_url` or `redirect_url` must not contain customer PII. If the API returns only an opaque `lead_ref`, the frontend may append that reference to the configured checkout base URL.

## Availability display

The initial conversion panel intentionally preserves estimated guidance:

- Low Estimated Price
- Market Price Range
- Part Locations Found
- Estimated Availability

`Part Locations Found` and `Estimated Availability` are generated conversion guidance unless a later backend response explicitly marks data as confirmed. Do not call generated quantities `In Stock` or otherwise represent them as verified inventory.

## Order-driven learning

Each qualifying order updates both pricing systems:

1. Lead-form market profile: Make + Model + Part.
2. Ecommerce auto-pricing profile: Year + Make + Model + Part.

The two datasets remain separate because the lead form prioritizes compact caching and fast lookup while ecommerce pricing requires year-level precision.
