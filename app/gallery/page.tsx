import type { Metadata } from "next";
import { GalleryBrowser } from "@/components/gallery-browser";
import { PageHero } from "@/components/page-hero";
import { restaurant } from "@/data/restaurant";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Gallery & Reels",
  "Browse kitchen videos, dining room photos, and seasonal offer flyers shared directly by Kailash Food Corner in Sargasan.",
  "/gallery",
);

export default function GalleryPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow={`${restaurant.videos.length} kitchen reels · ${restaurant.images.length} photos & flyers`}
        title="Photos, reels & owner specials"
        description="Real clips from our kitchen and dining room, Google Maps space photos, and current takeaway and thali flyers shared by the Kailash team. Free delivery across TP&nbsp;9 (Town Planning Scheme&nbsp;9, Sargasan)."
      />

      <section className="section">
        <div className="container">
          <GalleryBrowser images={restaurant.images} videos={restaurant.videos} />
          <p className="price-note" style={{ marginTop: "40px" }}>
            Photographed rate cards may show seasonal offers; check the{" "}
            <a href="/menu" style={{ textDecoration: "underline", color: "var(--ink)" }}>
              full menu
            </a>{" "}
            or call{" "}
            <a href={`tel:${restaurant.business.orderPhone.e164}`} style={{ textDecoration: "underline", color: "var(--ink)" }}>
              {restaurant.business.orderPhone.display}
            </a>{" "}
            to confirm current dine-in and parcel rates.
          </p>
        </div>
      </section>
    </main>
  );
}
