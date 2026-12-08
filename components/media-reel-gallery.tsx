"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import type { RestaurantImage, RestaurantVideo } from "@/data/restaurant";

type ActiveMedia =
  | { kind: "video"; item: RestaurantVideo }
  | { kind: "image"; item: RestaurantImage };

type VideoReelsProps = {
  videos: readonly RestaurantVideo[];
  theme?: "dark" | "light";
  homeGrid?: boolean;
};

export function VideoReels({
  videos,
  theme = "dark",
  homeGrid = false,
}: VideoReelsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<ActiveMedia | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (active) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [active]);

  return (
    <>
      <div className={`reels-grid ${homeGrid ? "reels-grid--home" : ""}`}>
        {videos.map((video) => (
          <button
            key={video.id}
            type="button"
            className={`reel-card ${theme === "light" ? "reel-card--light" : ""}`}
            onClick={() => setActive({ kind: "video", item: video })}
            aria-label={`Play video: ${video.title} (${video.duration})`}
          >
            <div className="reel-card__poster">
              <Image
                src={video.poster}
                alt={video.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                placeholder="blur"
                blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='3'%3E%3Crect width='4' height='3' fill='%23201D1A'/%3E%3C/svg%3E"
              />
              <div className="reel-card__overlay">
                <span className="reel-card__category">{video.category}</span>
                <div className="reel-card__play-row">
                  <span className="reel-card__play-btn" aria-hidden="true">
                    <Play size={16} fill="currentColor" strokeWidth={1.5} />
                  </span>
                  <span className="reel-card__duration tabular">{video.duration}</span>
                </div>
              </div>
            </div>
            <div className="reel-card__body">
              <h3 className="reel-card__title">{video.title}</h3>
              <p className="reel-card__caption">{video.caption}</p>
            </div>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="media-dialog"
        aria-labelledby="media-dialog-title"
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setActive(null);
          }
        }}
      >
        {active ? (
          <>
            <div className="media-dialog__header">
              <h2 id="media-dialog-title" className="media-dialog__title">
                {active.kind === "video" ? active.item.title : active.item.alt}
              </h2>
              <button
                type="button"
                className="media-dialog__close"
                aria-label="Close media viewer"
                onClick={() => setActive(null)}
              >
                <X size={18} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
            <div className="media-dialog__stage">
              {active.kind === "video" ? (
                <video
                  key={active.item.src}
                  controls
                  autoPlay
                  playsInline
                  poster={active.item.poster}
                  width={active.item.width}
                  height={active.item.height}
                >
                  <source src={active.item.src} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
              ) : (
                <Image
                  src={active.item.src}
                  alt={active.item.alt}
                  width={active.item.width}
                  height={active.item.height}
                />
              )}
            </div>
            <div className="media-dialog__footer">
              {active.kind === "video" ? active.item.caption : active.item.source}
            </div>
          </>
        ) : null}
      </dialog>
    </>
  );
}
