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
  const subject = `New quote request from ${name}: ${jobType} in ${location}`;
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), "", email ? `Reply to the customer at ${email}` : `Call the customer on ${phone}`].join("\n");
  // Hostinger's Mail API can't set a Reply-To header, so the email carries one-tap
  // buttons that open a reply addressed straight to the customer.
  const digits = phone.replace(/[^+\d]/g, "");
  const replySubject = encodeURIComponent(`Re: your HIAB quote request (${jobType}, ${location})`);
  const replyBody = encodeURIComponent(`Hi ${name},\n\nThanks for your quote request.\n\n`);
  const btn = (href: string, label: string, bg: string) =>
    `<a href="${href}" style="display:inline-block;background:${bg};color:#ffffff;text-decoration:none;font-weight:600;padding:12px 20px;border-radius:8px;margin:0 8px 8px 0;font-family:Arial,sans-serif">${label}</a>`;
  const actions = [
    email ? btn(`mailto:${escapeHtml(email)}?subject=${replySubject}&body=${replyBody}`, `Reply to ${escapeHtml(name)}`, "#d90f0f") : "",
    btn(`tel:${escapeHtml(digits)}`, `Call ${escapeHtml(phone)}`, "#1c232b"),
    btn(`sms:${escapeHtml(digits)}`, "Text customer", "#56616b"),
  ].join("");
  const html = `<div style="font-family:Arial,sans-serif;color:#1c232b;max-width:560px">
<h2 style="margin:0 0 6px">New quote request</h2>
<p style="margin:0 0 18px;color:#56616b">From the hiabman.co.nz website</p>
<div style="margin:0 0 18px">${actions}</div>
${email ? "" : '<p style="color:#56616b;margin:0 0 14px">No email given, so call or text the customer.</p>'}
<table cellpadding="8" style="border-collapse:collapse;width:100%">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="border-bottom:1px solid #dde1e5;color:#56616b;white-space:nowrap;vertical-align:top">${k}</td><td style="border-bottom:1px solid #dde1e5">${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("")}</table>
<p style="color:#56616b;font-size:13px;margin-top:18px">Use the buttons above to answer the customer. The normal Reply button replies to info@hiabman.co.nz.</p>
</div>`;

  const env = process.env;
  const to = env.QUOTE_TO_EMAIL || "info@hiabman.co.nz";
  const cc = env.QUOTE_CC_EMAIL ? [env.QUOTE_CC_EMAIL] : undefined;

  // 1) Hostinger Mail API (token scoped to the info@ mailbox, no mailbox password needed)
  if (env.HOSTINGER_MAIL_TOKEN && env.HOSTINGER_MAILBOX_ID) {
    try {
      const res = await fetch(
        `https://api.mail.hostinger.com/api/v1/mailboxes/${encodeURIComponent(env.HOSTINGER_MAILBOX_ID)}/send`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${env.HOSTINGER_MAIL_TOKEN}`, "Content-Type": "application/json" },
          body: JSON.stringify({ to: [to], ...(cc && { cc }), displayName: `${name} via HiabMan Website`.slice(0, 120), subject, text, html }),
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
      ...(cc && { cc }),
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
