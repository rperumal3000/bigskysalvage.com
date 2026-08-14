import React from "react";
import { SalesTeamSearch } from "../components/SalesTeamSearch.js";
import { SiteHeader } from "../ui/SiteHeader.js";
import { SiteFooter } from "../ui/SiteFooter.js";
import { PageHero } from "../ui/PageHero.js";

export function SalesDirectoryPage() {
  return (
    <>
      <SiteHeader
        primaryCta={{ label: "Request a Quote", href: "/#quote" }}
      />

      <main>
        <PageHero
          eyebrow="Big Sky Salvage Customer Service"
          title="Find Your Sales Team"
          description="Big Sky Salvage has multiple separately accountable sales teams. Use the directory below to reconnect with the team or representative who handled your quote or order."
        >
          <div className="directory-notice">
            <strong>No corporate sales phone number is used.</strong>
            <span>Call your team's toll-free number and extension, or call the representative's direct local number.</span>
          </div>
        </PageHero>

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

      <SiteFooter />
    </>
  );
}
