import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { CTAButton } from "@/components/cta-button";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { restaurant } from "@/data/restaurant";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "About",
  "Learn about Kailash Food Corner — a pure-vegetarian neighbourhood diner in Avani Prasth, TP 9, Sargasan, Gandhinagar.",
  "/about",
);

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="About Kailash Food Corner"
        title="A neighbourhood diner built for everyday meals"
        description="Pure-vegetarian Punjabi, Indo-Chinese, bhaji pav, South Indian dosa, and cold shakes served in Avani Prasth, Sargasan."
        image={{
          src: "/images/kailash-storefront.jpg",
          alt: restaurant.images[0].alt,
        }}
      />

      <section className="section">
        <div className="container about-grid">
          <SectionHeading
            eyebrow="Our kitchen & table"
            title="Cooked fresh across two daily sittings"
          />
          <div className="prose">
            <p className="prose__lead">{restaurant.business.ownerStory}</p>
            <p>
              Whether you are stopping in for a quick ₹100–₹160 Punjabi thali at lunch, sharing Mumbai-style pav bhaji and Hakka noodles with friends, or picking up 1 kg sabzi packs for family dinner, everything on the menu is 100% vegetarian, with Jain and Swaminarayan options on key dishes.
            </p>
            <p>
              Guests across TP 9 (Town Planning Scheme 9), Sargasan can also call{" "}
              <a href={`tel:${restaurant.business.orderPhone.e164}`} style={{ textDecoration: "underline" }}>
                {restaurant.business.orderPhone.display}
              </a>{" "}
              for free local delivery (₹10 packing charge applies) or order online through Swiggy.
            </p>
            <ul className="fact-list">
              {[
                "100% vegetarian kitchen with Jain & Swaminarayan bhaji pav options",
                "Two daily sittings: 11:30 AM–4:00 PM and 6:30 PM–11:30 PM",
                "Free doorstep delivery across TP 9, Sargasan",
                `${restaurant.rating.value} rating across ${restaurant.rating.count} Google reviews`,
                "Google Pay, BHIM UPI, PhonePe and cash accepted",
              ].map((fact) => (
                <li key={fact}>
                  <Check aria-hidden="true" size={18} strokeWidth={1.8} />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section-header-row">
            <SectionHeading
              eyebrow="The space"
              title="Warm wood, brass-toned seating, open kitchen"
              description="Photos from the dining room at Shop 8, Avani Prasth — wooden tables, pendant lighting, framed dish prints, and printed table menus."
            />
            <CTAButton href="/gallery" variant="secondary">
              Explore photos & reels
            </CTAButton>
          </div>
          <div className="atmosphere-grid">
            <div className="atmosphere-card">
              <Image
                src="/images/kailash-dining-room-cropped.jpg"
                alt={restaurant.images[1].alt}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
              />
            </div>
            <div className="atmosphere-card">
              <Image
                src="/images/butter-tawa-roti.jpg"
                alt={restaurant.images[4].alt}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div>
              <p className="eyebrow">Visit us in Sargasan</p>
              <h2>Beside HDFC Bank, Avani Prasth</h2>
            </div>
            <div className="cta-band__right">
              <p>{restaurant.business.address}</p>
              <div className="cta-band__actions">
                <CTAButton href="/contact">Directions & hours</CTAButton>
                <CTAButton href="/reserve" variant="secondary">
                  Reserve a table
                </CTAButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
