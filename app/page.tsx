import {pageMetadata} from "./data/seo";
import InquirySection from "./components/InquirySection";
import BusinessContact from "./components/BusinessContact";
import {location} from "./data/location";
import ServiceTiles from "./components/ServiceTiles";
import Filmstrip from "./components/Filmstrip";
import FAQ from "./components/FAQ";
import UtilityRail from "./components/UtilityRail";
import StructuredData from "./components/StructuredData";
import ServicesGrid from "./components/ServicesGrid";
import Image from "next/image";
import { gallery } from "./data/gallery";
import { purchases, services } from "./data/site";

export default function Home() {
  return (
    <main id="contenido" className="hotel-home"><StructuredData data={{"@type":"JewelryStore",name:"Golden Tree Jewelry",description:"Compra de oro, plata, monedas y diamantes. Reparaciones y pedidos especiales."}}/>
      <Filmstrip photos={gallery.map(p=>({...p,title:p.alt}))}/>
      <UtilityRail label="Información rápida" groups={[{label:"Compras",icon:"purchases",items:[{label:"Oro, plata y diamantes",value:"Qué compramos",href:"/compramos"}]},{label:"Servicios",icon:"services",items:[{label:"Joyería",value:"Reparaciones y pedidos",href:"/servicios"}]},{label:"Galería",icon:"gallery",items:[{label:"Fotografías",value:"Ver galería",href:"/galeria"}]}]}/>
      <div className="hotel-overview-split"><div className="hotel-overview-info"><section className="filmstrip-intro"><h2>Compramos oro, plata y diamantes</h2><p>También compramos monedas de oro y plata, coordinamos reparaciones de joyas y realizamos pedidos especiales.</p><div className="home-intro-actions"><a className="button button-dark" href="/compramos">Qué compramos</a><a className="button button-outline" href="/servicios">Servicios</a></div></section></div><section className="services-section" id="compramos" aria-labelledby="purchase-title">
        <ServiceTiles title="Qué compramos" items={purchases.map(p=>({name:p.name,icon:"service"}))} href="/compramos" action="Ver todas las compras"/><h2 id="purchase-title">Catálogo de compras</h2>
        <ServicesGrid items={purchases} className="purchase-grid" cardClassName="purchase-card"/><div className="page-actions"><a href="/compramos">Explorar qué compramos</a></div>
      </section></div>
      <section className="services" id="servicios" aria-labelledby="services-title">
        <div className="shell content-section">
          <h2 id="services-title">Servicios de joyería</h2>
          <ServicesGrid items={services} className="service-grid" cardClassName="service-card"/><div className="page-actions"><a href="/servicios">Explorar servicios</a></div>
        </div>
      </section>
    <InquirySection id="consultas" title="Consultas de joyería" description="Selecciona el motivo de tu consulta y llama para confirmar los detalles. Las valoraciones y los precios se confirman directamente con Golden Tree Jewelry." items={[...purchases,...services].map(item=>({title:item.name,href:"tel:"+location.phone.replace(/[^+0-9]/g,""),action:"Consultar: "+item.name,accessibleLabel:"Llamar para consultar sobre "+item.name}))} note={location.hours}/><section className="shell content-section" aria-labelledby="preview-title"><h2 id="preview-title">Conoce Golden Tree Jewelry</h2><div className="gallery-preview">{gallery.slice(0,3).map(photo=><a href="/galeria" key={photo.src}><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}/></a>)}</div><a className="header-action" href="/galeria">Ver galería completa ↗</a></section><div className="shell"><FAQ title="Preguntas frecuentes" items={[{question:"¿Qué metales compran?",answer:"Compramos oro y plata, además de monedas de estos metales."},{question:"¿Compran diamantes?",answer:"Sí, compramos diamantes."},{question:"¿Ofrecen reparaciones?",answer:"Coordinamos el arreglo de joyas y realizamos pedidos especiales."}]}/></div><BusinessContact {...location}/></main>
  );
}

export const metadata=pageMetadata("/","Compra de oro, plata y diamantes","Golden Tree Jewelry compra oro, plata, monedas y diamantes y coordina reparaciones de joyas y pedidos especiales.");
