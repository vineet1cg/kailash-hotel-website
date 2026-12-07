"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { VideoReels } from "@/components/media-reel-gallery";
import type { RestaurantImage, RestaurantVideo } from "@/data/restaurant";

type GalleryTab = "all" | "reels" | "space" | "offers";

type GalleryBrowserProps = {
  images: readonly RestaurantImage[];
  videos: readonly RestaurantVideo[];
};

export function GalleryBrowser({ images, videos }: GalleryBrowserProps) {
  const [tab, setTab] = useState<GalleryTab>("all");
  const [selectedImage, setSelectedImage] = useState<RestaurantImage | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedImage) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedImage]);

  const spaceImages = images.filter(
    (img) => img.kind === "restaurant" || img.kind === "food" || img.kind === "menu",
  );
  const offerImages = images.filter((img) => img.kind === "offer");

  return (
    <div>
      <div className="gallery-tabs" role="tablist" aria-label="Gallery categories">
        {(
          [
            ["all", "All media"],
            ["reels", `Kitchen & guest reels (${videos.length})`],
            ["space", `Dining room & dishes (${spaceImages.length})`],
            ["offers", `Owner flyers & thalis (${offerImages.length})`],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            className="filter-chip"
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {(tab === "all" || tab === "reels") && (
        <section style={{ marginBottom: tab === "all" ? "64px" : "0" }}>
          <div className="section-header-row" style={{ marginBottom: "24px" }}>
            <div>
              <p className="eyebrow">Real kitchen & dining clips</p>
              <h2 className="display-title" style={{ fontSize: "1.875rem" }}>
                Inside Kailash Food Corner
              </h2>
            </div>
          </div>
          <VideoReels videos={videos} theme="light" />
        </section>
      )}

      {(tab === "all" || tab === "space") && (
        <section style={{ marginBottom: tab === "all" ? "64px" : "0" }}>
          <div className="section-header-row" style={{ marginBottom: "24px" }}>
            <div>
              <p className="eyebrow">Google Maps & dining hall</p>
              <h2 className="display-title" style={{ fontSize: "1.875rem" }}>
                Dining room, storefront & plates
              </h2>
            </div>
          </div>
          <div className="gallery-grid">
            {spaceImages.map((image, index) => (
              <figure className="gallery-card" key={image.src}>
                <button
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  style={{
                    border: 0,
                    padding: 0,
                    background: "transparent",
                    cursor: "pointer",
                    textAlign: "left",
                    width: "100%",
                  }}
                  aria-label={`Inspect photo: ${image.alt}`}
                >
                  <div className="gallery-card__media">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                </button>
                <figcaption>
                  <span>
                    {image.kind === "menu"
                      ? "Menu booklet"
                      : image.kind === "food"
                        ? "From the kitchen"
                        : "At Kailash"}
                  </span>
                  <span className="tabular">{String(index + 1).padStart(2, "0")}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {(tab === "all" || tab === "offers") && (
        <section>
          <div className="section-header-row" style={{ marginBottom: "24px" }}>
            <div>
              <p className="eyebrow">Shared by the owner</p>
              <h2 className="display-title" style={{ fontSize: "1.875rem" }}>
                Seasonal specials & TP 9 delivery flyers
              </h2>
            </div>
          </div>
          <div className="gallery-grid">
            {offerImages.map((image, index) => (
              <figure className="gallery-card" key={image.src}>
                <button
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  style={{
                    border: 0,
                    padding: 0,
                    background: "transparent",
                    cursor: "pointer",
                    textAlign: "left",
                    width: "100%",
                  }}
                  aria-label={`Inspect flyer: ${image.alt}`}
                >
                  <div className="gallery-card__media gallery-card__media--portrait">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                </button>
                <figcaption>
                  <span>{image.alt.replace(/^Owner\s+/i, "")}</span>
                  <span className="tabular">{String(index + 1).padStart(2, "0")}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <dialog
        ref={dialogRef}
        className="media-dialog"
        aria-labelledby="gallery-dialog-title"
        onClose={() => setSelectedImage(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setSelectedImage(null);
          }
        }}
      >
        {selectedImage ? (
          <>
            <div className="media-dialog__header">
              <h2 id="gallery-dialog-title" className="media-dialog__title">
                {selectedImage.alt}
              </h2>
              <button
                type="button"
                className="media-dialog__close"
                aria-label="Close photo"
                onClick={() => setSelectedImage(null)}
              >
                <X size={18} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
            <div className="media-dialog__stage">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                width={selectedImage.width}
                height={selectedImage.height}
              />
            </div>
            <div className="media-dialog__footer">{selectedImage.source}</div>
          </>
        ) : null}
      </dialog>
    </div>
  );
}
