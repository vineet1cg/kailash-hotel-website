import type { Metadata } from "next";
import { MenuExplorer } from "@/components/menu-explorer";
import { PageHero } from "@/components/page-hero";
import { restaurant } from "@/data/restaurant";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Menu",
  "Search and browse all 114 vegetarian dishes at Kailash Food Corner — Punjabi paneer, kaju curries, dal, bhaji pav, Indo-Chinese, tawa breads, and shakes.",
  "/menu",
);

export default function MenuPage() {
  const itemCount = restaurant.menu.reduce((sum, category) => sum + category.items.length, 0);

  return (
    <main id="main-content">
      <PageHero
        eyebrow={`${itemCount} vegetarian dishes · 14 categories`}
        title="The full menu"
        description="Search by dish or browse every category from Punjabi sabzis and daily thalis to Indo-Chinese starters, bhaji pav, tawa breads, and shakes."
      />
      <MenuExplorer categories={restaurant.menu} priceNote={restaurant.menuPriceNote} />
    </main>
  );
}
