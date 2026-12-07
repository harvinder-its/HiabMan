import Image from "next/image";
import Link from "next/link";
import type { Area } from "@/lib/areas";
import type { Service } from "@/lib/services";

export function ServiceCards({ items, suffix }: { items: Service[]; suffix?: string }) {
  return (
    <div className="svc-grid">
      {items.map((s) => (
        <Link key={s.slug} href={`/services/${s.slug}`} className="svc-card">
          <div className="svc-img">
            <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 25vw" />
          </div>
          <div className="svc-body">
            <h3>
              {s.name}
              {suffix ? ` ${suffix}` : ""}
            </h3>
            <p>{s.cardText}</p>
            <span className="svc-more" aria-hidden="true">
              Learn more →
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function AreaLinks({ items }: { items: Area[] }) {
  return (
    <ul className="area-links">
      {items.map((a) => (
        <li key={a.slug}>
          <Link href={`/areas/${a.slug}`}>HIAB Hire {a.name}</Link>
        </li>
      ))}
    </ul>
  );
}
