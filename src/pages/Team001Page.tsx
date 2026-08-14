import React from "react";
import { LeadForm } from "../components/LeadForm.js";
import { salesTeams } from "../config/salesTeams.js";
import { SiteHeader } from "../ui/SiteHeader.js";
import { SiteFooter } from "../ui/SiteFooter.js";

const team = salesTeams.find((item) => item.id === "team-001")!;

function telHref(value:string){return `tel:${value.replace(/[^+\d]/g,"")}`;}

export function Team001Page(){
  return <>
    <SiteHeader
      nav={[
        {label:"Home",href:"/"},
        {label:"Sales Teams",href:"/sales/"},
        {label:"Used Engines",href:"/used-engines/"},
        {label:"Used Transmissions",href:"/used-transmissions/"},
        {label:"ABS Modules",href:"/used-abs-modules/"}
      ]}
      secondaryCta={{label:`Call ${team.label}`,href:telHref(team.tollFree)}}
      primaryCta={{label:"Get a Quote",href:"#quote"}}
    />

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
            <div className="trust-row" aria-label="Service highlights"><span>VIN / fitment verification available</span><span>Warranty options</span><span>Nationwide shipping</span></div>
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

      <section className="service-strip"><div className="container service-grid">
        <article><strong>Used Engines</strong><span>Request vehicle-specific engine options and fitment support.</span><a href="#quote">Request engine quote →</a></article>
        <article><strong>Used Transmissions</strong><span>Request automatic, manual, and applicable transmission options.</span><a href="#quote">Request transmission quote →</a></article>
        <article><strong>ABS Modules</strong><span>Request OEM ABS pumps, modules, and assemblies where available.</span><a href="/sales/team-001/abs-module/">ABS module page →</a></article>
      </div></section>

      <section className="section" id="quote"><div className="container team-quote-grid">
        <div><span className="eyebrow dark">Team 001 Quote Request</span><h2>Tell Team 001 what part you need</h2><p>This form preserves Team 001 attribution from the first request through the SalvagePilot lead workflow, checkout, order, invoice, and reporting.</p><div className="team-attribution-note"><strong>Assigned sales team:</strong><span>Team 001</span></div></div>
        <LeadForm salesTeamId="team-001" source="google_ads_team_page" formName="team_001_quote" formType="quote_request" heading="Find your part with Team 001" subheading="Choose your vehicle and part to see market guidance, estimated availability, and part locations before submitting." />
      </div></section>

      <section className="section soft" id="representatives"><div className="container"><div className="team-rep-heading"><span className="eyebrow dark">Team 001 Directory</span><h2>Contact your representative directly</h2><p>Use the Team 001 toll-free number with the listed extension, or call the direct local number.</p></div><div className="rep-grid">{team.members.map(member=><article className="rep-card" key={member.extension}><span className="rep-extension">Ext. {member.extension}</span><h3>{member.name}</h3><div className="rep-phone-group"><span>Team toll-free</span><a href={telHref(team.tollFree)}>{team.tollFree}</a></div><div className="rep-phone-group"><span>Direct local</span><a href={telHref(member.directLocal)}>{member.directLocal}</a></div></article>)}</div></div></section>

      <section className="section"><div className="container split"><div><span className="eyebrow dark">How It Works</span><h2>Simple path from request to order</h2><p>Team 001 handles the sales relationship while Big Sky Salvage remains the customer-facing business and brand.</p></div><ol className="steps"><li><span>01</span><div><strong>Send vehicle details</strong><p>Year, make, model, requested part, and VIN when available.</p></div></li><li><span>02</span><div><strong>Fitment review</strong><p>The team reviews the request and confirms available sourcing options.</p></div></li><li><span>03</span><div><strong>Quote and fulfillment</strong><p>Team 001 follows through on pricing, payment, and shipping details.</p></div></li></ol></div></section>
    </main>

    <SiteFooter/>
  </>;
}
