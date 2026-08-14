import React from "react";
import { SalesTeamSearch } from "../components/SalesTeamSearch.js";
import { LeadForm } from "../components/LeadForm.js";
import { SiteHeader } from "../ui/SiteHeader.js";
import { SiteFooter } from "../ui/SiteFooter.js";

const homeNav = [
  { label: "Used Engines", href: "/used-engines/" },
  { label: "Used Transmissions", href: "/used-transmissions/" },
  { label: "Used ABS Modules", href: "/used-abs-modules/" },
  { label: "Find Your Sales Team", href: "#find-sales-team" }
];

export function HomePage() {
  return (
    <>
      <SiteHeader nav={homeNav} secondaryCta={{ label: "Find Your Sales Team", href: "#find-sales-team" }} primaryCta={{ label: "Request a Quote", href: "#quote" }} />
      <main>
        <section className="hero home-hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Big Sky Salvage • Used Auto Parts Nationwide</span>
              <h1>One Big Sky Salvage. The Right Part. The Right Sales Team.</h1>
              <p className="hero-lede">Request used engines, transmissions, ABS modules, and other OEM used auto parts with vehicle fitment support and nationwide shipping options.</p>
              <div className="hero-actions"><a className="btn btn-primary btn-large" href="#quote">Request a Quote</a><a className="btn btn-light btn-large" href="#find-sales-team">Find Your Sales Team</a></div>
              <div className="trust-row" aria-label="Service highlights"><span>VIN / fitment verification available</span><span>Warranty options</span><span>Nationwide shipping</span></div>
            </div>
            <div id="quote"><LeadForm salesTeamId="" source="corporate_web" formName="corporate_home_quote" formType="quote_request" /></div>
          </div>
        </section>
        <section className="service-strip"><div className="container service-grid media-service-grid"><article><img className="service-photo" src="/assets/engine-bigsky.webp" alt="Used engine available through Big Sky Salvage" loading="lazy" decoding="async"/><strong>Used Engines</strong><span>Vehicle-specific engine sourcing and fitment support.</span><a href="/used-engines/">Explore engines →</a></article><article><img className="service-photo" src="/assets/transmission-bigsky.webp" alt="Used transmission available through Big Sky Salvage" loading="lazy" decoding="async"/><strong>Used Transmissions</strong><span>Automatic, manual, and applicable transmission options.</span><a href="/used-transmissions/">Explore transmissions →</a></article><article><img className="service-photo" src="/assets/hero.webp" alt="Big Sky Salvage facility" loading="lazy" decoding="async"/><strong>Big Sky Salvage</strong><span>One Big Sky brand with dedicated sales teams and customer support.</span><a href="/about/">About Big Sky →</a></article></div></section>
        <SalesTeamSearch />
        <section className="section soft"><div className="container split"><div><span className="eyebrow dark">How Big Sky Works</span><h2>One brand. Multiple accountable sales teams.</h2><p>Big Sky Salvage operates under one customer-facing brand while individual sales teams maintain their own contact information and sales attribution. If you already worked with a Big Sky sales team, use the sales-team search above to reconnect with the correct team or representative.</p><a className="btn btn-secondary" href="#find-sales-team">Find Your Sales Team</a></div><ol className="steps"><li><span>01</span><div><strong>Share your vehicle</strong><p>Year, make, model, requested part, and VIN when available.</p></div></li><li><span>02</span><div><strong>We verify the request</strong><p>Big Sky reviews fitment details and current sourcing options.</p></div></li><li><span>03</span><div><strong>Quote and fulfillment</strong><p>Your assigned team follows through on pricing, payment, and shipping details.</p></div></li></ol></div></section>
        <section className="section"><div className="container centered narrow"><span className="eyebrow dark">Big Sky Salvage</span><h2>Built around the customer, not around one sales team.</h2><p>The corporate website and Google Business Profile represent Big Sky Salvage as a whole. Team-specific Google Ads traffic is routed to dedicated Big Sky sales-team pages so customers can clearly identify who handled their request or order.</p><div className="cta-row"><a className="btn btn-primary" href="#quote">Request a Quote</a><a className="btn btn-secondary" href="#find-sales-team">Find Your Sales Team</a></div></div></section>
      </main>
      <SiteFooter />
    </>
  );
}
