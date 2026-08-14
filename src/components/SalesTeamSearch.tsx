import React from "react";
import { salesTeams } from "../config/salesTeams.js";

function telHref(value: string) {
  return `tel:${value.replace(/[^+\d]/g, "")}`;
}

export function SalesTeamSearch() {
  return (
    <section className="section team-search-section" id="find-sales-team">
      <div className="container">
        <div className="team-search-heading">
          <span className="eyebrow dark">Customer Service Directory</span>
          <h2>Find your Big Sky sales team or representative</h2>
          <p>
            Search by team number, representative name, extension, toll-free number, or direct local number.
            Existing customers can use this directory to reconnect with the team that handled their request or order.
          </p>
        </div>

        <div className="team-search-box">
          <label htmlFor="sales-team-search">Search sales teams and representatives</label>
          <div className="team-search-input-wrap">
            <input
              id="sales-team-search"
              type="search"
              placeholder="Example: Team 001, Tony Bernard, 101, 407-610-5881"
              autoComplete="off"
              data-team-search-input
            />
            <button className="btn btn-secondary" type="button" data-team-search-clear>Clear</button>
          </div>
          <p className="team-search-help">Team toll-free numbers can be used with the listed extension. Direct local numbers ring the representative directly.</p>
        </div>

        <div className="team-directory" data-team-directory>
          {salesTeams.map((team) => (
            <article
              className="team-directory-card"
              key={team.id}
              data-team-card
              data-team-index={`${team.id} ${team.label} ${team.tollFree}`.toLowerCase()}
            >
              <div className="team-directory-header">
                <div>
                  <span className="team-code">{team.label}</span>
                  <h3>{team.label}</h3>
                </div>
                <div className="team-main-number">
                  <span>Team Toll-Free</span>
                  <a href={telHref(team.tollFree)}>{team.tollFree}</a>
                </div>
              </div>

              <div className="team-member-table" role="table" aria-label={`${team.label} representatives`}>
                <div className="team-member-row team-member-head" role="row">
                  <span role="columnheader">Representative</span>
                  <span role="columnheader">Toll-Free + Ext.</span>
                  <span role="columnheader">Direct Local</span>
                </div>
                {team.members.map((member) => {
                  const searchIndex = `${team.id} ${team.label} ${team.tollFree} ${member.name} ${member.extension} ${member.directLocal}`.toLowerCase();
                  return (
                    <div className="team-member-row" role="row" key={`${team.id}-${member.extension}`} data-team-member data-search-index={searchIndex}>
                      <strong role="cell">{member.name}</strong>
                      <span role="cell"><a href={telHref(team.tollFree)}>{team.tollFree}</a> <b>Ext. {member.extension}</b></span>
                      <span role="cell"><a href={telHref(member.directLocal)}>{member.directLocal}</a></span>
                    </div>
                  );
                })}
              </div>
              <a className="team-page-link" href={`/sales/${team.id}/`}>Open {team.label} page →</a>
            </article>
          ))}
        </div>

        <div className="team-search-empty" data-team-search-empty hidden>
          No matching sales team or representative was found. Check the spelling or search using a phone number or extension.
        </div>
      </div>
    </section>
  );
}
