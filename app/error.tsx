"use client";

import { useEffect } from "react";
import { SectionHeading } from "@/components/section-heading";
import { restaurant } from "@/data/restaurant";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => console.error(error), [error]);

  return (
    <main id="main-content" className="state-page">
      <div className="container state-page__inner">
        <SectionHeading
          eyebrow="Something went wrong"
          title="That page could not be served"
          description={`Try reloading this page, or call ${restaurant.business.name} if you need immediate help.`}
          as="h1"
        />
        <div className="state-page__actions">
          <button type="button" className="button button--primary" onClick={reset}>
            Try again
          </button>
          <a className="button button--secondary" href={`tel:${restaurant.business.orderPhone.e164}`}>
            Call {restaurant.business.orderPhone.display}
          </a>
        </div>
      </div>
    </main>
  );
}
