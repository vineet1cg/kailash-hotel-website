import { restaurant } from "@/data/restaurant";

export function HoursList() {
  return (
    <dl className="hours-list">
      {restaurant.hours.map((entry) => (
        <div key={entry.day}>
          <dt>{entry.day}</dt>
          <dd>{entry.periods.join(" · ")}</dd>
        </div>
      ))}
    </dl>
  );
}
