import React from "react";
import { siteConfig } from "../config/site.js";
import { salesTeams } from "../config/salesTeams.js";

const team = salesTeams.find((item) => item.id === "team-001")!;

function telHref(value: string) {
  return `tel:${value.replace(/[^+\d]/g, "")}`;
}

export function Team001AbsModulePage() {
  return (
    <>
      <header className="site-header ads-header">
        <div className="container header-inner">
          <a className="brand" href="/" aria-label="Big Sky Salvage home">
            <span className="brand-mark">BSS</span>
            <span className="brand-copy"><strong>BIG SKY</strong><span>SALVAGE</span></span>
          </a>
          <div className="ads-team-id">
            <span>Sales Team 001</span>
            <small>ABS Module Specialists</small>
          </div>
          <div className="header-actions">
            <a className="btn btn-secondary ads-call" href={telHref(team.tollFree)}>Call {team.tollFree}</a>
            <a className="btn btn-primary" href="#quote">Get ABS Quote</a>
          </div>
        </div>
      </header>

      <main>
        <section className="abs-hero">
          <div className="container abs-hero-grid">
            <div className="abs-hero-copy">
              <span className="eyebrow">Big Sky Salvage • Team 001</span>
              <h1>Need the Correct Used ABS Module, Pump or Assembly?</h1>
              <p className="hero-lede">Send your vehicle information and Team 001 will review the request for fitment and available used OEM ABS options.</p>

              <div className="abs-phone-panel">
                <span>Speak with Team 001</span>
                <a href={telHref(team.tollFree)}>{team.tollFree}</a>
                <small>Already have a representative? Call the team number and enter their extension.</small>
              </div>

              <div className="abs-proof-row" aria-label="ABS sales support">
                <span>VIN / fitment review available</span>
                <span>Part-number review when available</span>
                <span>Nationwide shipping options</span>
                <span>Warranty options available</span>
              </div>
            </div>

            <aside className="quote-card abs-quote-card" id="quote">
              <div className="quote-card-head">
                <span className="eyebrow dark">Free ABS Parts Quote</span>
                <h2>Tell us about your vehicle</h2>
                <p>VIN is recommended because ABS components can vary by vehicle configuration.</p>
              </div>

              <form data-lead-form data-api-endpoint={siteConfig.leadApiEndpoint}>
                <label>VIN <span className="optional">Recommended</span><input name="vin" placeholder="17-character VIN" maxLength={17} autoComplete="off" /></label>
                <div className="form-grid three abs-vehicle-grid">
                  <label>Year<input name="year" inputMode="numeric" placeholder="2019" required /></label>
                  <label>Make<input name="make" placeholder="Ford" required /></label>
                  <label>Model<input name="model" placeholder="F-150" required /></label>
                </div>
                <label>ABS part needed<select name="part_type" required defaultValue="ABS Module"><option>ABS Module</option><option>ABS Pump</option><option>ABS Assembly</option><option>Not Sure</option></select></label>
                <label>Full Name<input name="contact_name" autoComplete="name" required /></label>
                <div className="form-grid two">
                  <label>Phone<input name="contact_phone" type="tel" autoComplete="tel" required /></label>
                  <label>Email<input name="contact_email" type="email" autoComplete="email" /></label>
                </div>
                <input type="hidden" name="source" value="google_ads_team_product_page" />
                <input type="hidden" name="form_name" value="team_001_abs_module_quote" />
                <input type="hidden" name="form_type" value="quote_request" />
                <input type="hidden" name="sales_team_id" value="team-001" />
                <button className="btn btn-primary btn-submit abs-submit" type="submit">Get My ABS Quote</button>
                <p className="form-note">By submitting, you agree that Big Sky Salvage may contact you about this request. Message and data rates may apply for SMS.</p>
                <div className="form-status" data-form-status role="status" aria-live="polite"></div>
              </form>
            </aside>
          </div>
        </section>

        <section className="abs-value-strip">
          <div className="container abs-value-grid">
            <div><strong>ABS Module</strong><span>Electronic control-module requests</span></div>
            <div><strong>ABS Pump</strong><span>Hydraulic pump requests</span></div>
            <div><strong>ABS Assembly</strong><span>Module and pump assembly requests</span></div>
            <div><strong>Not Sure?</strong><span>Send VIN and vehicle details</span></div>
          </div>
        </section>

        <section className="section abs-fitment-section">
          <div className="container split">
            <div>
              <span className="eyebrow dark">Fitment First</span>
              <h2>ABS parts can look alike and still be different.</h2>
              <p>Vehicle year, make and model are the starting point. VIN and any available part number can help Team 001 review the request before quoting an available unit.</p>
              <div className="cta-row left"><a className="btn btn-primary" href="#quote">Request ABS Quote</a><a className="btn btn-secondary" href={telHref(team.tollFree)}>Call Team 001</a></div>
            </div>
            <div className="abs-checklist">
              <article><span>01</span><div><strong>Send vehicle details</strong><p>Year, make, model and VIN when available.</p></div></article>
              <article><span>02</span><div><strong>Identify the ABS request</strong><p>Module, pump, assembly, or let the team help narrow it down.</p></div></article>
              <article><span>03</span><div><strong>Review sourcing options</strong><p>Team 001 reviews fitment information and available used OEM options.</p></div></article>
              <article><span>04</span><div><strong>Quote and fulfillment</strong><p>Pricing, payment and shipping details are handled by your Big Sky sales team.</p></div></article>
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container abs-specialist-grid">
            <div>
              <span className="eyebrow dark">Team 001 Support</span>
              <h2>Prefer to speak with a parts specialist?</h2>
              <p>Call Team 001 directly. Existing customers can use their representative's extension, while new callers can connect through the Team 001 sales line.</p>
              <a className="abs-big-phone" href={telHref(team.tollFree)}>{team.tollFree}</a>
            </div>
            <div className="abs-rep-mini-grid">
              {team.members.slice(0,4).map((member) => (
                <article key={member.extension}>
                  <strong>{member.name}</strong>
                  <span>Ext. {member.extension}</span>
                  <a href={telHref(member.directLocal)}>{member.directLocal}</a>
                </article>
              ))}
              <a className="abs-all-reps" href="/sales/team-001/#representatives">View all Team 001 representatives →</a>
            </div>
          </div>
        </section>

        <section className="abs-final-cta">
          <div className="container centered narrow">
            <span className="eyebrow">Big Sky Salvage • Team 001</span>
            <h2>Ready to find the right ABS component?</h2>
            <p>Send the vehicle information now or call Team 001.</p>
            <div className="cta-row"><a className="btn btn-primary btn-large" href="#quote">Get ABS Quote</a><a className="btn btn-light btn-large" href={telHref(team.tollFree)}>Call {team.tollFree}</a></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div><div className="footer-brand">BIG SKY SALVAGE</div><p>Team 001 ABS sales page for used OEM ABS module, pump and assembly requests.</p></div>
          <div><strong>Team 001</strong><a href={telHref(team.tollFree)}>{team.tollFree}</a><a href="/sales/team-001/">Team 001 Page</a><a href="/sales/">Sales Team Directory</a></div>
          <div><strong>Customer Support</strong><a href="/contact/">Contact</a><a href="/shipping-policy/">Shipping Policy</a><a href="/warranty-terms-and-conditions/">Warranty & Terms</a></div>
          <div><strong>Business</strong><span>{siteConfig.registeredAddress.street}</span><span>{siteConfig.registeredAddress.city}, {siteConfig.registeredAddress.state} {siteConfig.registeredAddress.postalCode}</span><a href="/privacy-policy/">Privacy Policy</a></div>
        </div>
        <div className="container footer-bottom"><span>© 2026 Big Sky Salvage LLC</span><span>Powered by My Safari Apps LLC</span></div>
      </footer>
    </>
  );
}
