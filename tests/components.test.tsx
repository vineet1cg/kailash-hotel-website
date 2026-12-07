import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { MenuExplorer } from "@/components/menu-explorer";
import { MenuItemCard } from "@/components/menu-item-card";
import { SectionHeading } from "@/components/section-heading";
import { restaurant } from "@/data/restaurant";

describe("key shared components", () => {
  it("renders a semantic section heading", () => {
    render(
      <SectionHeading
        eyebrow="Menu"
        title="Start here."
        description="Popular choices from the current menu."
      />,
    );

    expect(screen.getByRole("heading", { name: "Start here.", level: 2 })).toBeInTheDocument();
    expect(screen.getByText("Popular choices from the current menu.")).toBeVisible();
  });

  it("renders an accessible menu item with price and tags", () => {
    render(
      <MenuItemCard
        item={{ name: "Bhaji Pav", price: 160, bestseller: true, customizable: true }}
        description="A vegetarian dish from the bhaji pav menu."
      />,
    );

    expect(screen.getByRole("heading", { name: "Bhaji Pav" })).toBeInTheDocument();
    expect(screen.getByLabelText("160 Indian rupees")).toHaveTextContent("₹160");
    expect(screen.getByText("Bestseller")).toBeVisible();
    expect(screen.getByText("Customisable")).toBeVisible();
  });

  it("filters menu dishes by search query and shows empty state on miss", async () => {
    const user = userEvent.setup();
    render(<MenuExplorer categories={restaurant.menu} priceNote={restaurant.menuPriceNote} />);

    const searchInput = screen.getByRole("searchbox", { name: /search menu dishes/i });
    await user.type(searchInput, "Oreo Shake");
    expect(screen.getByRole("heading", { name: "Oreo Shake" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Dal Fry" })).not.toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, "nonexistent-dish-xyz");
    expect(screen.getByRole("heading", { name: /no dishes matched/i })).toBeInTheDocument();
  });
});
