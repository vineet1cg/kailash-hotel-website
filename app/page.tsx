import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, CreditCard, MapPin, Phone, Star, Truck } from "lucide-react";
import { CTAButton } from "@/components/cta-button";
import { VideoReels } from "@/components/media-reel-gallery";
import { MenuItemCard } from "@/components/menu-item-card";
import { OpenStatusBadge } from "@/components/open-status-badge";
import { OrderPlatformLinks } from "@/components/order-platform-links";
import { RatingBadge } from "@/components/rating-badge";
import { SectionHeading } from "@/components/section-heading";
import { featuredItems, restaurant } from "@/data/restaurant";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  restaurant.business.name,
  "Visit Kailash Food Corner at Avani Prasth, TP 9, Sargasan for Punjabi thalis, Indo-Chinese starters, Mumbai-style bhaji pav, and shakes.",
);

export default function HomePage() {
  const totalDishes = restaurant.menu.reduce((sum, category) => sum + category.items.length, 0);

  return (
    <main id="main-content">
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy enter-up">
            <OpenStatusBadge />
            <h1 className="hero__title">
              Pure vegetarian comfort food{" "}
              <span className="hero__title-accent">in Sargasan</span>
            </h1>
            <p className="hero__lede">
              Punjabi sabzis, daily thalis, wok-tossed Chinese, buttered bhaji pav, and cold shakes — served fresh in Avani Prasth with free delivery across TP 9.
            </p>

            <div className="hero__actions">
              <CTAButton href="/menu">Explore the menu</CTAButton>
              <CTAButton href="/reserve" variant="secondary">
                Reserve a table
              </CTAButton>
            </div>

            <div style={{ marginTop: "14px" }}>
              <OrderPlatformLinks size="compact" />
            </div>

            <div className="hero__facts">
              <RatingBadge />
              <span className="hero__fact-item">
                <Truck aria-hidden="true" size={16} strokeWidth={1.6} />
                Free delivery in TP 9
              </span>
              <span className="hero__fact-item">
                <MapPin aria-hidden="true" size={16} strokeWidth={1.6} />
                Beside HDFC Bank, Avani Prasth
              </span>
            </div>
          </div>

          <div className="hero__media enter-up">
            <div className="hero__stage">
              <div className="hero__main-frame">
                <Image
                  src="/images/kailash-dining-room-cropped.jpg"
                  alt={restaurant.images[1].alt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 960px) 100vw, 48vw"
                />
              </div>

              <div className="hero__inset">
                <div className="hero__inset-thumb">
                  <Image
                    src="/images/kailash-table-menu.jpg"
                    alt={restaurant.images[2].alt}
                    fill
                    loading="eager"
                    sizes="64px"
                  />
                </div>
                <div>
                  <p className="hero__inset-label">Dine-in & TP 9</p>
                  <p className="hero__inset-title">114 pure-veg dishes</p>
                </div>
              </div>
            </div>

            <div className="hero__strip">
              <Link href="/menu#punjabi-paneer" className="hero__sub-card">
                <div className="hero__sub-thumb">
                  <Image
                    src="/images/offers/punjabi-thali-100.jpg"
                    alt="Punjabi Thali with two sabzis, roti, dal, rice, salad and papad"
                    fill
                    loading="eager"
                    sizes="64px"
                  />
                </div>
                <div className="hero__sub-meta">
                  <p className="hero__sub-title">Punjabi Thali</p>
                  <p className="hero__sub-desc tabular">From ₹100 · Lunch & dinner</p>
                </div>
              </Link>

              <Link href="/menu#bhaji-pav" className="hero__sub-card">
                <div className="hero__sub-thumb">
                  <Image
                    src="/images/offers/mumbai-pav-bhaji.jpg"
                    alt="Mumbai-style buttered Pav Bhaji"
                    fill
                    loading="eager"
                    sizes="64px"
                  />
                </div>
                <div className="hero__sub-meta">
                  <p className="hero__sub-title">Mumbai Pav Bhaji</p>
                  <p className="hero__sub-desc tabular">From ₹120 · Classic & Jain</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="info-strip" aria-label="Restaurant quick information">
        <div className="container info-strip__grid">
          <div className="info-strip__item">
            <span className="info-strip__icon" aria-hidden="true">
              <Clock3 size={18} strokeWidth={1.6} />
            </span>
            <div>
              <p className="info-strip__label">Daily sittings</p>
              <p className="info-strip__value tabular">11:30 AM–4:00 PM · 6:30–11:30 PM</p>
            </div>
          </div>

          <div className="info-strip__item">
            <span className="info-strip__icon" aria-hidden="true">
              <Phone size={18} strokeWidth={1.6} />
            </span>
            <div>
              <p className="info-strip__label">Direct orders & delivery</p>
              <p className="info-strip__value tabular">
                <a href={`tel:${restaurant.business.orderPhone.e164}`}>
                  {restaurant.business.orderPhone.display}
                </a>
                {" · "}
                <a
                  href={restaurant.business.swiggyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "underline" }}
                >
                  Swiggy
                </a>
                {" · "}
                <a
                  href={restaurant.business.zomatoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "underline" }}
                >
                  Zomato
                </a>
              </p>
            </div>
          </div>

          <div className="info-strip__item">
            <span className="info-strip__icon" aria-hidden="true">
              <MapPin size={18} strokeWidth={1.6} />
            </span>
            <div>
              <p className="info-strip__label">Location</p>
              <p className="info-strip__value">Shop 8, Avani Prasth, TP 9, Sargasan</p>
            </div>
          </div>

          <div className="info-strip__item">
            <span className="info-strip__icon" aria-hidden="true">
              <CreditCard size={18} strokeWidth={1.6} />
            </span>
            <div>
              <p className="info-strip__label">Payments at table</p>
              <p className="info-strip__value">GPay, BHIM UPI, PhonePe & cash</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <SectionHeading
              eyebrow="01 · House specials"
              title="House thalis, pav bhaji & bulk bowls"
              description="Popular dine-in plates and TP 9 takeaway specials shared directly by Kailash Food Corner."
            />
            <Link className="text-link" href="/gallery">
              See all flyers & photos <ArrowRight aria-hidden="true" size={16} strokeWidth={1.6} />
            </Link>
          </div>

          <div className="specials-grid">
            {restaurant.houseSpecials.map((special, index) => (
              <article className="special-card" key={special.title}>
                <div className="special-card__media">
                  <Image
                    src={special.image}
                    alt={special.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="special-card__body">
                  <div className="special-card__meta">
                    <span className="special-card__badge">
                      <span className="special-card__num" style={{ marginRight: "6px", color: "inherit" }}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {special.badge}
                    </span>
                    <span className="special-card__price tabular">{special.priceLabel}</span>
                  </div>
                  <h3>{special.title}</h3>
                  <p className="special-card__summary">{special.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section-header-row">
            <SectionHeading
              eyebrow="02 · Kitchen & dining"
              title="Watch the kitchen at work"
              description="Real clips from Sargasan — high-flame wok tossing, fresh hand-rolled rotis, plated thalis, and guests at the table."
            />
            <CTAButton href="/gallery" variant="secondary">
              View all {restaurant.videos.length} videos
            </CTAButton>
          </div>

          <VideoReels videos={restaurant.videos.slice(0, 4)} theme="dark" homeGrid />
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section-header-row">
            <SectionHeading
              eyebrow="03 · Selected dishes"
              title="Ordered most often"
              description="Verified vegetarian favourites across Punjabi paneer, kaju gravies, dal, bhaji pav, Indo-Chinese starters, and shakes."
            />
            <Link className="text-link" href="/menu">
              Browse all {totalDishes} dishes{" "}
              <ArrowRight aria-hidden="true" size={16} strokeWidth={1.6} />
            </Link>
          </div>

          <div className="menu-preview-grid">
            {featuredItems.slice(0, 6).map((item) => (
              <MenuItemCard
                key={`${item.category}-${item.name}`}
                item={item}
                description={item.description}
              />
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px 24px", marginTop: "24px" }}>
            <p className="price-note" style={{ margin: 0 }}>{restaurant.menuPriceNote}</p>
            <OrderPlatformLinks size="compact" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container reviews-layout">
          <div>
            <p className="eyebrow">04 · Guest notes</p>
            <div className="reviews-score">
              <p className="reviews-score__num tabular">{restaurant.rating.value}</p>
              <span className="reviews-score__meta tabular">
                out of 5 · {restaurant.rating.count} Google reviews
              </span>
            </div>
            <p style={{ color: "var(--ink-secondary)", marginTop: "14px", maxWidth: "320px" }}>
              Rated across {restaurant.rating.count} verified Google Maps reviews and{" "}
              {restaurant.rating.photoCount} guest photos.
            </p>
            <div style={{ marginTop: "20px" }}>
              <CTAButton href={restaurant.business.mapsUrl} variant="secondary" external>
                Read reviews on Google
              </CTAButton>
            </div>
          </div>

          <div className="reviews-cards">
            {restaurant.reviewHighlights.map((review) => (
              <blockquote className="review-card" key={review.author}>
                <div className="review-card__stars" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} size={16} fill="currentColor" strokeWidth={1.6} aria-hidden="true" />
                  ))}
                </div>
                <p>“{review.text}”</p>
                <footer>
                  {review.author} · {review.context}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <p className="eyebrow">Dine in or order across TP 9</p>
              <h2>Save a table for lunch or dinner</h2>
            </div>
            <div className="cta-band__right">
              <p>
                Send a table request online or call the counter directly for same-day seating and free delivery within TP 9, Sargasan.
              </p>
              <div className="cta-band__actions">
                <CTAButton href="/reserve">Request a table</CTAButton>
                <a className="button button--secondary tabular" href={`tel:${restaurant.business.orderPhone.e164}`}>
                  <Phone aria-hidden="true" size={16} strokeWidth={1.6} />
                  {restaurant.business.orderPhone.display}
                </a>
              </div>
              <div className="cta-band__divider">
                <p className="cta-band__sublabel">Order delivery online</p>
                <OrderPlatformLinks size="compact" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
