import React from "react";
import { siteConfig } from "../config/site.js";

export function SiteFooter(){return <footer className="site-footer"><div className="container footer-grid">
  <div><img className="footer-logo" src="/assets/logo.webp" alt="Big Sky Salvage LLC"/><p>Used auto parts sourcing with fitment support and nationwide shipping options.</p></div>
  <div><strong>Parts</strong><a href="/used-engines/">Used Engines</a><a href="/used-transmissions/">Used Transmissions</a><a href="/used-abs-modules/">Used ABS Modules</a><a href="/used-parts/">Used Parts</a></div>
  <div><strong>Customer Support</strong><a href="/sales/">Find Your Sales Team</a><a href="/contact/">Contact</a><a href="/shipping-policy/">Shipping Policy</a><a href="/warranty-terms-and-conditions/">Warranty &amp; Terms</a></div>
  <div><strong>Business</strong><span>{siteConfig.registeredAddress.street}</span><span>{siteConfig.registeredAddress.city}, {siteConfig.registeredAddress.state} {siteConfig.registeredAddress.postalCode}</span><a href="/about/">About Big Sky</a><a href="/privacy-policy/">Privacy Policy</a></div>
</div><div className="container footer-bottom"><span>© 2026 Big Sky Salvage LLC</span><span>Powered by My Safari Apps LLC</span></div></footer>;}
