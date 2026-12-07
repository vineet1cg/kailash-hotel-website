import { Star } from "lucide-react";
import { restaurant } from "@/data/restaurant";

export function RatingBadge() {
  return (
    <a
      className="rating-badge"
      href={restaurant.business.mapsUrl}
      target="_blank"
      rel="noreferrer"
    >
      <span className="rating-badge__star">
        <Star aria-hidden="true" size={15} fill="currentColor" strokeWidth={1.6} />
      </span>
      <strong className="tabular">{restaurant.rating.value}</strong>
      <span className="tabular">{restaurant.rating.count} Google reviews</span>
    </a>
  );
}
