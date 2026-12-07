import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image?: { src: string; alt: string };
};

export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className={`page-hero ${image ? "page-hero--with-image" : ""}`}>
      <div className="container page-hero__inner">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} as="h1" />
        {image ? (
          <div className="page-hero__image">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 900px) 100vw, 44vw"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
