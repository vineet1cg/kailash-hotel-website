import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { publicEmail, restaurant } from "@/data/restaurant";

const footerLinks = [
  ["Home", "/"],
  ["Menu", "/menu"],
  ["About", "/about"],
  ["Gallery & reels", "/gallery"],
  ["Contact", "/contact"],
  ["Reserve a table", "/reserve"],
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "12px" }}>
            <Image
              src="/images/kailash-logo-badge.png"
              alt="Kailash Food Corner logo"
              width={56}
              height={56}
              style={{ objectFit: "contain", flexShrink: 0 }}
            />
            <div>
              <p className="eyebrow" style={{ margin: "0 0 4px" }}>Sargasan · Gandhinagar</p>
              <h2>Kailash Food Corner</h2>
            </div>
          </div>
          <p>{restaurant.business.description}</p>
          <p>{restaurant.business.deliveryNote}</p>
        </div>

        <div>
          <h3>Visit & call</h3>
          <a className="footer__contact" href={restaurant.business.mapsUrl} target="_blank" rel="noreferrer">
            <MapPin aria-hidden="true" size={16} strokeWidth={1.6} />
            <span>{restaurant.business.address}</span>
          </a>
          <a className="footer__contact tabular" href={`tel:${restaurant.business.orderPhone.e164}`}>
            <Phone aria-hidden="true" size={16} strokeWidth={1.6} />
            <span>{restaurant.business.orderPhone.display} (Orders & delivery)</span>
          </a>
          <a className="footer__contact tabular" href={`tel:${restaurant.business.phone.e164}`}>
            <Phone aria-hidden="true" size={16} strokeWidth={1.6} />
            <span>{restaurant.business.phone.display} (Table enquiries)</span>
          </a>
          {publicEmail ? (
            <a className="footer__contact" href={`mailto:${publicEmail}`}>
              {publicEmail}
            </a>
          ) : null}
        </div>

        <div>
          <h3>Pages</h3>
          <nav className="footer__links" aria-label="Footer navigation">
            {footerLinks.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
            <a href={restaurant.business.swiggyUrl} target="_blank" rel="noopener noreferrer">
              Order on Swiggy
            </a>
            <a href={restaurant.business.zomatoUrl} target="_blank" rel="noopener noreferrer">
              Order on Zomato
            </a>
          </nav>
        </div>

        <div className="footer__hours">
          <h3>Opening hours</h3>
          <p>Open daily</p>
          <p className="tabular">11:30 AM – 4:00 PM</p>
          <p className="tabular">6:30 PM – 11:30 PM</p>
          <p style={{ marginTop: "14px" }}>
            Accepted: {restaurant.business.payments.join(", ")}
          </p>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} {restaurant.business.name}</p>
        <p>Pure vegetarian diner · TP 9 (Town Planning Scheme 9), Sargasan</p>
      </div>
    </footer>
  );
}
