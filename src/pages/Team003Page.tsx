import React from "react";
import { LeadForm } from "../components/LeadForm.js";
import { salesTeams } from "../config/salesTeams.js";
import { SiteHeader } from "../ui/SiteHeader.js";
import { SiteFooter } from "../ui/SiteFooter.js";
import { PageHero } from "../ui/PageHero.js";

const team = salesTeams.find((item) => item.id === "team-003")!;
const tel = (phone:string) => `tel:+1${phone.replace(/\D/g,"")}`;

export function Team003Page(){
  return <>
    <SiteHeader
      nav={[
        {label:"Home",href:"/"},
        {label:"Sales Teams",href:"/sales/"},
        {label:"Get a Quote",href:"#quote"},
        {label:"Contact",href:"/contact/"}
      ]}
      secondaryCta={{label:"Call Team 003",href:tel(team.tollFree)}}
      primaryCta={{label:"Get a Quote",href:"#quote"}}
    />

    <main>
      <PageHero
        eyebrow="Big Sky Salvage • Sales Team 003"
        title="Contact Sales Team 003"
        description="Existing and returning Big Sky Salvage customers can reach Sales Team 003 directly, and new requests submitted here remain attributed to Team 003."
        primaryCta={{label:"Get a Quote",href:"#quote"}}
        secondaryCta={{label:`Call ${team.tollFree}`,href:tel(team.tollFree)}}
      >
        <div className="directory-notice"><strong>Team toll-free number</strong><span>Call {team.tollFree} and enter your representative's extension when prompted.</span></div>
      </PageHero>

      <section className="section" id="quote">
        <div className="container narrow">
          <LeadForm
            salesTeamId="team-003"
            source="sales_team_page"
            formName="team_003_quote"
            formType="quote_request"
            heading="Request a part through Team 003"
            subheading="Choose your vehicle and part to see market guidance, estimated availability, and part locations before submitting."
          />
        </div>
      </section>

      <section className="section soft">
        <div className="container narrow">
          <div className="centered">
            <span className="eyebrow dark">Your Team Contact</span>
            <h2>Sales Team 003 Representative</h2>
            <p>Use either the team toll-free number with the extension or the direct local number below.</p>
          </div>
          <div className="team-contact-grid">
            {team.members.map((member)=><article className="team-member-card" key={member.extension}>
              <div><span className="member-extension">Ext. {member.extension}</span><h3>{member.name}</h3></div>
              <div className="member-phone-group">
                <span>Team toll-free</span><a href={tel(team.tollFree)}>{team.tollFree} ext. {member.extension}</a>
                <span>Direct local</span><a href={tel(member.directLocal)}>{member.directLocal}</a>
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow centered">
          <span className="eyebrow dark">Need Another Team?</span>
          <h2>Find the Big Sky team you worked with</h2>
          <p>Search by team number, representative name, extension, toll-free number, or direct local number in the Big Sky Sales Team Directory.</p>
          <div className="cta-row"><a className="btn btn-primary btn-large" href="/sales/">Search Sales Teams</a><a className="btn btn-secondary btn-large" href="/">Big Sky Home</a></div>
        </div>
      </section>
    </main>

    <SiteFooter />
  </>;
}
