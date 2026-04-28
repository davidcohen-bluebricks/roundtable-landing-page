import type { RsvpInput } from "./schema";

const HUBSPOT_API = "https://api.hubapi.com";
const EVENT_LABEL = "Roundtable — May 22, 2026 (AI in Cloud Infrastructure)";

type HubSpotProperties = {
  firstname: string;
  lastname: string;
  email: string;
  company: string;
  jobtitle: string;
  hs_lead_status: string;
  lifecyclestage: string;
  hs_analytics_source: string;
  hs_analytics_source_data_1: string;
};

function buildProperties(input: RsvpInput): HubSpotProperties {
  return {
    firstname: input.firstName,
    lastname: input.lastName,
    email: input.email.toLowerCase(),
    company: input.company,
    jobtitle: input.jobTitle,
    hs_lead_status: "NEW",
    lifecyclestage: "lead",
    hs_analytics_source: "OFFLINE",
    hs_analytics_source_data_1: EVENT_LABEL,
  };
}

async function request(path: string, init: RequestInit) {
  const token = process.env.HUBSPOT_PRIVATE_APP_TOKEN;
  if (!token) {
    throw new Error("HUBSPOT_PRIVATE_APP_TOKEN is not set");
  }
  return fetch(`${HUBSPOT_API}${path}`, {
    ...init,
    headers: {
      ...init.headers,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
}

export async function createOrUpdateContact(input: RsvpInput) {
  const properties = buildProperties(input);

  const createRes = await request("/crm/v3/objects/contacts", {
    method: "POST",
    body: JSON.stringify({ properties }),
  });

  if (createRes.ok) {
    return { status: "created" as const };
  }

  // HubSpot returns 409 with category CONFLICT when a contact with that email already exists.
  if (createRes.status === 409) {
    const email = encodeURIComponent(properties.email);
    const updateRes = await request(
      `/crm/v3/objects/contacts/${email}?idProperty=email`,
      {
        method: "PATCH",
        body: JSON.stringify({ properties }),
      },
    );
    if (updateRes.ok) {
      return { status: "updated" as const };
    }
    const body = await updateRes.text();
    throw new Error(`HubSpot update failed (${updateRes.status}): ${body}`);
  }

  const body = await createRes.text();
  throw new Error(`HubSpot create failed (${createRes.status}): ${body}`);
}
