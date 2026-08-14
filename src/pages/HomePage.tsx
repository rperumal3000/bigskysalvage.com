import React from "react";
import { siteConfig } from "../config/site.js";
import { SalesTeamSearch } from "../components/SalesTeamSearch.js";

const navItems = [
  ["Used Engines", "/used-engines/"],
  ["Used Transmissions", "/used-transmissions/"],
  ["Used ABS Modules", "/used-abs-modules/"],
  ["Find Your Sales Team", "#find-sales-team"]
] as const;

export function HomePage() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="/" aria-label="Big Sky Salvage home">
            <span className="brand-mark">BSS</span>
            <span className="brand-copy"><strong>BIG SKY</strong><span>SALVAGE</span></span>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <a className="btn btn-secondary" href="#find-sales-team">Find Your Sales Team</a>
            <a className="btn btn-primary" href="#quote">Request a Quote</a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero home-hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Big Sky Salvage • Used Auto Parts Nationwide</span>
              <h1>One Big Sky Salvage. The Right Part. The Right Sales Team.</h1>
              <p className="hero-lede">Request used engines, transmissions, ABS modules, and other OEM used auto parts with vehicle fitment support and nationwide shipping options.</p>
              <div className="hero-actions">
                <a className="btn btn-primary btn-large" href="#quote">Request a Quote</a>
                <a className="btn btn-light btn-large" href="#find-sales-team">Find Your Sales Team</a>
              </div>
              <div className="trust-row" aria-label="Service highlights">
                <span>VIN / fitment verification available</span>
                <span>Warranty options</span>
                <span>Nationwide shipping</span>
              </div>
            </div>

            <div className="quote-card" id="quote">
              <div className="quote-card-head">
                <span className="eyebrow dark">Corporate Quote Request</span>
                <h2>Tell us what you need</h2>
                <p>New requests submitted through the corporate website are routed by Big Sky rather than automatically assigned to Sales Team 1.</p>
              </div>
              <form id="corporate-lead-form" data-api-endpoint={siteConfig.leadApiEndpoint}>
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
                <input type="hidden" name="source" value={siteConfig.leadSource} />
                <input type="hidden" name="form_name" value={siteConfig.formName} />
                <input type="hidden" name="form_type" value={siteConfig.formType} />
                <input type="hidden" name="sales_team_id" value="" />
                <button className="btn btn-primary btn-submit" type="submit">Get My Quote</button>
                <p className="form-note">By submitting, you agree that Big Sky Salvage may contact you about this request. Message and data rates may apply for SMS.</p>
                <div id="form-status" className="form-status" role="status" aria-live="polite"></div>
              </form>
            </div>
          </div>
        </section>

        <section className="service-strip">
          <div className="container service-grid media-service-grid">
            <article><img className="service-photo" src="/assets/engine-bigsky.webp" alt="Used engine available through Big Sky Salvage" loading="lazy"/><strong>Used Engines</strong><span>Vehicle-specific engine sourcing and fitment support.</span><a href="/used-engines/">Explore engines →</a></article>
            <article><img className="service-photo" src="/assets/transmission-bigsky.webp" alt="Used transmission available through Big Sky Salvage" loading="lazy"/><strong>Used Transmissions</strong><span>Automatic, manual, and applicable transmission options.</span><a href="/used-transmissions/">Explore transmissions →</a></article>
            <article><img className="service-photo" src="/assets/hero.webp" alt="Big Sky Salvage facility" loading="lazy"/><strong>Big Sky Salvage</strong><span>One Big Sky brand with dedicated sales teams and customer support.</span><a href="/about/">About Big Sky →</a></article>
          </div>
        </section>

        <SalesTeamSearch />

        <section className="section soft">
          <div className="container split">
            <div>
              <span className="eyebrow dark">How Big Sky Works</span>
              <h2>One brand. Multiple accountable sales teams.</h2>
              <p>Big Sky Salvage operates under one customer-facing brand while individual sales teams maintain their own contact information and sales attribution. If you already worked with a Big Sky sales team, use the sales-team search above to reconnect with the correct team or representative.</p>
              <a className="btn btn-secondary" href="#find-sales-team">Find Your Sales Team</a>
            </div>
            <ol className="steps">
              <li><span>01</span><div><strong>Share your vehicle</strong><p>Year, make, model, requested part, and VIN when available.</p></div></li>
              <li><span>02</span><div><strong>We verify the request</strong><p>Big Sky reviews fitment details and current sourcing options.</p></div></li>
              <li><span>03</span><div><strong>Quote and fulfillment</strong><p>Your assigned team follows through on pricing, payment, and shipping details.</p></div></li>
            </ol>
          </div>
        </section>

        <section className="section">
          <div className="container centered narrow">
            <span className="eyebrow dark">Big Sky Salvage</span>
            <h2>Built around the customer, not around one sales team.</h2>
            <p>The corporate website and Google Business Profile represent Big Sky Salvage as a whole. Team-specific Google Ads traffic is routed to dedicated Big Sky sales-team pages so customers can clearly identify who handled their request or order.</p>
            <div className="cta-row"><a className="btn btn-primary" href="#quote">Request a Quote</a><a className="btn btn-secondary" href="#find-sales-team">Find Your Sales Team</a></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div><img className="footer-logo" src="/assets/logo.webp" alt="Big Sky Salvage"/><p>Used auto parts sourcing with fitment support and nationwide shipping options.</p></div>
          <div><strong>Parts</strong><a href="/used-engines/">Used Engines</a><a href="/used-transmissions/">Used Transmissions</a><a href="/used-abs-modules/">Used ABS Modules</a><a href="/used-parts/">Recently Sold / Used Parts</a></div>
          <div><strong>Customer Support</strong><a href="#find-sales-team">Find Your Sales Team</a><a href="/contact/">Contact</a><a href="/shipping-policy/">Shipping Policy</a><a href="/warranty-terms-and-conditions/">Warranty & Terms</a></div>
          <div><strong>Business</strong><span>{siteConfig.registeredAddress.street}</span><span>{siteConfig.registeredAddress.city}, {siteConfig.registeredAddress.state} {siteConfig.registeredAddress.postalCode}</span><a href="/privacy-policy/">Privacy Policy</a></div>
        </div>
        <div className="container footer-bottom"><span>© 2026 Big Sky Salvage LLC</span><span>Powered by My Safari Apps LLC</span></div>
      </footer>
    </>
  );
}
