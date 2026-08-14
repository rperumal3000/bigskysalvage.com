import React from "react";
import { siteConfig } from "../config/site.js";

type LeadFormProps = {
  salesTeamId?: string;
  source?: string;
  formName?: string;
  formType?: string;
  preselectedPart?: string;
  heading?: string;
  subheading?: string;
};

export function LeadForm({
  salesTeamId = "",
  source = siteConfig.leadSource,
  formName = siteConfig.formName,
  formType = siteConfig.formType,
  preselectedPart = "",
  heading = "Find A Part Now",
  subheading = "Choose your vehicle and part. We’ll show estimated market guidance before you submit."
}: LeadFormProps) {
  return (
    <section className="bss-lead-card" data-bss-lead-form-root>
      <div className="bss-lead-head">
        <h2>{heading}</h2>
        <p>{subheading}</p>
      </div>

      <form
        className="bss-lead-form"
        data-bss-lead-form
        data-api-endpoint={siteConfig.leadApiEndpoint}
        data-bootstrap-endpoint={siteConfig.leadFormBootstrapEndpoint}
        data-checkout-base={siteConfig.checkoutBaseUrl}
        noValidate
      >
        <input type="hidden" name="sales_team_id" value={salesTeamId} />
        <input type="hidden" name="source" value={source} />
        <input type="hidden" name="form_name" value={formName} />
        <input type="hidden" name="form_type" value={formType} />
        <input type="hidden" name="company" value="" data-honeypot tabIndex={-1} autoComplete="off" />

        <div className="bss-lead-step" data-step="1">
          <div className="bss-step-label">Vehicle &amp; Part Details</div>
          <div className="bss-form-grid two">
            <label>Year *
              <select name="year" required data-vehicle-year defaultValue="">
                <option value="" disabled>Select Year</option>
              </select>
            </label>
            <label>Part *
              <select name="part_type" required data-part-select defaultValue={preselectedPart}>
                <option value="" disabled>Select Part</option>
                {preselectedPart ? <option value={preselectedPart}>{preselectedPart}</option> : null}
              </select>
            </label>
          </div>
          <div className="bss-form-grid two">
            <label>Make *
              <select name="make" required data-make-select disabled defaultValue="">
                <option value="" disabled>Select Make</option>
              </select>
            </label>
            <label>Model *
              <select name="model" required data-model-select disabled defaultValue="">
                <option value="" disabled>Select Model</option>
              </select>
            </label>
          </div>

          <div className="bss-market-panel" data-market-panel hidden aria-live="polite">
            <div className="bss-market-title">Great news — matching parts may be available for your vehicle.</div>
            <div className="bss-market-subject" data-market-subject></div>
            <div className="bss-market-grid">
              <div className="bss-market-stat"><span>Low Estimated Price</span><strong data-low-price>—</strong></div>
              <div className="bss-market-stat"><span>Market Price Range</span><strong data-price-range>—</strong></div>
              <div className="bss-market-stat"><span>Part Locations Found</span><strong data-location-count>—</strong></div>
              <div className="bss-market-stat"><span>Estimated Availability</span><strong data-estimated-availability>—</strong></div>
            </div>
            <button className="bss-refresh-btn" type="button" data-refresh-availability>Refresh Availability</button>
            <p className="bss-market-note">Inventory changes quickly. Estimates are guidance only; final availability, fitment and price are confirmed by your Big Sky sales team.</p>
          </div>

          <button className="btn btn-primary bss-continue-btn" type="button" data-lead-continue>Continue</button>
        </div>

        <div className="bss-lead-step" data-step="2" hidden>
          <div className="bss-step-label">Contact Details</div>
          <div className="bss-selection-summary" data-selection-summary></div>
          <div className="bss-form-grid two">
            <label>First Name *<input name="first_name" autoComplete="given-name" required /></label>
            <label>Last Name *<input name="last_name" autoComplete="family-name" required /></label>
          </div>
          <div className="bss-form-grid two">
            <label>Phone *<input name="contact_phone" type="tel" inputMode="tel" autoComplete="tel" required /></label>
            <label>Email *<input name="contact_email" type="email" autoComplete="email" required /></label>
          </div>
          <label>ZIP Code *<input name="zip" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" maxLength={5} required /></label>
          <label>VIN <span className="optional">Optional</span><input name="vin" maxLength={17} autoCapitalize="characters" /></label>
          <label>Notes <span className="optional">Optional</span><textarea name="notes" rows={3}></textarea></label>

          <button className="btn btn-primary btn-submit" type="submit">Get Exact Price &amp; Availability</button>
          <button className="bss-back-btn" type="button" data-lead-back>Back</button>
          <p className="form-note">By submitting, you agree that Big Sky Salvage may contact you about this request. Message and data rates may apply for SMS.</p>
          <div className="form-status" data-form-status role="status" aria-live="polite"></div>
        </div>
      </form>
    </section>
  );
}
