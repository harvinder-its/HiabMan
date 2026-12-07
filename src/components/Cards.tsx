import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Area } from "@/lib/areas";
import type { Service } from "@/lib/services";

/** Services as hairline rows: scannable, quiet, no card kit. */
export function ServiceCards({ items, suffix }: { items: Service[]; suffix?: string }) {
  return (
    <ul className="svc-list">
      {items.map((s) => (
        <li key={s.slug} className="svc-row">
          <Link href={`/services/${s.slug}`}>
            <span className="svc-thumb">
              <Image src={s.image.src} alt={s.image.alt} fill sizes="88px" />
            </span>
            <span>
              <h3>
                {s.name}
                {suffix ? ` ${suffix}` : ""}
              </h3>
              <p>{s.cardText}</p>
            </span>
            <ChevronRight className="chev" size={22} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function AreaLinks({ items }: { items: Area[] }) {
  return (
    <ul className="area-links">
      {items.map((a) => (
        <li key={a.slug}>
          <Link href={`/areas/${a.slug}`}>HIAB hire {a.name}</Link>
        </li>
      ))}
    </ul>
  );
}
