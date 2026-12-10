import Link from "next/link";
import PhotoCarousel from "./components/PhotoCarousel";
import { purchases, services } from "./data/site";

export default function Home() {
  return (
    <main id="contenido">
      <section className="shell intro">
        <h1>Compramos oro, plata y diamantes</h1>
        <p>También compramos monedas de oro y plata, coordinamos reparaciones de joyas y realizamos pedidos especiales.</p>
      </section>
      <PhotoCarousel />
      <div className="shortcut-bar">
        <div className="shell shortcut-inner">
          <Link href="#compramos">Oro, plata, monedas y diamantes <span aria-hidden="true">↓</span></Link>
          <Link href="#servicios">Reparaciones y pedidos <span aria-hidden="true">↓</span></Link>
          <Link href="/galeria">Ver todas las fotos <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <section className="shell content-section" id="compramos" aria-labelledby="purchase-title">
        <h2 id="purchase-title">Qué compramos</h2>
        <div className="purchase-grid">
          {purchases.map(({ name, description }) => (
            <article className="purchase-card" key={name}>
              <h3>{name}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="services" id="servicios" aria-labelledby="services-title">
        <div className="shell content-section">
          <h2 id="services-title">Servicios de joyería</h2>
          <div className="service-grid">
            {services.map(({ name, description }) => (
              <article className="service-card" key={name}>
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
