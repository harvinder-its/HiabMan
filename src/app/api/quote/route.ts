import nodemailer from "nodemailer";

export const runtime = "nodejs";

type Body = Record<string, unknown>;

const clean = (v: unknown, max = 2000) =>
  String(v ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, max);

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (clean(body.company)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 160);
  const jobType = clean(body.jobType, 80);
  const location = clean(body.location, 120);
  const page = clean(body.page, 200);
  const details = String(body.details ?? "").trim().slice(0, 3000);

  if (!name || !phone || !jobType || !location) {
    return Response.json({ error: "Please fill in all required fields." }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Phone", phone],
    ["Email", email || "Not given"],
    ["Job type", jobType],
    ["Location / suburb", location],
    ["Job details", details || "Not given"],
    ["Sent from page", page || "/"],
  ];
  const subject = `New quote request: ${jobType} in ${location}`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const replyHint = email
    ? `<p>Reply to the customer at <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a> or call <a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a>.</p>`
    : `<p>Call the customer on <a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a>.</p>`;
  const html = `<h2>New quote request from hiabman.co.nz</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>${replyHint}`;

  const env = process.env;
  const to = env.QUOTE_TO_EMAIL || "info@hiabman.co.nz";

  // 1) Hostinger Mail API (token scoped to the info@ mailbox, no mailbox password needed)
  if (env.HOSTINGER_MAIL_TOKEN && env.HOSTINGER_MAILBOX_ID) {
    try {
      const res = await fetch(
        `https://api.mail.hostinger.com/api/v1/mailboxes/${encodeURIComponent(env.HOSTINGER_MAILBOX_ID)}/send`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${env.HOSTINGER_MAIL_TOKEN}`, "Content-Type": "application/json" },
          body: JSON.stringify({ to: [to], displayName: "HiabMan Website", subject, text, html }),
        },
      );
      if (res.ok) return Response.json({ ok: true });
      console.error("Quote form: Mail API send failed", res.status, await res.text().catch(() => ""));
      if (!env.SMTP_HOST) return Response.json({ error: "Could not send", reason: `api ${res.status}` }, { status: 500 });
    } catch (err) {
      console.error("Quote form: Mail API error", err);
      if (!env.SMTP_HOST) return Response.json({ error: "Could not send", reason: "api network" }, { status: 500 });
    }
  }

  // 2) SMTP fallback
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, QUOTE_FROM_EMAIL } = env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Quote form: no email transport configured");
    return Response.json({ error: "Email is not configured" }, { status: 500 });
  }
  const port = Number(SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: `"HiabMan Website" <${QUOTE_FROM_EMAIL || SMTP_USER}>`,
      to,
      replyTo: email || undefined,
      subject,
      text,
      html,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Quote form: send failed", err);
    const e = err as { code?: string; responseCode?: number };
    return Response.json(
      { error: "Could not send", reason: [e.code, e.responseCode].filter(Boolean).join(" ") || "unknown" },
      { status: 500 },
    );
  }
}
