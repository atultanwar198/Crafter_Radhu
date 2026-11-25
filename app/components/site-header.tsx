"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Info, Palette, Mail } from "lucide-react";

import "./site-header.css";

const links = [
  { href: "/", label: "Home", icon: House },
  { href: "/about", label: "About", icon: Info },
  { href: "/crafts", label: "Crafts", icon: Palette },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function SiteHeader() {
  const pathname = usePathname();
  const activeIndex = links.findIndex((link) =>
    pathname === link.href ||
    (link.href !== "/" && pathname.startsWith(`${link.href}/`))
  );
  const selectedIndex = activeIndex < 0 ? 0 : activeIndex;

  return (
    <header className="site-header" id="top">
      <Link href="/" className="brand">
        <span className="brand-mark"><Palette size={22} /></span>
        <span className="brand-name">crafter<br /><strong>radhu</strong></span>
      </Link>

      <nav className="main-nav" aria-label="Main navigation">
        <span
          className="nav-indicator"
          aria-hidden="true"
          style={{ left: `${((selectedIndex + 0.5) / links.length) * 100}%` }}
        />
        {links.map((link, index) => {
          const Icon = link.icon;
          const active = index === selectedIndex;

          return (
            <Link
              href={link.href}
              key={link.href}
              className={`nav-link${active ? " active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <span className="nav-icon"><Icon size={20} strokeWidth={1.8} /></span>
              <span className="nav-label">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mobile-nav" role="navigation" aria-label="Mobile navigation">
        {links.map((link, index) => {
          const Icon = link.icon;
          const active = index === selectedIndex;

          return (
            <Link
              href={link.href}
              key={link.href}
              className={`nav-link${active ? " active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <span className="nav-icon"><Icon size={20} strokeWidth={1.8} /></span>
              <span className="nav-label">{link.label}</span>
            </Link>
          );
        })}
        <span
          className="nav-indicator"
          aria-hidden="true"
          style={{ left: `${((selectedIndex + 0.5) / links.length) * 100}%` }}
        />
      </div>
    </header>
  );
}
