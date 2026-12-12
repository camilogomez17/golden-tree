"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gallery } from "../data/gallery";

const stageHeight = Math.max(...gallery.map(({ height }) => height));

export default function PhotoCarousel() {
  const [active, setActive] = useState(0);
  const touch = useRef<{x:number;y:number}|null>(null);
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
    <section className="photo-carousel" aria-label="Fotos de Golden Tree" aria-roledescription="carrusel" tabIndex={0}
      onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1);}}}
      onTouchStart={e=>{touch.current=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;}}
      onTouchCancel={()=>{touch.current=null;}}
      onTouchEnd={e=>{const start=touch.current;touch.current=null;if(!start||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1);}}>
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
