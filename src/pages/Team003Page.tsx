import React from "react";
import { salesTeams } from "../config/salesTeams.js";

const team = salesTeams.find((item) => item.id === "team-003")!;
const tel = (phone:string) => `tel:+1${phone.replace(/\D/g,"")}`;

export function Team003Page(){
  return <>
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="/" aria-label="Big Sky Salvage home"><span className="brand-mark">BS</span><span className="brand-copy"><strong>BIG SKY SALVAGE</strong><span>USED AUTO PARTS</span></span></a>
        <nav className="desktop-nav" aria-label="Primary"><a href="/">Home</a><a href="/sales/">Sales Teams</a><a href="/contact/">Contact</a></nav>
        <div className="header-actions"><a className="btn btn-primary" href={tel(team.tollFree)}>Call Team 003</a></div>
      </div>
    </header>

    <main>
      <section className="directory-hero">
        <div className="container directory-hero-inner">
          <span className="eyebrow">Big Sky Salvage • Sales Team 003</span>
          <h1>Contact Sales Team 003</h1>
          <p>This page helps existing and returning Big Sky Salvage customers identify and reach Sales Team 003 directly.</p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-large" href={tel(team.tollFree)}>Call {team.tollFree}</a>
            <a className="btn btn-light btn-large" href="/sales/">Find Another Sales Team</a>
          </div>
          <div className="directory-notice"><strong>Team toll-free number</strong><span>Call {team.tollFree} and enter your representative's extension when prompted.</span></div>
        </div>
      </section>

      <section className="section">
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

      <section className="section soft">
        <div className="container narrow centered">
          <span className="eyebrow dark">Need Another Team?</span>
          <h2>Find the Big Sky team you worked with</h2>
          <p>Search by team number, representative name, extension, toll-free number, or direct local number in the Big Sky Sales Team Directory.</p>
          <div className="cta-row"><a className="btn btn-primary btn-large" href="/sales/">Search Sales Teams</a><a className="btn btn-secondary btn-large" href="/">Big Sky Home</a></div>
        </div>
      </section>
    </main>

    <footer className="site-footer"><div className="container"><div className="footer-grid"><div><span className="footer-brand">Big Sky Salvage LLC</span><p>Used auto parts support and nationwide customer service.</p></div><div><strong>Sales Team 003</strong><a href={tel(team.tollFree)}>{team.tollFree}</a></div><div><strong>Customer Support</strong><a href="/sales/">Find Your Sales Team</a><a href="/contact/">Contact</a></div><div><strong>Policies</strong><a href="/warranty-terms-and-conditions/">Warranty & Terms</a><a href="/shipping-policy/">Shipping Policy</a><a href="/privacy-policy/">Privacy Policy</a></div></div><div className="footer-bottom"><span>© Big Sky Salvage LLC</span><span>Sales Team 003 customer contact page</span></div></div></footer>
  </>;
}
