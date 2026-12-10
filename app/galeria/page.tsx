import type { Metadata } from "next";
import Image from "next/image";
import { gallery } from "../data/gallery";

export const metadata: Metadata = { title: "Galería" };

export default function GalleryPage() {
  return (
    <main className="shell content-section" id="contenido">
      <h1>Galería</h1>
      <p className="gallery-intro">Conoce el local y las vitrinas de Golden Tree.</p>
      <ul className="gallery-grid">
        {gallery.map((photo) => (
          <li key={photo.src}>
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 540px) 90vw, (max-width: 850px) 44vw, 28vw" className="photo" />
          </li>
        ))}
      </ul>
    </main>
  );
}
