const salvagePilotApiBaseUrl = (process.env.SALVAGEPILOT_API_BASE_URL || "").replace(/\/$/, "");

const endpoint = (path: string) => `${salvagePilotApiBaseUrl}${path}`;

const sharedLeadEndpoints = {
  submit: endpoint("/api/leads"),
  bootstrap: endpoint("/api/public/lead-form/bootstrap"),
  availability: endpoint("/api/public/lead-form/availability"),
  checkout: endpoint("/api/public/lead-form/checkout")
} as const;

export const siteConfig = {
  brand: "Big Sky Salvage LLC",
  domain: "https://www.bigskysalvage.com",
  registeredAddress: {
    street: "1451 Terry Lane",
    city: "Kissimmee",
    state: "FL",
    postalCode: "34744",
    country: "US"
  },
  corporateEmail: "",
  salvagePilotApiBaseUrl,
  leadSource: "corporate_web",
  formName: "corporate_home_quote",
  formType: "quote_request",
  checkoutBaseUrl: "/shop/",
  leadEndpoints: {
    corporate: sharedLeadEndpoints,
    "team-001": sharedLeadEndpoints,
    "team-002": sharedLeadEndpoints,
    "team-003": sharedLeadEndpoints
  }
} as const;

export function getLeadEndpoints(salesTeamId = "") {
  if (salesTeamId && salesTeamId in siteConfig.leadEndpoints) {
    return siteConfig.leadEndpoints[salesTeamId as keyof typeof siteConfig.leadEndpoints];
  }
  return siteConfig.leadEndpoints.corporate;
}
