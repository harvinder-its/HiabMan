"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { jobTypes, site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

export default function QuoteForm({ defaultLocation }: { defaultLocation?: string }) {
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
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
    } catch {
      setStatus("error");
      setMessage(`Sorry, we couldn't send your request. Please call or text us on ${site.phoneDisplay}.`);
    }
  }

  return (
    <form className="quote-form" onSubmit={onSubmit} noValidate={false}>
      <p className="form-title">Quick Quote Request</p>
      <div className="form-row">
        <label>
          <span>
            Your Name <em>*</em>
          </span>
          <input name="name" type="text" placeholder="Your Name" required autoComplete="name" />
        </label>
        <label>
          <span>
            Phone Number <em>*</em>
          </span>
          <input name="phone" type="tel" placeholder="Phone Number" required autoComplete="tel" />
        </label>
      </div>
      <label>
        <span>Email Address</span>
        <input name="email" type="email" placeholder="Email Address" autoComplete="email" />
      </label>
      <label>
        <span>
          Job Type <em>*</em>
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
          Location / Suburb <em>*</em>
        </span>
        <input name="location" type="text" placeholder="Location / Suburb" required defaultValue={defaultLocation} />
      </label>
      <label>
        <span>
          Tell Us About Your Job <em>*</em>
        </span>
        <textarea
          name="details"
          rows={4}
          required
          placeholder="Describe what needs lifting, approximate weight, access situation, preferred date…"
        />
      </label>
      <input type="hidden" name="page" value={pathname} />
      {/* Honeypot field for bots */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <button type="submit" className="btn btn-red btn-block" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send Quote Request"}
      </button>
      {message && (
        <p className={`form-msg ${status === "sent" ? "ok" : "err"}`} role="status">
          {message}
        </p>
      )}
    </form>
  );
}
