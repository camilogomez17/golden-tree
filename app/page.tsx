import FAQ from "./components/FAQ";
import UtilityRail from "./components/UtilityRail";
import StructuredData from "./components/StructuredData";
import ServicesGrid from "./components/ServicesGrid";
import Image from "next/image";
import { gallery } from "./data/gallery";
import PhotoCarousel from "./components/PhotoCarousel";
import { purchases, services } from "./data/site";

export default function Home() {
  return (
    <main id="contenido"><StructuredData data={{"@type":"JewelryStore",name:"Golden Tree",description:"Compra de oro, plata, monedas y diamantes. Reparaciones y pedidos especiales."}}/>
      <section className="shell intro">
        <h1>Compramos oro, plata y diamantes</h1>
        <p>También compramos monedas de oro y plata, coordinamos reparaciones de joyas y realizamos pedidos especiales.</p>
      </section>
      <PhotoCarousel />
      <div className="shell"><UtilityRail label="Accesos directos" links={[{href:"#compramos",label:"Qué compramos"},{href:"#servicios",label:"Servicios de joyería"},{href:"/galeria",label:"Ver todas las fotos"}]}/></div>
      <section className="shell content-section" id="compramos" aria-labelledby="purchase-title">
        <h2 id="purchase-title">Qué compramos</h2>
        <ServicesGrid items={purchases} className="purchase-grid" cardClassName="purchase-card"/><div className="page-actions"><a href="/compramos">Explorar qué compramos</a></div>
      </section>
      <section className="services" id="servicios" aria-labelledby="services-title">
        <div className="shell content-section">
          <h2 id="services-title">Servicios de joyería</h2>
          <ServicesGrid items={services} className="service-grid" cardClassName="service-card"/><div className="page-actions"><a href="/servicios">Explorar servicios</a></div>
        </div>
      </section>
    <section className="shell content-section" aria-labelledby="preview-title"><h2 id="preview-title">Conoce Golden Tree</h2><div className="gallery-preview">{gallery.slice(0,3).map(photo=><a href="/galeria" key={photo.src}><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}/></a>)}</div><a className="header-action" href="/galeria">Ver galería completa ↗</a></section><div className="shell"><FAQ title="Preguntas frecuentes" items={[{question:"¿Qué metales compran?",answer:"Compramos oro y plata, además de monedas de estos metales."},{question:"¿Compran diamantes?",answer:"Sí, compramos diamantes."},{question:"¿Ofrecen reparaciones?",answer:"Coordinamos el arreglo de joyas y realizamos pedidos especiales."}]}/></div></main>
  );
}
