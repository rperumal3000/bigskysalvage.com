import React from "react";
import { LeadForm } from "../components/LeadForm.js";
import { salesTeams } from "../config/salesTeams.js";
import { SiteHeader } from "../ui/SiteHeader.js";
import { SiteFooter } from "../ui/SiteFooter.js";

const team = salesTeams.find((item) => item.id === "team-002")!;

function telHref(value: string) {
  return `tel:${value.replace(/[^+\d]/g, "")}`;
}

const teamNav = [
  { label: "Home", href: "/" },
  { label: "Sales Teams", href: "/sales/" },
  { label: "Get a Quote", href: "#quote" },
  { label: "Representatives", href: "#representatives" }
];

export function Team002Page() {
  return (
    <>
      <SiteHeader
        nav={teamNav}
        secondaryCta={{ label: "Call Team 002", href: telHref(team.tollFree) }}
        primaryCta={{ label: "Get a Free Quote", href: "#quote" }}
      />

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

            <div id="quote">
              <LeadForm
                salesTeamId="team-002"
                source="google_ads_team_page"
                formName="team_002_quote"
                formType="quote_request"
                heading="Get Your Free Quote"
                subheading="Choose your vehicle and part to see market guidance, estimated availability, and part locations before submitting."
              />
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

      <SiteFooter />
    </>
  );
}
