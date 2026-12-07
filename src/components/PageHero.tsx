import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Phone } from "@/components/Icons";
import type { Crumb } from "@/lib/schema";
import { site } from "@/lib/site";

export default function PageHero({
  title,
  intro,
  image,
  crumbs,
}: {
  /** Kept for call-site compatibility; not rendered. */
  eyebrow?: string;
  title: string;
  intro: string;
  image: { src: string; alt: string };
  crumbs: Crumb[];
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
        <div className="page-hero-grid">
          <div>
            <h1>{title}</h1>
            <p className="hero-lead">{intro}</p>
            <div className="hero-actions">
              <Link href="#quote" className="btn btn-red btn-lg">
                Get a free quote
              </Link>
              <a href={site.phoneHref} className="btn btn-outline btn-lg">
                <Phone size={20} /> {site.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="page-hero-media">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 640px) 1px, (max-width: 1024px) 100vw, 560px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
