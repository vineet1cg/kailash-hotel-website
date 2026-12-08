import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Instrument_Sans, JetBrains_Mono, Newsreader } from "next/font/google";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { StructuredData } from "@/components/structured-data";
import { restaurant } from "@/data/restaurant";
import { siteUrl } from "@/lib/metadata";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // viewport-fit=cover: paint edge-to-edge past notch/Dynamic Island
  // interactive-widget: keyboard shrinks layout (Android Chrome) so bottom-pinned UI moves up
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F0E6" },
    { media: "(prefers-color-scheme: dark)", color: "#161412" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: restaurant.business.name,
    template: `%s | ${restaurant.business.name}`,
  },
  description: restaurant.business.description,
  applicationName: restaurant.business.name,
  category: "restaurant",
  keywords: [
    "Kailash Food Corner",
    "restaurant in Sargasan",
    "vegetarian restaurant Gandhinagar",
    "Punjabi food Sargasan",
    "bhaji pav Gandhinagar",
    "Punjabi thali Sargasan",
  ],
  authors: [{ name: restaurant.business.name }],
  creator: restaurant.business.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: restaurant.business.name,
    title: `${restaurant.business.name} | Vegetarian Restaurant in Sargasan`,
    description: restaurant.business.description,
    images: [
      {
        url: "/images/kailash-storefront.jpg",
        width: 1280,
        height: 952,
        alt: restaurant.images[0].alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: restaurant.business.name,
    description: restaurant.business.description,
    images: ["/images/kailash-storefront.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning>
        <StructuredData />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
