"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { recordLead, track } from "@/lib/analytics";
import { jobTypes, site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

export default function QuoteForm({ defaultLocation }: { defaultLocation?: string }) {
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [fallback, setFallback] = useState<{ sms: string; mail: string } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus("sending");
    setFallback(null);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong");
      setStatus("sent");
      setMessage("Thanks! Your quote request has been sent. We'll be in touch shortly.");
      form.reset();
      track("form_submit", { method: "online", page: pathname });
      recordLead({
        event: "form_submit",
        page: pathname,
        name: data.name,
        phone: data.phone,
        email: data.email,
        jobType: data.jobType,
        location: data.location,
        details: data.details,
      });
    } catch {
      // Never lose the lead: hand the visitor a pre-filled text or email with their details.
      const summary = [
        `Quote request from ${data.name || "website"}`,
        data.phone && `Phone: ${data.phone}`,
        data.jobType && `Job: ${data.jobType}`,
        data.location && `Suburb: ${data.location}`,
        data.details && `Details: ${data.details}`,
      ]
        .filter(Boolean)
        .join("\n");
      const body = encodeURIComponent(summary);
      setFallback({
        sms: `${site.smsHref}?&body=${body}`,
        mail: `mailto:${site.email}?subject=${encodeURIComponent("HIAB quote request")}&body=${body}`,
      });
      setStatus("error");
      setMessage("Your request didn't go through online. Send the same details by text or email instead, it only takes a tap.");
      recordLead({
        event: "form_fallback",
        page: pathname,
        name: data.name,
        phone: data.phone,
        email: data.email,
        jobType: data.jobType,
        location: data.location,
        details: data.details,
      });
    }
  }

  return (
    <form className="quote-form" onSubmit={onSubmit} noValidate={false}>
      <p className="form-title">Request a quote</p>
      <div className="form-row">
        <label>
          <span>
            Your name <em>*</em>
          </span>
          <input name="name" type="text" placeholder="Your name" required autoComplete="name" />
        </label>
        <label>
          <span>
            Phone number <em>*</em>
          </span>
          <input name="phone" type="tel" placeholder="Phone number" required autoComplete="tel" />
        </label>
      </div>
      <label>
        <span>Email address</span>
        <input name="email" type="email" placeholder="you@example.com" autoComplete="email" />
      </label>
      <label>
        <span>
          Job type <em>*</em>
        </span>
        <select name="jobType" required defaultValue="">
          <option value="" disabled>
            Select a service…
          </option>
          {jobTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        <span>
          Suburb <em>*</em>
        </span>
        <input name="location" type="text" placeholder="e.g. Takapuna" required defaultValue={defaultLocation} />
      </label>
      <label>
        <span>
          About the job
        </span>
        <textarea
          name="details"
          rows={4}
          placeholder="What needs lifting, rough weight, access, preferred date. A rough idea is fine."
        />
      </label>
      <input type="hidden" name="page" value={pathname} />
      {/* Honeypot field for bots */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <button type="submit" className="btn btn-red btn-block" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send quote request"}
      </button>
      {message && (
        <div className={`form-msg ${status === "sent" ? "ok" : "err"}`} role="status">
          <p>{message}</p>
          {fallback && (
            <div className="form-fallback">
              <a href={fallback.sms} className="btn btn-red">
                Text these details
              </a>
              <a href={fallback.mail} className="btn btn-outline">
                Email instead
              </a>
              <a href={site.phoneHref} className="btn btn-outline">
                Call {site.phoneDisplay}
              </a>
            </div>
          )}
        </div>
      )}
    </form>
  );
}
