import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = {
  ...pageMeta({
    title: "Privacy Policy | HiabMan",
    description: "How HiabMan collects, uses and protects the personal information you send through hiabman.co.nz.",
    path: "/privacy-policy",
  }),
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="container narrow prose">
        <Breadcrumbs crumbs={[{ name: "Privacy Policy", path: "/privacy-policy" }]} />
        <h1>Privacy Policy</h1>
        <p>
          HiabMan respects your privacy and handles personal information in line with the New Zealand Privacy Act 2020.
        </p>
        <h2>What we collect</h2>
        <p>
          When you request a quote or contact us, we collect the details you give us: your name, phone number, email
          address, job location and job description, plus any photos you send.
        </p>
        <h2>How we use it</h2>
        <p>
          We use your information only to respond to your enquiry, quote and carry out your job, and keep records for
          accounting purposes. We do not sell or share your information with third parties, except where needed to
          deliver the service (for example, our email provider) or where required by law.
        </p>
        <h2>Storage and security</h2>
        <p>
          Quote requests are sent to our business email. We take reasonable steps to keep your information secure and
          only keep it for as long as we need it.
        </p>
        <h2>Access and correction</h2>
        <p>
          You can ask to see or correct the personal information we hold about you by emailing{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
    </section>
  );
}
