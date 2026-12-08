export const runtime = "nodejs";

/**
 * Lead tracker. The site fires a silent POST here on real lead actions
 * (call click, text click, quote form submit / fallback). We forward the
 * row to the shared "HiabMan Leads" Google Sheet via a Google Apps Script
 * Web App (LEADS_WEBHOOK_URL).
 *
 * This is fire-and-forget telemetry: it must never slow down or break the
 * visitor's experience, so every failure path resolves quietly.
 */

const LEAD_EVENTS = new Set(["call_click", "text_click", "form_submit", "form_fallback"]);

const clean = (v: unknown, max: number) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const event = clean(body.event, 40);
  if (!LEAD_EVENTS.has(event)) {
    return Response.json({ ok: false, error: "Unknown event" }, { status: 400 });
  }

  const webhook = process.env.LEADS_WEBHOOK_URL;
  if (!webhook) {
    // Tracker not wired up yet. Swallow quietly; the page still works.
    return Response.json({ ok: false, reason: "not configured" });
  }

  const row = {
    event,
    page: clean(body.page, 200),
    source: clean(body.source, 80),
    label: clean(body.label, 120),
    name: clean(body.name, 120),
    phone: clean(body.phone, 40),
    email: clean(body.email, 160),
    jobType: clean(body.jobType, 80),
    location: clean(body.location, 120),
    details: clean(body.details, 500),
  };

  try {
    // Apps Script responds through a redirect to script.google.com; follow it.
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(row),
      redirect: "follow",
    });
    if (!res.ok) {
      console.error("Lead tracking: webhook responded", res.status);
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Lead tracking: webhook failed", err);
    return Response.json({ ok: false, error: "Webhook failed" }, { status: 502 });
  }
}
