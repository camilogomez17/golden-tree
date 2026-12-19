import {pageMetadata} from "./data/seo";
import {siteUrl} from "./data/site-url";
import BusinessContact from "./components/BusinessContact";
import {location, phoneUrl, directionsUrl} from "./data/location";
import {places} from "./data/map-places";
import {socials} from "./data/socials";
import Filmstrip from "./components/Filmstrip";
import FAQ from "./components/FAQ";
import QuickInfo from "./components/QuickInfo";
import StructuredData from "./components/StructuredData";
import ServicesGrid from "./components/ServicesGrid";
import Image from "next/image";
import Link from "next/link";
import {gallery} from "./data/gallery";
import {purchases, services} from "./data/site";

export default function Home() {
  const reviewUrl = places[0].listing ?? directionsUrl;
  const homePhotos = gallery.filter(photo => photo.src !== "/golden_tree_2.jpeg");
  return <main id="contenido" className="hotel-home">
    <StructuredData data={{"@type":"JewelryStore",name:location.name,url:siteUrl+"/",telephone:phoneUrl.slice(4),address:location.address,hasMap:reviewUrl,sameAs:socials.map(s=>s.url),description:"Compra de oro, plata, monedas y diamantes. Reparaciones y pedidos especiales."}}/>
    <Filmstrip photos={homePhotos.map(p=>({...p,title:p.alt}))}/>
    <QuickInfo/>
    <section className="client-intro">
      <h1>Compramos oro, plata y diamantes</h1>
      <p>También compramos monedas de oro y plata, coordinamos reparaciones de joyas y realizamos pedidos especiales.</p>
      <div className="home-intro-actions"><a className="button button-dark" href={phoneUrl}>Llamar a Golden Tree Jewelry</a></div>
    </section>
    <section className="client-catalog" id="compramos" aria-labelledby="purchase-title">
      <h2 id="purchase-title">Catálogo de compras</h2>
      <ServicesGrid items={purchases} className="purchase-grid" cardClassName="purchase-card"/>
      <div className="page-actions"><Link href="/compramos">Ver todas las compras</Link></div>
    </section>
    <section className="services" id="servicios" aria-labelledby="services-title">
      <div className="client-catalog">
        <h2 id="services-title">Servicios de joyería</h2>
        <ServicesGrid items={services} className="service-grid" cardClassName="service-card"/>
      </div>
    </section>
    <section className="shell content-section" aria-labelledby="preview-title">
      <h2 id="preview-title">Conoce Golden Tree Jewelry</h2>
      <div className="gallery-preview">{homePhotos.slice(0,3).map(photo=><Link href="/galeria" key={photo.src}><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}/></Link>)}</div>
      <div className="page-actions"><Link href="/galeria">Ver galería completa</Link><Link href="/informacion">Información de Golden Tree Jewelry</Link></div>
    </section>
    <div className="shell" id="preguntas-frecuentes"><FAQ title="Preguntas frecuentes" items={[
      {question:"¿Qué metales compran?",answer:"Compramos oro y plata, además de monedas de estos metales."},
      {question:"¿Compran diamantes?",answer:"Sí, compramos diamantes."},
      {question:"¿Ofrecen reparaciones?",answer:"Coordinamos el arreglo de joyas y realizamos pedidos especiales."}
    ]}/></div>
    <BusinessContact {...location}/>
  </main>;
}

export const metadata=pageMetadata("/","Compra de oro, plata y diamantes","Golden Tree Jewelry compra oro, plata, monedas y diamantes y coordina reparaciones de joyas y pedidos especiales.");
