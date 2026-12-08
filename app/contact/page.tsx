import type { Metadata } from "next";
import { MapPin, Phone, Truck } from "lucide-react";
import { HoursList } from "@/components/hours-list";
import { InquiryForm } from "@/components/inquiry-form";
import { OrderPlatformLinks } from "@/components/order-platform-links";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { restaurant } from "@/data/restaurant";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Contact & Location",
  "Address, landmark, opening hours, and phone numbers for Kailash Food Corner in Avani Prasth, TP 9, Sargasan, Gandhinagar.",
  "/contact",
);

export default function ContactPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Contact & location"
        title="Visit us in Sargasan, Gandhinagar"
        description="Shop 8, Avani Prasth, beside HDFC Bank and near Maruti Amrakunj 3, TP 9 (Town Planning Scheme 9), Sargasan, Gandhinagar."
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-card">
            <p className="eyebrow">Address & phone</p>
            <h2 className="contact-address">{restaurant.business.address}</h2>
            <div className="contact-links">
              <a
                className="contact-link-row"
                href={restaurant.business.mapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin aria-hidden="true" size={18} strokeWidth={1.6} />
                <span>Open in Google Maps ({restaurant.business.plusCode})</span>
              </a>
              <a
                className="contact-link-row tabular"
                href={`tel:${restaurant.business.orderPhone.e164}`}
              >
                <Phone aria-hidden="true" size={18} strokeWidth={1.6} />
                <span>{restaurant.business.orderPhone.display} · Direct orders & TP 9 (Sargasan) delivery</span>
              </a>
              <a className="contact-link-row tabular" href={`tel:${restaurant.business.phone.e164}`}>
                <Phone aria-hidden="true" size={18} strokeWidth={1.6} />
                <span>{restaurant.business.phone.display} · Table & group enquiries</span>
              </a>
              <p className="contact-link-row--static">
                <Truck aria-hidden="true" size={18} strokeWidth={1.6} />
                <span>{restaurant.business.deliveryNote}</span>
              </p>
              <div style={{ paddingTop: "8px" }}>
                <OrderPlatformLinks size="compact" />
              </div>
            </div>
          </div>

          <div className="contact-card">
            <p className="eyebrow">Opening hours</p>
            <HoursList />
            <p className="price-note" style={{ marginTop: "16px" }}>
              Hours verified on {restaurant.lastVerified}. Open every day for lunch and dinner.
            </p>
          </div>
        </div>
      </section>

      <section className="map-frame" aria-label="Google Maps location">
        <iframe
          src={restaurant.business.mapEmbedUrl}
          title="Map showing Kailash Food Corner in Sargasan, Gandhinagar"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>

      <section className="section section--tint">
        <div className="container form-layout">
          <div>
            <SectionHeading
              eyebrow="Send a message"
              title="Questions, bulk orders, or feedback"
              description="For table bookings, use the reservation page. For quick takeaway or TP 9 delivery, call us directly during open hours."
            />
          </div>
          <div className="form-panel">
            <InquiryForm kind="contact" />
          </div>
        </div>
      </section>
    </main>
  );
}
