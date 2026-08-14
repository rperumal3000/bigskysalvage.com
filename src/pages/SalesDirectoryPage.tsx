import React from "react";
import { siteConfig } from "../config/site.js";
import { SalesTeamSearch } from "../components/SalesTeamSearch.js";

const navItems = [
  ["Used Engines", "/used-engines/"],
  ["Used Transmissions", "/used-transmissions/"],
  ["Used ABS Modules", "/used-abs-modules/"],
  ["Request a Quote", "/#quote"]
] as const;

export function SalesDirectoryPage() {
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
            <a className="btn btn-primary" href="/#quote">Request a Quote</a>
          </div>
        </div>
      </header>

      <main>
        <section className="directory-hero">
          <div className="container directory-hero-inner">
            <span className="eyebrow">Big Sky Salvage Customer Service</span>
            <h1>Find Your Sales Team</h1>
            <p>
              Big Sky Salvage has multiple separately accountable sales teams. Use the directory below to reconnect with the team or representative who handled your quote or order.
            </p>
            <div className="directory-notice">
              <strong>No corporate sales phone number is used.</strong>
              <span>Call your team's toll-free number and extension, or call the representative's direct local number.</span>
            </div>
          </div>
        </section>

        <SalesTeamSearch />

        <section className="section soft">
          <div className="container split">
            <div>
              <span className="eyebrow dark">How to use the directory</span>
              <h2>Two ways to reach your representative.</h2>
              <p>
                Every sales team has its own toll-free number. Each representative also has an extension on that team number and a direct local number.
              </p>
            </div>
            <ol className="steps">
              <li><span>01</span><div><strong>Search</strong><p>Enter a team number, representative name, extension, toll-free number, or direct local number.</p></div></li>
              <li><span>02</span><div><strong>Call the team line</strong><p>Use the team's toll-free number and the representative's listed extension.</p></div></li>
              <li><span>03</span><div><strong>Or call direct</strong><p>Use the representative's direct local number to reach that person directly.</p></div></li>
            </ol>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div><div className="footer-brand">BIG SKY SALVAGE</div><p>Used auto parts sourcing with fitment support and nationwide shipping options.</p></div>
          <div><strong>Parts</strong><a href="/used-engines/">Used Engines</a><a href="/used-transmissions/">Used Transmissions</a><a href="/used-abs-modules/">Used ABS Modules</a><a href="/used-parts/">Recently Sold / Used Parts</a></div>
          <div><strong>Customer Support</strong><a href="/sales/">Find Your Sales Team</a><a href="/contact/">Contact</a><a href="/shipping-policy/">Shipping Policy</a><a href="/warranty-terms-and-conditions/">Warranty & Terms</a></div>
          <div><strong>Business</strong><span>{siteConfig.registeredAddress.street}</span><span>{siteConfig.registeredAddress.city}, {siteConfig.registeredAddress.state} {siteConfig.registeredAddress.postalCode}</span><a href="/privacy-policy/">Privacy Policy</a></div>
        </div>
        <div className="container footer-bottom"><span>© 2026 Big Sky Salvage LLC</span><span>Powered by My Safari Apps LLC</span></div>
      </footer>
    </>
  );
}
