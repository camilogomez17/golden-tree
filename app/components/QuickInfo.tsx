import GoogleMapsReviews from "./GoogleMapsReviews";
import {location, phoneUrl} from "../data/location";

export default function QuickInfo() {
  return <aside className="hotel-utility-rail business-utility-rail" aria-label="Información y contacto de Golden Tree Jewelry">
    <div className="hotel-utility-inner">
      <div className="utility-mobile-review-sources">
        <GoogleMapsReviews compact/>
      </div>
      <div className="utility-contact">
        <div><strong>Llamar</strong><a href={phoneUrl}>{location.phone}</a></div>
        <div><strong>Dirección</strong><a href={"/ubicacion"}>{location.address}</a></div>
      </div>
      <div className="utility-times">
        <div><strong>Horario</strong><span>{location.hours}</span></div>
        <div><strong>Servicios</strong><a href="/servicios">Reparaciones y pedidos especiales</a></div>
      </div>
    </div>
  </aside>;
}
