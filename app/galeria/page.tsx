import type { Metadata } from "next";
import GalleryViewer from "../components/GalleryViewer";
import { gallery } from "../data/gallery";

export const metadata: Metadata = { title: "Galería" };

export default function GalleryPage() {
  return (
    <main className="shell content-section" id="contenido">
      <h1>Galería</h1>
      <p className="gallery-intro">Conoce el local y las vitrinas de Golden Tree.</p>
      <GalleryViewer photos={gallery} />
    </main>
  );
}
