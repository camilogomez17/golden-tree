"use client";

import Image from "next/image";
import { useState } from "react";
import { featuredPhotos } from "../data/gallery";

export default function PhotoCarousel() {
  const [active, setActive] = useState(0);
  const count = featuredPhotos.length;

  function move(offset: number) {
    setActive((current) => (current + offset + count) % count);
  }

  return (
    <section className="photo-carousel" aria-label="Fotos de Golden Tree">
      <div className="filmstrip">
        {[-1, 0, 1].map((offset) => {
          const photo = featuredPhotos[(active + offset + count) % count];
          const current = offset === 0;

          return (
            <div className={current ? "slide slide-current" : "slide slide-preview"} key={offset}>
              <Image
                src={photo.src}
                alt={current ? photo.alt : ""}
                fill
                priority={current && active === 0}
                sizes={current ? "(max-width: 700px) 100vw, 64vw" : "18vw"}
                className="photo"
              />
            </div>
          );
        })}
        <div className="carousel-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Foto anterior">←</button>
          <output aria-live="polite" aria-label="Foto actual">{active + 1} / {count}</output>
          <button type="button" onClick={() => move(1)} aria-label="Foto siguiente">→</button>
        </div>
      </div>
    </section>
  );
}
