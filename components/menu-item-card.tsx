import { Leaf } from "lucide-react";
import type { MenuItem } from "@/data/restaurant";

type MenuItemCardProps = {
  item: MenuItem;
  description: string;
  compact?: boolean;
};

export function MenuItemCard({ item, description, compact = false }: MenuItemCardProps) {
  return (
    <article className={`menu-item ${compact ? "menu-item--compact" : ""}`}>
      <div className="menu-item__topline">
        <h3>{item.name}</h3>
        <p className="menu-item__price" aria-label={`${item.price} Indian rupees`}>
          ₹{item.price}
        </p>
      </div>
      <div className="menu-item__details">
        <p>{description}</p>
        <div className="menu-item__tags">
          <span className="menu-tag menu-tag--veg" title="Vegetarian">
            <Leaf aria-hidden="true" size={13} strokeWidth={1.6} /> Veg
          </span>
          {item.bestseller ? (
            <span className="menu-tag menu-tag--bestseller">Bestseller</span>
          ) : null}
          {item.customizable ? (
            <span className="menu-tag">Customisable</span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
