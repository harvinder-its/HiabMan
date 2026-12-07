"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import QuoteLink from "@/components/QuoteLink";
import { navLinks, site } from "@/lib/site";

type MenuItem = { href: string; label: string };

export default function Header({ services, areas }: { services: MenuItem[]; areas: MenuItem[] }) {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const pathname = usePathname();

  const menus: Record<string, { all: MenuItem; items: MenuItem[] }> = {
    services: { all: { href: "/services", label: "All services" }, items: services },
    areas: { all: { href: "/areas", label: "All service areas" }, items: areas },
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="site-header">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div className="container header-inner">
        <Link href="/" className="header-logo" aria-label="HiabMan home">
          <Image src="/images/hiabman-logo-dark.webp" alt="HiabMan HIAB truck hire logo" width={92} height={107} loading="eager" />
        </Link>
        <nav
          className={`main-nav${open ? " is-open" : ""}`}
          aria-label="Main"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) {
              setOpen(false);
              setSub(null);
            }
          }}
        >
          {navLinks.map((l) => {
            const menuKey = "menu" in l ? l.menu : undefined;
            if (!menuKey) {
              return (
                <Link key={l.href} href={l.href} className={isActive(l.href) ? "active" : undefined}>
                  {l.label}
                </Link>
              );
            }
            const m = menus[menuKey];
            const expanded = sub === menuKey;
            return (
              <div key={l.href} className={`has-sub${expanded ? " sub-open" : ""}`}>
                <div className="sub-trigger">
                  <Link href={l.href} className={isActive(l.href) ? "active" : undefined}>
                    {l.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={`Show ${l.label} menu`}
                    aria-expanded={expanded}
                    onClick={() => setSub(expanded ? null : menuKey)}
                  >
                    <ChevronDown size={16} />
                  </button>
                </div>
                <div className={`sub-menu${menuKey === "areas" ? " sub-menu-wide" : ""}`}>
                  {m.items.map((i) => (
                    <Link key={i.href} href={i.href}>
                      {i.label}
                    </Link>
                  ))}
                  <Link href={m.all.href} className="sub-all">
                    {m.all.label}
                  </Link>
                </div>
              </div>
            );
          })}
          <a href={site.phoneHref} className="header-phone">
            {site.phoneDisplay}
          </a>
          <QuoteLink className="btn btn-red nav-cta">Get a quote</QuoteLink>
        </nav>
        <button
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </header>
  );
}
