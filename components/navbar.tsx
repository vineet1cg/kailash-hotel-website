"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { restaurant } from "@/data/restaurant";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;

  useEffect(() => {
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    document.body.style.overflow = open ? "hidden" : "";
    for (const element of [main, footer]) {
      if (open) element?.setAttribute("inert", "");
      else element?.removeAttribute("inert");
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpenForPath(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="container site-header__inner">
        <Link className="brand" href="/">
          <span className="brand__mark">
            <Image
              src="/images/kailash-logo-badge.png"
              alt=""
              width={42}
              height={42}
              loading="eager"
            />
          </span>
          <span className="brand__text">
            <span className="brand__name">Kailash Food Corner</span>
            <span className="brand__sub">Sargasan · Gandhinagar</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined}>
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <a className="header-phone tabular" href={`tel:${restaurant.business.orderPhone.e164}`}>
            <Phone aria-hidden="true" size={16} strokeWidth={1.6} />
            <span>{restaurant.business.orderPhone.display}</span>
          </a>
          <Link className="button button--primary header-cta" href="/reserve">
            Reserve a table
          </Link>
        </div>

        <button
          className="mobile-menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
        >
          {open ? (
            <X aria-hidden="true" size={18} strokeWidth={1.6} />
          ) : (
            <Menu aria-hidden="true" size={18} strokeWidth={1.6} />
          )}
        </button>
      </div>

      <div
        className={`mobile-nav-shell ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal={open ? "true" : undefined}
        aria-label="Site navigation"
        aria-hidden={!open}
      >
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {links.map((link, index) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                className="mobile-nav__link"
                href={link.href}
                aria-current={active ? "page" : undefined}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpenForPath(null)}
              >
                <span>{link.label}</span>
                <span className="mobile-nav__index tabular">0{index + 1}</span>
              </Link>
            );
          })}
          <div className="mobile-nav__footer">
            <Link
              className="button button--primary"
              href="/reserve"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpenForPath(null)}
            >
              Reserve a table
            </Link>
            <a
              className="button button--secondary tabular"
              href={`tel:${restaurant.business.orderPhone.e164}`}
              tabIndex={open ? 0 : -1}
            >
              <Phone aria-hidden="true" size={16} strokeWidth={1.6} />
              Call {restaurant.business.orderPhone.display}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
