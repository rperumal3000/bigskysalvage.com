import React from "react";
import { siteConfig } from "../config/site.js";
import { SiteHeader } from "../ui/SiteHeader.js";
import { SiteFooter } from "../ui/SiteFooter.js";
import { PageHero } from "../ui/PageHero.js";

export function ContactPage(){
  return <>
    <SiteHeader
      primaryCta={{label:"Send a Message",href:"#contact-form"}}
    />
    <main>
      <PageHero
        eyebrow="Contact Big Sky Salvage"
        title="How Can We Help?"
        description="Choose the path that matches your request. Existing customers can reconnect directly with their sales team, while new part requests and general messages can be submitted online."
      />

      <section className="section"><div className="container"><div className="category-grid">
        <a className="category-card" href="/sales/"><span className="category-kicker">Existing Customer</span><strong>Find Your Sales Team</strong><span>Search by team number, representative name, extension, toll-free number, or direct local number.</span></a>
        <a className="category-card" href="/#quote"><span className="category-kicker">New Part Request</span><strong>Request a Quote</strong><span>Submit year, make, model, part and VIN when available for a new used-parts request.</span></a>
        <a className="category-card" href="#contact-form"><span className="category-kicker">General Question</span><strong>Send Big Sky a Message</strong><span>Use the contact form below for a general company or customer-service inquiry.</span></a>
      </div></div></section>

      <section className="section soft"><div className="container split"><div><span className="eyebrow dark">Sales Team Support</span><h2>Already working with a representative?</h2><p>Big Sky Salvage does not use a single corporate sales phone number. Each sales team has its own toll-free number, and each representative has an extension and direct local number.</p><p>For an existing quote, order, or prior conversation, the fastest path is to locate the team or representative you already worked with.</p><a className="btn btn-primary" href="/sales/">Search Sales Teams</a></div><div><span className="eyebrow dark">Business Address</span><h2>Big Sky Salvage LLC</h2><p>{siteConfig.registeredAddress.street}<br/>{siteConfig.registeredAddress.city}, {siteConfig.registeredAddress.state} {siteConfig.registeredAddress.postalCode}<br/>United States</p><p className="form-note">For sales assistance, use the Sales Team Directory rather than relying on the business address to identify your sales representative.</p></div></div></section>

      <section className="section" id="contact-form"><div className="container narrow"><div className="centered"><span className="eyebrow dark">General Contact</span><h2>Send Big Sky Salvage a message</h2><p>For a new part quote, use the dedicated quote form. For an existing sales relationship, use the team directory. This form is for other Big Sky Salvage inquiries.</p></div><div className="quote-card"><form id="corporate-contact-form" data-api-endpoint={siteConfig.leadApiEndpoint}><label>Name<input name="contact_name" autoComplete="name" required /></label><div className="form-grid two"><label>Phone<input name="contact_phone" type="tel" autoComplete="tel" /></label><label>Email<input name="contact_email" type="email" autoComplete="email" required /></label></div><label>Reason for contacting Big Sky<select name="contact_reason" required defaultValue=""><option value="" disabled>Select a reason</option><option value="customer_service">Customer service</option><option value="order_question">Order question</option><option value="business_inquiry">Business inquiry</option><option value="website_question">Website question</option><option value="other">Other</option></select></label><label>Order number <span className="optional">If applicable</span><input name="order_number" /></label><label>Message<textarea name="message" rows={6} required></textarea></label><input type="hidden" name="source" value={siteConfig.leadSource}/><input type="hidden" name="form_name" value="corporate_contact"/><input type="hidden" name="form_type" value="contact_request"/><input type="hidden" name="sales_team_id" value=""/><button className="btn btn-primary btn-submit" type="submit">Send Message</button><p className="form-note">By submitting, you agree that Big Sky Salvage may contact you regarding this inquiry. Message and data rates may apply for SMS.</p><div id="form-status" className="form-status" role="status" aria-live="polite"></div></form></div></div></section>
    </main>
    <SiteFooter />
  </>;
}
