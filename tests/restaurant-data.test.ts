import { describe, expect, it } from "vitest";
import { featuredItems, restaurant, type MenuItem } from "@/data/restaurant";

describe("restaurant data", () => {
  it("contains the required verified business fields", () => {
    expect(restaurant.business.name).toBe("Kailash Food Corner");
    expect(restaurant.business.address).toContain("Sargasan");
    expect(restaurant.business.phone.e164).toMatch(/^\+91\d{10}$/);
    expect(restaurant.hours).toHaveLength(7);
    expect(restaurant.rating.value).toBeGreaterThanOrEqual(1);
    expect(restaurant.rating.value).toBeLessThanOrEqual(5);
  });

  it("keeps a substantial categorized menu with valid INR prices", () => {
    const items = restaurant.menu.reduce<MenuItem[]>(
      (all, category) => [...all, ...(category.items as readonly MenuItem[])],
      [],
    );

    expect(restaurant.menu.length).toBeGreaterThanOrEqual(10);
    expect(items).toHaveLength(114);
    expect(items.every((item) => item.name.length > 1)).toBe(true);
    expect(items.every((item) => Number.isInteger(item.price) && item.price > 0)).toBe(true);
    expect(featuredItems.length).toBeGreaterThanOrEqual(6);
  });

  it("references local images with accessible descriptions", () => {
    expect(restaurant.images.length).toBeGreaterThanOrEqual(8);
    for (const image of restaurant.images) {
      expect(image.src).toMatch(/^\/images\//);
      expect(image.alt.length).toBeGreaterThan(10);
      expect(image.width).toBeGreaterThan(0);
      expect(image.height).toBeGreaterThan(0);
    }
  });
});
