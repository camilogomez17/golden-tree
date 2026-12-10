"use client";

import Image from "next/image";
import { useState } from "react";
import { featuredPhotos } from "../data/gallery";

export default function PhotoCarousel() {
  const [active, setActive] = useState(0);
  const count = featuredPhotos.length;
  const photo = featuredPhotos[active];

  function move(offset: number) {
    setActive((current) => (current + offset + count) % count);
  }

  return (
    <section className="photo-carousel" aria-label="Fotos de Golden Tree">
      <div className="filmstrip">
        <div className="slide">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority={active === 0}
            sizes="(max-width: 75rem) 100vw, 75rem"
            className="photo"
          />
        </div>
        <div className="carousel-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Foto anterior">←</button>
          <output aria-live="polite" aria-label="Foto actual">{active + 1} / {count}</output>
          <button type="button" onClick={() => move(1)} aria-label="Foto siguiente">→</button>
        </div>
      </div>
    </section>
  );
}
