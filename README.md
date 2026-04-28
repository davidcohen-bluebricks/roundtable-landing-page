# Bluebricks Roundtable Landing Page

Landing page for the May 22, 2026 invite-only virtual roundtable: **Where AI Actually Works in Cloud Infrastructure**. Visitors RSVP and submissions are pushed to HubSpot as contacts.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- react-hook-form + zod for the RSVP form
- HubSpot Contacts API (private app token) for lead capture

## Getting started

```bash
# 1. Install deps (already done if you scaffolded just now)
npm install

# 2. Configure HubSpot
cp .env.local.example .env.local
# Then open .env.local and paste your HubSpot private app token.

# 3. Run dev server
npm run dev
```

Open <http://localhost:3000> in your browser.

## HubSpot setup (one-time)

1. In HubSpot, go to **Settings → Integrations → Private Apps → Create a private app**.
2. Name it something like "Roundtable Landing Page".
3. Under **Scopes → CRM**, enable `crm.objects.contacts.write` (and `crm.objects.contacts.read` if you want).
4. Copy the access token into `.env.local` as `HUBSPOT_PRIVATE_APP_TOKEN`.

Submissions create a HubSpot contact with:

- `firstname`, `lastname`, `email`, `company`, `jobtitle`
- `lifecyclestage = lead`
- `hs_lead_status = NEW`
- `hs_analytics_source = OFFLINE`
- `hs_analytics_source_data_1 = "Roundtable — May 22, 2026 (AI in Cloud Infrastructure)"` — use this to filter the guest list in HubSpot.

If a contact with the same email already exists, the route updates them instead of failing.

The optional "what AI-in-infra problem are you tackling?" answer is logged server-side; attaching it as a HubSpot timeline note is left as a TODO in `app/api/rsvp/route.ts`.

## Deploy

The fastest path is Vercel:

1. Push this directory to a GitHub repo.
2. Import into Vercel.
3. Set `HUBSPOT_PRIVATE_APP_TOKEN` in the Vercel project settings.
4. Ship.

## Project layout

```
app/
  layout.tsx              # Geist font, OG metadata
  page.tsx                # Composes the page sections
  globals.css             # Tailwind + theme tokens
  components/
    Header.tsx
    Hero.tsx
    Agenda.tsx            # The three discussion questions
    Details.tsx
    RsvpForm.tsx          # Client component, react-hook-form + zod
    Footer.tsx
  api/rsvp/route.ts       # POST handler → HubSpot
lib/
  schema.ts               # Shared zod schema for the RSVP payload
  hubspot.ts              # createOrUpdateContact() wrapper
```
