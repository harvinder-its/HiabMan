"use client";

import Link from "next/link";

/** Goes to the quote form on the current page when there is one, otherwise to /contact. */
export default function QuoteLink({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <Link
      href="/contact#quote"
      className={className}
      onClick={(e) => {
        const form = document.getElementById("quote");
        if (form) {
          e.preventDefault();
          form.scrollIntoView({ behavior: "smooth" });
          history.replaceState(null, "", "#quote");
        }
      }}
    >
      {children}
    </Link>
  );
}
