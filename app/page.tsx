import FAQ from "./components/FAQ";
import UtilityRail from "./components/UtilityRail";
import StructuredData from "./components/StructuredData";
import ServicesGrid from "./components/ServicesGrid";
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
        <ServicesGrid items={purchases} className="purchase-grid" cardClassName="purchase-card"/>
      </section>
      <section className="services" id="servicios" aria-labelledby="services-title">
        <div className="shell content-section">
          <h2 id="services-title">Servicios de joyería</h2>
          <ServicesGrid items={services} className="service-grid" cardClassName="service-card"/>
        </div>
      </section>
    <div className="shell"><FAQ title="Preguntas frecuentes" items={[{question:"¿Qué metales compran?",answer:"Compramos oro y plata, además de monedas de estos metales."},{question:"¿Compran diamantes?",answer:"Sí, compramos diamantes."},{question:"¿Ofrecen reparaciones?",answer:"Coordinamos el arreglo de joyas y realizamos pedidos especiales."}]}/></div></main>
  );
}
