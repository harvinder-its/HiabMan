import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Phone } from "@/components/Icons";
import type { Crumb } from "@/lib/schema";
import { site } from "@/lib/site";

export default function PageHero({
  eyebrow,
  title,
  intro,
  image,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image: { src: string; alt: string };
  crumbs: Crumb[];
}) {
  return (
    <section className="page-hero">
      <Image src={image.src} alt={image.alt} fill preload fetchPriority="high" sizes="100vw" className="hero-bg" />
      <div className="hero-overlay" />
      <div className="container page-hero-content">
        <Breadcrumbs crumbs={crumbs} />
        <p className="hero-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-lead">{intro}</p>
        <div className="hero-actions">
          <Link href="#quote" className="btn btn-red btn-lg">
            Get a Free Quote
          </Link>
          <a href={site.phoneHref} className="btn btn-outline btn-lg">
            <Phone size={20} /> {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
