import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";

export default function NotFound() {
  return (
    <main id="main-content" className="state-page">
      <div className="container state-page__inner">
        <SectionHeading
          eyebrow="404 · Page not found"
          title="This page is not on the menu"
          description="The page you were looking for has moved or does not exist."
          as="h1"
        />
        <div className="state-page__actions">
          <Link className="button button--primary" href="/">
            Back to home
          </Link>
          <Link className="button button--secondary" href="/menu">
            Browse the menu
          </Link>
        </div>
      </div>
    </main>
  );
}
