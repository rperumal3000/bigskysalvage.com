import React from "react";
import { siteConfig } from "../config/site.js";
import { salesTeams } from "../config/salesTeams.js";

const team = salesTeams.find((item) => item.id === "team-001")!;

function telHref(value: string) {
  return `tel:${value.replace(/[^+\d]/g, "")}`;
}

export function Team001Page() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="/" aria-label="Big Sky Salvage home">
            <span className="brand-mark">BSS</span>
            <span className="brand-copy"><strong>BIG SKY</strong><span>SALVAGE</span></span>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="/">Home</a>
            <a href="/sales/">Sales Teams</a>
            <a href="/used-engines/">Used Engines</a>
            <a href="/used-transmissions/">Used Transmissions</a>
            <a href="/used-abs-modules/">ABS Modules</a>
          </nav>
          <div className="header-actions">
            <a className="btn btn-secondary" href={telHref(team.tollFree)}>Call {team.label}</a>
            <a className="btn btn-primary" href="#quote">Get a Quote</a>
          </div>
        </div>
      </header>

      <main>
        <section className="team-hero">
          <div className="container team-hero-grid">
            <div className="team-hero-copy">
              <span className="eyebrow">Big Sky Salvage • {team.label}</span>
              <h1>Your Big Sky Salvage Sales Team</h1>
              <p className="hero-lede">Contact {team.label} for used OEM auto parts, fitment support, pricing, and order assistance.</p>
              <div className="team-contact-primary">
                <span>Team Toll-Free</span>
                <a href={telHref(team.tollFree)}>{team.tollFree}</a>
                <small>Use the representative extension listed below.</small>
              </div>
              <div className="hero-actions">
                <a className="btn btn-primary btn-large" href="#quote">Request a Quote</a>
                <a className="btn btn-light btn-large" href="#representatives">Find My Representative</a>
              </div>
              <div className="trust-row" aria-label="Service highlights">
                <span>VIN / fitment verification available</span>
                <span>Warranty options</span>
                <span>Nationwide shipping</span>
              </div>
            </div>

            <aside className="team-summary-card" aria-label="Team 001 contact summary">
              <span className="eyebrow dark">Sales Team 001</span>
              <h2>Already working with us?</h2>
              <p>Call the team toll-free number and enter your representative's extension, or call the representative's direct local number.</p>
              <a className="team-summary-number" href={telHref(team.tollFree)}>{team.tollFree}</a>
              <a className="btn btn-secondary" href="#representatives">View Team 001 Representatives</a>
            </aside>
          </div>
        </section>

        <section className="service-strip">
          <div className="container service-grid">
            <article><strong>Used Engines</strong><span>Request vehicle-specific engine options and fitment support.</span><a href="#quote">Request engine quote →</a></article>
            <article><strong>Used Transmissions</strong><span>Request automatic, manual, and applicable transmission options.</span><a href="#quote">Request transmission quote →</a></article>
            <article><strong>ABS Modules</strong><span>Request OEM ABS pumps, modules, and assemblies where available.</span><a href="/sales/team-001/abs-module/">ABS module page →</a></article>
          </div>
        </section>

        <section className="section" id="quote">
          <div className="container team-quote-grid">
            <div>
              <span className="eyebrow dark">Team 001 Quote Request</span>
              <h2>Tell Team 001 what part you need</h2>
              <p>This form preserves Team 001 attribution from the first request through the SalvagePilot lead workflow.</p>
              <div className="team-attribution-note">
                <strong>Assigned sales team:</strong>
                <span>Team 001</span>
              </div>
            </div>

            <div className="quote-card team-quote-card">
              <form data-lead-form data-api-endpoint={siteConfig.leadApiEndpoint}>
                <div className="form-grid two">
                  <label>Year<input name="year" inputMode="numeric" placeholder="2019" required /></label>
                  <label>Make<input name="make" placeholder="Ford" required /></label>
                </div>
                <div className="form-grid two">
                  <label>Model<input name="model" placeholder="F-150" required /></label>
                  <label>Part needed<select name="part_type" required defaultValue=""><option value="" disabled>Select a part</option><option>Engine</option><option>Transmission</option><option>ABS Module</option><option>Other</option></select></label>
                </div>
                <label>VIN <span className="optional">Optional</span><input name="vin" placeholder="17-character VIN" maxLength={17} /></label>
                <label>Name<input name="contact_name" autoComplete="name" required /></label>
                <div className="form-grid two">
                  <label>Phone<input name="contact_phone" type="tel" autoComplete="tel" required /></label>
                  <label>Email<input name="contact_email" type="email" autoComplete="email" /></label>
                </div>
                <input type="hidden" name="source" value="google_ads_team_page" />
                <input type="hidden" name="form_name" value="team_001_quote" />
                <input type="hidden" name="form_type" value="quote_request" />
                <input type="hidden" name="sales_team_id" value="team-001" />
                <button className="btn btn-primary btn-submit" type="submit">Get My Quote</button>
                <p className="form-note">By submitting, you agree that Big Sky Salvage may contact you about this request. Message and data rates may apply for SMS.</p>
                <div className="form-status" data-form-status role="status" aria-live="polite"></div>
              </form>
            </div>
          </div>
        </section>

        <section className="section soft" id="representatives">
          <div className="container">
            <div className="team-rep-heading">
              <span className="eyebrow dark">Team 001 Directory</span>
              <h2>Contact your representative directly</h2>
              <p>Use the Team 001 toll-free number with the listed extension, or call the direct local number.</p>
            </div>
            <div className="rep-grid">
              {team.members.map((member) => (
                <article className="rep-card" key={member.extension}>
                  <span className="rep-extension">Ext. {member.extension}</span>
                  <h3>{member.name}</h3>
                  <div className="rep-phone-group">
                    <span>Team toll-free</span>
                    <a href={telHref(team.tollFree)}>{team.tollFree}</a>
                  </div>
                  <div className="rep-phone-group">
                    <span>Direct local</span>
                    <a href={telHref(member.directLocal)}>{member.directLocal}</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container split">
            <div>
              <span className="eyebrow dark">How It Works</span>
              <h2>Simple path from request to order</h2>
              <p>Team 001 handles the sales relationship while Big Sky Salvage remains the customer-facing business and brand.</p>
            </div>
            <ol className="steps">
              <li><span>01</span><div><strong>Send vehicle details</strong><p>Year, make, model, requested part, and VIN when available.</p></div></li>
              <li><span>02</span><div><strong>Fitment review</strong><p>The team reviews the request and confirms available sourcing options.</p></div></li>
              <li><span>03</span><div><strong>Quote and fulfillment</strong><p>Team 001 follows through on pricing, payment, and shipping details.</p></div></li>
            </ol>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div><div className="footer-brand">BIG SKY SALVAGE</div><p>{team.label} is one of Big Sky Salvage's separately accountable sales teams.</p></div>
          <div><strong>Team 001</strong><a href={telHref(team.tollFree)}>{team.tollFree}</a><a href="#representatives">Representatives</a><a href="/sales/team-001/abs-module/">ABS Module Sales</a></div>
          <div><strong>Customer Support</strong><a href="/sales/">Find Your Sales Team</a><a href="/contact/">Contact</a><a href="/shipping-policy/">Shipping Policy</a><a href="/warranty-terms-and-conditions/">Warranty & Terms</a></div>
          <div><strong>Business</strong><span>{siteConfig.registeredAddress.street}</span><span>{siteConfig.registeredAddress.city}, {siteConfig.registeredAddress.state} {siteConfig.registeredAddress.postalCode}</span><a href="/privacy-policy/">Privacy Policy</a></div>
        </div>
        <div className="container footer-bottom"><span>© 2026 Big Sky Salvage LLC</span><span>Powered by My Safari Apps LLC</span></div>
      </footer>
    </>
  );
}
