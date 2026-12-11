"use client";

import Image from "next/image";
import { useState } from "react";
import { gallery } from "../data/gallery";

const stageHeight = Math.max(...gallery.map(({ height }) => height));

export default function PhotoCarousel() {
  const [active, setActive] = useState(0);
  const count = gallery.length;
  const photo = gallery[active];

  function move(offset: number) {
    setActive((current) => (current + offset + count) % count);
  }

  function renderPreview(offset: -1 | 1, label: string) {
    const preview = gallery[(active + offset + count) % count];
    return (
      <button type="button" className="slide-preview" onClick={() => move(offset)} aria-label={label}>
        <Image {...preview} alt="" unoptimized />
      </button>
    );
  }

  return (
    <section className="photo-carousel" aria-label="Fotos de Golden Tree">
      <div className="filmstrip">
        <div className="carousel-stage" style={{ height: stageHeight }}>
          {renderPreview(-1, "Ver foto anterior")}
          <div className="slide" tabIndex={0} role="region" aria-label="Foto a tamaño original">
            <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} unoptimized priority={active === 0} />
          </div>
          {renderPreview(1, "Ver foto siguiente")}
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
