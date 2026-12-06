"use client";

import { useEffect, useState } from "react";
import { screenshots } from "@/data/portfolio";

function useSlideshow(count: number, intervalMs = 3200) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (count <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, intervalMs);
    return () => clearInterval(id);
  }, [count, intervalMs]);
  return index;
}

function Slideshow({
  images,
  emptyMain,
  emptySub,
}: {
  images: { src: string; label: string }[];
  emptyMain: string;
  emptySub: string;
}) {
  const index = useSlideshow(images.length);

  if (images.length === 0) {
    return (
      <div className="device-screen">
        <span className="device-label-main">{emptyMain}</span>
        <span className="device-label-sub">{emptySub}</span>
      </div>
    );
  }

  return (
    <div className="device-slideshow">
      {images.map((img, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={img.src}
          src={img.src}
          alt={img.label}
          className={`device-slide${i === index ? " device-slide--active" : ""}`}
        />
      ))}
      {images.length > 1 && (
        <div className="device-slide-dots">
          {images.map((img, i) => (
            <span
              key={img.src}
              className={`device-slide-dot${i === index ? " device-slide-dot--active" : ""}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function DeviceCarousel() {
  return (
    <div className="devices-wrapper">
      <div className="devices-dot" />

      {/* Desktop — cycles through desktop/laptop screenshots */}
      <div className="device device-desktop">
        <div className="device-notch" />
        <Slideshow
          images={screenshots.desktop}
          emptyMain="Desktop View"
          emptySub="Add desktop screenshots to see them here"
        />
      </div>

      {/* Tablet — also shows desktop-oriented screenshots */}
      <div className="device device-tablet">
        <div className="device-notch" />
        <Slideshow
          images={screenshots.desktop}
          emptyMain="Tablet View"
          emptySub="Add desktop screenshots to see them here"
        />
      </div>

      {/* Mobile — cycles through mobile app screenshots */}
      <div className="device device-mobile">
        <div className="device-notch" />
        <Slideshow
          images={screenshots.mobile}
          emptyMain="Mobile"
          emptySub=""
        />
      </div>
    </div>
  );
}
