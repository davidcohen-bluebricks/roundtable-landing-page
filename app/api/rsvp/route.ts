import { NextResponse } from "next/server";
import { rsvpSchema } from "@/lib/schema";
import { createOrUpdateContact } from "@/lib/hubspot";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON" },
      { status: 400 },
    );
  }

  const parsed = rsvpSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid input", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  // Honeypot tripped — pretend success, drop silently.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  try {
    await createOrUpdateContact(parsed.data);
    if (parsed.data.problem) {
      // TODO: attach as a HubSpot note via the engagements API. Logged for now.
      console.log("[rsvp] problem note", {
        email: parsed.data.email,
        problem: parsed.data.problem,
      });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[rsvp] hubspot error", err);
    return NextResponse.json(
      { ok: false, error: "Could not record your RSVP. Please try again." },
      { status: 502 },
    );
  }
}
