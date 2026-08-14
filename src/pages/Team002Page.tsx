import React from "react";
import { siteConfig } from "../config/site.js";
import { salesTeams } from "../config/salesTeams.js";

const team = salesTeams.find((item) => item.id === "team-002")!;

function telHref(value: string) {
  return `tel:${value.replace(/[^+\d]/g, "")}`;
}

export function Team002Page() {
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
            <a href="#quote">Get a Quote</a>
            <a href="#representatives">Representatives</a>
          </nav>
          <div className="header-actions">
            <a className="btn btn-secondary" href={telHref(team.tollFree)}>Call Team 002</a>
            <a className="btn btn-primary" href="#quote">Get a Free Quote</a>
          </div>
        </div>
      </header>

      <main>
        <section className="team-hero team-002-hero">
          <div className="container team-hero-grid">
            <div className="team-hero-copy">
              <span className="eyebrow">Big Sky Salvage • Sales Team 002</span>
              <h1>Find the Used Auto Part You Need</h1>
              <p className="hero-lede">Send your year, make, model, and part request. Team 002 will review your vehicle information and contact you with available options.</p>
              <div className="team-contact-primary">
                <span>Team 002 Toll-Free</span>
                <a href={telHref(team.tollFree)}>{team.tollFree}</a>
                <small>Already working with a representative? Use the extension listed below.</small>
              </div>
              <div className="trust-row" aria-label="Service highlights">
                <span>VIN / fitment review available</span>
                <span>Used OEM part sourcing</span>
                <span>Nationwide shipping options</span>
              </div>
            </div>

            <div className="quote-card team-002-quote" id="quote">
              <div className="quote-card-head">
                <span className="eyebrow dark">Team 002 Quote</span>
                <h2>Get Your Free Quote</h2>
                <p>Start with the basic vehicle and contact information. VIN can be added when available.</p>
              </div>
              <form data-lead-form data-api-endpoint={siteConfig.leadApiEndpoint}>
                <div className="form-grid two">
                  <label>Year<input name="year" inputMode="numeric" placeholder="2019" required /></label>
                  <label>Make<input name="make" placeholder="Ford" required /></label>
                </div>
                <div className="form-grid two">
                  <label>Model<input name="model" placeholder="F-150" required /></label>
                  <label>Part needed<select name="part_type" required defaultValue=""><option value="" disabled>Select a part</option><option>Engine</option><option>Transmission</option><option>ABS Module</option><option>ABS Pump</option><option>ABS Assembly</option><option>Airbag</option><option>Axle Assembly</option><option>Steering Column</option><option>Driveshaft</option><option>Transfer Case</option><option>Other</option></select></label>
                </div>
                <label>VIN <span className="optional">Optional</span><input name="vin" placeholder="17-character VIN" maxLength={17} /></label>
                <label>Name<input name="contact_name" autoComplete="name" required /></label>
                <div className="form-grid two">
                  <label>Phone<input name="contact_phone" type="tel" autoComplete="tel" required /></label>
                  <label>Email<input name="contact_email" type="email" autoComplete="email" /></label>
                </div>
                <input type="hidden" name="source" value="google_ads_team_page" />
                <input type="hidden" name="form_name" value="team_002_quote" />
                <input type="hidden" name="form_type" value="quote_request" />
                <input type="hidden" name="sales_team_id" value="team-002" />
                <button className="btn btn-primary btn-submit" type="submit">Get My Free Quote</button>
                <p className="form-note">By submitting, you agree that Big Sky Salvage may contact you about this request. Message and data rates may apply for SMS.</p>
                <div className="form-status" data-form-status role="status" aria-live="polite"></div>
              </form>
            </div>
          </div>
        </section>

        <section className="service-strip">
          <div className="container service-grid">
            <article><strong>1. Tell Us Your Vehicle</strong><span>Year, make, model, requested part, and VIN when available.</span><a href="#quote">Start quote →</a></article>
            <article><strong>2. Team 002 Reviews It</strong><span>Your request remains attributed to Sales Team 002 throughout the lead workflow.</span><a href={telHref(team.tollFree)}>Call Team 002 →</a></article>
            <article><strong>3. Receive Options</strong><span>Your representative follows up with available part, fitment, pricing, and fulfillment details.</span><a href="#representatives">Find representative →</a></article>
          </div>
        </section>

        <section className="section" id="representatives">
          <div className="container">
            <div className="team-rep-heading">
              <span className="eyebrow dark">Team 002 Directory</span>
              <h2>Contact your Team 002 representative</h2>
              <p>Call {team.tollFree} and enter the representative extension, or use the direct local number.</p>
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

        <section className="section soft">
          <div className="container split">
            <div>
              <span className="eyebrow dark">Team 002 Sales Path</span>
              <h2>Low-friction lead capture, Big Sky accountability</h2>
              <p>This page is intentionally concise. It keeps the quote form close to the top, preserves Team 002 attribution, and gives returning customers a direct path back to their representative.</p>
              <div className="cta-row left"><a className="btn btn-primary" href="#quote">Get a Free Quote</a><a className="btn btn-secondary" href={telHref(team.tollFree)}>Call {team.tollFree}</a></div>
            </div>
            <ol className="steps">
              <li><span>01</span><div><strong>Lead captured</strong><p>Google Ads and landing-page attribution are retained with Team 002.</p></div></li>
              <li><span>02</span><div><strong>Vehicle reviewed</strong><p>The team reviews the requested part and fitment information.</p></div></li>
              <li><span>03</span><div><strong>Representative follows up</strong><p>Pricing, availability, payment, and fulfillment details are handled by the assigned sales team.</p></div></li>
            </ol>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div><div className="footer-brand">BIG SKY SALVAGE</div><p>Sales Team 002 operates under the unified Big Sky Salvage brand.</p></div>
          <div><strong>Team 002</strong><a href={telHref(team.tollFree)}>{team.tollFree}</a><a href="#quote">Get a Quote</a><a href="#representatives">Representatives</a></div>
          <div><strong>Customer Support</strong><a href="/sales/">Find Your Sales Team</a><a href="/contact/">Contact</a><a href="/shipping-policy/">Shipping Policy</a><a href="/warranty-terms-and-conditions/">Warranty & Terms</a></div>
          <div><strong>Business</strong><span>{siteConfig.registeredAddress.street}</span><span>{siteConfig.registeredAddress.city}, {siteConfig.registeredAddress.state} {siteConfig.registeredAddress.postalCode}</span><a href="/privacy-policy/">Privacy Policy</a></div>
        </div>
        <div className="container footer-bottom"><span>© 2026 Big Sky Salvage LLC</span><span>Powered by My Safari Apps LLC</span></div>
      </footer>
    </>
  );
}
