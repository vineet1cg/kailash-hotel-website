import type { Metadata } from "next";
import { Clock3, Phone } from "lucide-react";
import { HoursList } from "@/components/hours-list";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHero } from "@/components/page-hero";
import { restaurant } from "@/data/restaurant";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Reservations",
  "Request a table at Kailash Food Corner in Sargasan. Reservation requests are confirmed by phone.",
  "/reserve",
);

export default function ReservePage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Table reservations"
        title="Save your table"
        description="Send a table request for lunch or dinner. Availability is confirmed directly by phone."
      />

      <section className="section">
        <div className="container reservation-layout">
          <div className="form-panel">
            <InquiryForm kind="reservation" />
          </div>

          <aside className="reservation-aside">
            <div>
              <p className="eyebrow">
                <Clock3 aria-hidden="true" size={15} strokeWidth={1.6} />
                Service sittings
              </p>
              <p className="eyebrow">Opening hours</p>
              <HoursList />
            </div>

            <div style={{ paddingTop: "16px", borderTop: "1px solid var(--hairline)" }}>
              <p style={{ margin: "0 0 8px", fontSize: "0.875rem", color: "var(--ink-secondary)" }}>
                Need confirmation right away?
              </p>
              <a
                className="contact-link-row tabular"
                href={`tel:${restaurant.business.phone.e164}`}
              >
                <Phone aria-hidden="true" size={16} strokeWidth={1.6} />
                <span>{restaurant.business.phone.display}</span>
              </a>
              <a
                className="contact-link-row tabular"
                href={`tel:${restaurant.business.orderPhone.e164}`}
              >
                <Phone aria-hidden="true" size={16} strokeWidth={1.6} />
                <span>{restaurant.business.orderPhone.display}</span>
              </a>
            </div>

            <p style={{ margin: 0, fontSize: "0.8125rem", color: "var(--ink-muted)" }}>
              For groups of more than 30 guests or bulk 1 kg party orders, please call the restaurant directly.
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}
