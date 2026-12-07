import type { Metadata } from "next";
import { restaurant } from "@/data/restaurant";

const fallbackUrl = "http://localhost:3000";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? fallbackUrl;

export function createPageMetadata(
  title: string,
  description: string,
  path = "",
): Metadata {
  const url = `${siteUrl}${path}`;
  const fullTitle = path === "" ? restaurant.business.name : `${title} | ${restaurant.business.name}`;

  return {
    title: path === "" ? { absolute: restaurant.business.name } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: restaurant.business.name,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: `${siteUrl}/images/kailash-storefront.jpg`,
          width: 1280,
          height: 952,
          alt: restaurant.images[0].alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${siteUrl}/images/kailash-storefront.jpg`],
    },
  };
}
