import React from "react";
import { LeadForm } from "../components/LeadForm.js";
import { salesTeams } from "../config/salesTeams.js";
import { SiteHeader } from "../ui/SiteHeader.js";
import { SiteFooter } from "../ui/SiteFooter.js";

const team = salesTeams.find((item) => item.id === "team-001")!;

function telHref(value: string) {
  return `tel:${value.replace(/[^+\d]/g, "")}`;
}

export function Team001AbsModulePage() {
  return (
    <>
      <SiteHeader
        nav={[
          { label: "Team 001", href: "/sales/team-001/" },
          { label: "Sales Teams", href: "/sales/" }
        ]}
        secondaryCta={{ label: `Call ${team.tollFree}`, href: telHref(team.tollFree) }}
        primaryCta={{ label: "Get ABS Quote", href: "#quote" }}
      />

      <main>
        <section className="abs-hero">
          <div className="container abs-hero-grid">
            <div className="abs-hero-copy">
              <span className="eyebrow">Big Sky Salvage • Team 001 • ABS Module Specialists</span>
              <h1>Need the Correct Used ABS Module, Pump or Assembly?</h1>
              <p className="hero-lede">Send your vehicle information and Team 001 will review the request for fitment and available used OEM ABS options.</p>

              <div className="abs-phone-panel">
                <span>Speak with Team 001</span>
                <a href={telHref(team.tollFree)}>{team.tollFree}</a>
                <small>Already have a representative? Call the team number and enter their extension.</small>
              </div>

              <div className="abs-proof-row" aria-label="ABS sales support">
                <span>VIN / fitment review available</span>
                <span>Part-number review when available</span>
                <span>Nationwide shipping options</span>
                <span>Warranty options available</span>
              </div>
            </div>

            <aside id="quote">
              <LeadForm
                salesTeamId="team-001"
                source="google_ads_team_product_page"
                formName="team_001_abs_module_quote"
                formType="quote_request"
                preselectedPart="ABS Module"
                heading="Tell us about your vehicle"
                subheading="ABS components can vary by vehicle configuration. Choose your vehicle to see estimated market guidance before submitting."
              />
            </aside>
          </div>
        </section>

        <section className="abs-value-strip">
          <div className="container abs-value-grid">
            <div><strong>ABS Module</strong><span>Electronic control-module requests</span></div>
            <div><strong>ABS Pump</strong><span>Hydraulic pump requests</span></div>
            <div><strong>ABS Assembly</strong><span>Module and pump assembly requests</span></div>
            <div><strong>Not Sure?</strong><span>Send VIN and vehicle details</span></div>
          </div>
        </section>

        <section className="section abs-fitment-section">
          <div className="container split">
            <div>
              <span className="eyebrow dark">Fitment First</span>
              <h2>ABS parts can look alike and still be different.</h2>
              <p>Vehicle year, make and model are the starting point. VIN and any available part number can help Team 001 review the request before quoting an available unit.</p>
              <div className="cta-row left"><a className="btn btn-primary" href="#quote">Request ABS Quote</a><a className="btn btn-secondary" href={telHref(team.tollFree)}>Call Team 001</a></div>
            </div>
            <div className="abs-checklist">
              <article><span>01</span><div><strong>Send vehicle details</strong><p>Year, make, model and VIN when available.</p></div></article>
              <article><span>02</span><div><strong>Identify the ABS request</strong><p>Module, pump, assembly, or let the team help narrow it down.</p></div></article>
              <article><span>03</span><div><strong>Review sourcing options</strong><p>Team 001 reviews fitment information and available used OEM options.</p></div></article>
              <article><span>04</span><div><strong>Quote and fulfillment</strong><p>Pricing, payment and shipping details are handled by your Big Sky sales team.</p></div></article>
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container abs-specialist-grid">
            <div>
              <span className="eyebrow dark">Team 001 Support</span>
              <h2>Prefer to speak with a parts specialist?</h2>
              <p>Call Team 001 directly. Existing customers can use their representative's extension, while new callers can connect through the Team 001 sales line.</p>
              <a className="abs-big-phone" href={telHref(team.tollFree)}>{team.tollFree}</a>
            </div>
            <div className="abs-rep-mini-grid">
              {team.members.slice(0,4).map((member) => (
                <article key={member.extension}>
                  <strong>{member.name}</strong>
                  <span>Ext. {member.extension}</span>
                  <a href={telHref(member.directLocal)}>{member.directLocal}</a>
                </article>
              ))}
              <a className="abs-all-reps" href="/sales/team-001/#representatives">View all Team 001 representatives →</a>
            </div>
          </div>
        </section>

        <section className="abs-final-cta">
          <div className="container centered narrow">
            <span className="eyebrow">Big Sky Salvage • Team 001</span>
            <h2>Ready to find the right ABS component?</h2>
            <p>Send the vehicle information now or call Team 001.</p>
            <div className="cta-row"><a className="btn btn-primary btn-large" href="#quote">Get ABS Quote</a><a className="btn btn-light btn-large" href={telHref(team.tollFree)}>Call {team.tollFree}</a></div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
