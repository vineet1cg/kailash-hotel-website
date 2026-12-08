import { ArrowUpRight } from "lucide-react";
import { restaurant } from "@/data/restaurant";

type OrderPlatformLinksProps = {
  size?: "default" | "compact" | "hero";
};

function SwiggyGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5c-4.1 0-7.5 3.3-7.5 7.4 0 5.1 6.1 10.6 7.1 11.4.2.2.6.2.8 0 1-.8 7.1-6.3 7.1-11.4 0-4.1-3.4-7.4-7.5-7.4Zm0 10.2a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ZomatoGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 6.5h14L7.2 17.5H19"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OrderPlatformLinks({ size = "default" }: OrderPlatformLinksProps) {
  const isCompact = size === "compact";
  const isHero = size === "hero";

  return (
    <div className={`order-links ${isCompact ? "order-links--compact" : ""} ${isHero ? "order-links--hero" : ""}`}>
      <a
        className="button order-link order-link--swiggy"
        href={restaurant.business.swiggyUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <SwiggyGlyph />
        <span>Order on Swiggy</span>
        <ArrowUpRight className="button__arrow" aria-hidden="true" size={16} strokeWidth={1.8} />
      </a>
      <a
        className="button order-link order-link--zomato"
        href={restaurant.business.zomatoUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <ZomatoGlyph />
        <span>Order on Zomato</span>
        <ArrowUpRight className="button__arrow" aria-hidden="true" size={16} strokeWidth={1.8} />
      </a>
    </div>
  );
}
