import React from "react";
import { LeadForm } from "../components/LeadForm.js";
import { SiteHeader } from "../ui/SiteHeader.js";
import { SiteFooter } from "../ui/SiteFooter.js";
import { PageHero } from "../ui/PageHero.js";

export function UsedPartsPage(){
  return <>
    <SiteHeader primaryCta={{label:"Request a Quote",href:"#quote"}} />
    <main>
      <PageHero
        eyebrow="Big Sky Salvage • Used Parts"
        title="Used Auto Parts by Vehicle & Part"
        description="Explore factual Big Sky Salvage used-parts pages organized around vehicle and part combinations. Qualifying pages are created from completed transaction data rather than fabricated inventory or generic mass-generated content."
        actions={<><a className="btn btn-primary btn-large" href="#quote">Request a Part Quote</a><a className="btn btn-light btn-large" href="/sales/">Find Your Sales Team</a></>}
      />

      <section className="section" id="quote"><div className="container narrow"><LeadForm formName="used_parts_quote" formType="product_quote" heading="Find the used part you need" subheading="Choose your vehicle and part to see market guidance, part locations, and estimated availability before submitting." /></div></section>

      <section className="section"><div className="container"><div className="centered narrow"><span className="eyebrow dark">Browse Major Part Categories</span><h2>Start with the part you need</h2><p>These corporate category pages help customers request parts while transaction-driven pages below provide vehicle-and-part-specific information as qualifying sales are published.</p></div><div className="category-grid"><a className="category-card" href="/used-engines/"><span className="category-kicker">Powertrain</span><strong>Used Engines</strong><span>Request an engine quote using year, make, model and VIN when available.</span></a><a className="category-card" href="/used-transmissions/"><span className="category-kicker">Drivetrain</span><strong>Used Transmissions</strong><span>Request a transmission quote with vehicle-specific fitment information.</span></a><a className="category-card" href="/used-abs-modules/"><span className="category-kicker">Braking</span><strong>Used ABS Parts</strong><span>Request ABS modules, pumps and assemblies with VIN review available.</span></a></div></div></section>

      <section className="section soft"><div className="container"><div className="split"><div><span className="eyebrow dark">Transaction-Driven SEO</span><h2>Pages grow from qualifying Big Sky transactions</h2><p>SalvagePilot uses normalized year, make, model and part data from qualifying completed transactions to determine whether a canonical used-parts page should be created or an existing page should be updated.</p><p>The canonical pattern is <strong>/used-parts/year-make-model-part/</strong>. This keeps one authoritative page for each normalized vehicle-and-part combination and prevents duplicate competing pages.</p></div><ol className="steps"><li><span>01</span><div><strong>Qualifying transaction</strong><p>A completed transaction supplies verified vehicle and part facts.</p></div></li><li><span>02</span><div><strong>Canonical check</strong><p>SalvagePilot normalizes the combination and checks whether its canonical page already exists.</p></div></li><li><span>03</span><div><strong>Create or update</strong><p>A new factual page is queued only when needed; later qualifying transactions can support the existing canonical page.</p></div></li></ol></div></div></section>

      <section className="section"><div className="container"><div className="centered narrow"><span className="eyebrow dark">Recently Published Used Parts</span><h2>Vehicle + part pages</h2><p>This section is intentionally data-driven. SalvagePilot will populate it with eligible published transaction pages. No sample transactions are displayed because Big Sky pages must be based on verified transaction facts.</p></div><div id="transaction-page-list" className="empty-state"><strong>Published transaction pages will appear here.</strong><span>Until SalvagePilot supplies eligible records, this hub remains free of fabricated vehicle, inventory, pricing, customer, or transaction data.</span></div></div></section>

      <section className="section soft"><div className="container centered narrow"><span className="eyebrow dark">Need a Part Now?</span><h2>Send Big Sky your vehicle and part request</h2><p>You do not need to find an existing transaction page before requesting a quote. Use the quote form above for a new request, or reconnect with your existing sales team.</p><div className="cta-row"><a className="btn btn-primary btn-large" href="#quote">Request a Quote</a><a className="btn btn-secondary btn-large" href="/sales/">Find Your Sales Team</a></div></div></section>
    </main>
    <SiteFooter />
  </>;
}
