"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { VideoReels } from "@/components/media-reel-gallery";
import type { RestaurantImage, RestaurantVideo } from "@/data/restaurant";

type GalleryTab = "all" | "reels" | "space" | "offers";

type GalleryBrowserProps = {
  images: readonly RestaurantImage[];
  videos: readonly RestaurantVideo[];
};

export function GalleryBrowser({ images, videos }: GalleryBrowserProps) {
  const [tab, setTab] = useState<GalleryTab>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  // Track which image list is open in the lightbox
  const [lightboxImages, setLightboxImages] = useState<readonly RestaurantImage[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Store the trigger button ref so we can return focus on close (F7/Riley focus trap)
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const spaceImages = images.filter(
    (img) => img.kind === "restaurant" || img.kind === "food" || img.kind === "menu",
  );
  const offerImages = images.filter((img) => img.kind === "offer");

  const selectedImage =
    selectedIndex !== null && lightboxImages[selectedIndex]
      ? lightboxImages[selectedIndex]
      : null;

  function openImage(list: readonly RestaurantImage[], index: number, trigger: HTMLButtonElement) {
    setLightboxImages(list);
    setSelectedIndex(index);
    triggerRef.current = trigger;
  }

  function closeImage() {
    setSelectedIndex(null);
    setLightboxImages([]);
    // Return focus to the button that opened the lightbox (F7)
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
      triggerRef.current = null;
    });
  }

  const goNext = useCallback(() => {
    if (selectedIndex === null || lightboxImages.length === 0) return;
    setSelectedIndex((selectedIndex + 1) % lightboxImages.length);
  }, [selectedIndex, lightboxImages]);

  const goPrev = useCallback(() => {
    if (selectedIndex === null || lightboxImages.length === 0) return;
    setSelectedIndex((selectedIndex - 1 + lightboxImages.length) % lightboxImages.length);
  }, [selectedIndex, lightboxImages]);

  // Keyboard navigation inside lightbox (F13)
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (selectedIndex === null) return;
      if (e.key === "ArrowRight") { e.preventDefault(); goNext(); }
      if (e.key === "ArrowLeft")  { e.preventDefault(); goPrev(); }
      if (e.key === "Escape")     { closeImage(); }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, goNext, goPrev]);

  // Sync native <dialog> open/closed state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedImage) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedImage]);

  // Derive consistent counts from same filtered arrays used for rendering (F16)
  const tabLabels: [GalleryTab, string][] = [
    ["all", "All media"],
    ["reels", `Kitchen & guest reels (${videos.length})`],
    ["space", `Dining room & dishes (${spaceImages.length})`],
    ["offers", `Owner flyers & thalis (${offerImages.length})`],
  ];

  return (
    <div>
      {/* F7: replaced role="tablist"/role="tab" with role="group"+aria-pressed — simpler and complete */}
      <div className="gallery-tabs" role="group" aria-label="Gallery categories">
        {tabLabels.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={tab === key}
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
                  onClick={(e) => openImage(spaceImages, index, e.currentTarget)}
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
                      placeholder="blur"
                      blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='3'%3E%3Crect width='4' height='3' fill='%23EAE2D4'/%3E%3C/svg%3E"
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
                Seasonal specials & TP&nbsp;9 delivery flyers
              </h2>
            </div>
          </div>
          <div className="gallery-grid">
            {offerImages.map((image, index) => (
              <figure className="gallery-card" key={image.src}>
                <button
                  type="button"
                  onClick={(e) => openImage(offerImages, index, e.currentTarget)}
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
                      placeholder="blur"
                      blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='3'%3E%3Crect width='4' height='3' fill='%23EAE2D4'/%3E%3C/svg%3E"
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

      {/* Lightbox with next/prev navigation (F13) and focus-return on close (F7) */}
      <dialog
        ref={dialogRef}
        className="media-dialog"
        aria-labelledby="gallery-dialog-title"
        onClose={closeImage}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeImage();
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
                onClick={closeImage}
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
            {lightboxImages.length > 1 && (
              <div className="media-dialog__nav" aria-label="Navigate photos">
                <button
                  type="button"
                  className="media-dialog__nav-btn"
                  aria-label="Previous photo"
                  onClick={goPrev}
                >
                  <ChevronLeft size={22} strokeWidth={1.6} aria-hidden="true" />
                </button>
                <span className="media-dialog__nav-count tabular" aria-live="polite">
                  {(selectedIndex ?? 0) + 1} / {lightboxImages.length}
                </span>
                <button
                  type="button"
                  className="media-dialog__nav-btn"
                  aria-label="Next photo"
                  onClick={goNext}
                >
                  <ChevronRight size={22} strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
            )}
            <div className="media-dialog__footer">{selectedImage.source}</div>
          </>
        ) : null}
      </dialog>
    </div>
  );
}
