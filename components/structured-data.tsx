import { restaurant } from "@/data/restaurant";
import { siteUrl } from "@/lib/metadata";

export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${siteUrl}/#restaurant`,
    name: restaurant.business.name,
    image: restaurant.images
      .filter((image) => image.kind !== "menu")
      .map((image) => `${siteUrl}${image.src}`),
    url: siteUrl,
    telephone: restaurant.business.phone.e164,
    priceRange: "₹₹",
    servesCuisine: restaurant.business.cuisines,
    acceptsReservations: true,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop 8, Avani Prasth, near Maruti Amrakunj 3, TP 9, Sargasan",
      addressLocality: "Gandhinagar",
      addressRegion: "Gujarat",
      postalCode: "382419",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: restaurant.business.coordinates.latitude,
      longitude: restaurant.business.coordinates.longitude,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: restaurant.rating.value,
      reviewCount: restaurant.rating.count,
    },
    openingHoursSpecification: restaurant.hours.flatMap((entry) => [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: entry.day,
        opens: "11:30",
        closes: "16:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: entry.day,
        opens: "18:30",
        closes: "23:30",
      },
    ]),
    menu: `${siteUrl}/menu`,
    sameAs: [
      restaurant.business.mapsUrl,
      restaurant.business.swiggyUrl,
      restaurant.business.zomatoUrl,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
