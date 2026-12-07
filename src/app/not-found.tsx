import Link from "next/link";
import { AreaLinks } from "@/components/Cards";
import { areas } from "@/lib/areas";
import { services } from "@/lib/services";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container narrow prose center-text">
        <h1>Page not found</h1>
        <p>Sorry, that page doesn&rsquo;t exist. Try one of these instead:</p>
        <p>
          <Link href="/" className="btn btn-red">
            Back to home
          </Link>
        </p>
        <h2>Services</h2>
        <ul className="area-links">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`}>{s.name}</Link>
            </li>
          ))}
        </ul>
        <h2>Service areas</h2>
        <AreaLinks items={areas} />
      </div>
    </section>
  );
}
