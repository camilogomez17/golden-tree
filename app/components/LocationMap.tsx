"use client";
import dynamic from "next/dynamic";
import {places} from "../data/map-places";
const BusinessMap=dynamic(()=>import("./BusinessMap"),{ssr:false,loading:()=> <div style={{height:340}} aria-busy="true"/>});

export default function LocationMap({name,address,english=false,showDirections=true}:{name:string;address:string;english?:boolean;showDirections?:boolean}) {
  return <div className="hotel-location-wide" aria-label={name+" — "+address}>
    <BusinessMap places={places} english={english}/>
    {showDirections && <section className="directions-card" aria-label="Cómo llegar">
      <h3>Cómo llegar</h3>
      <p>{address}</p>
      <p>Estamos a poca distancia a pie de la estación 82nd St de la línea 7 del metro.</p>
      <p>Abre Google Maps e indica tu punto de partida para obtener las indicaciones.</p>
      {places.map(place=><a key={place.name} className="button" href={"https://www.google.com/maps/dir/?api=1&destination="+place.position.join(",")} target="_blank" rel="noopener noreferrer">Obtener indicaciones en Google Maps <span className="review-external-arrow" aria-hidden="true"/></a>)}
    </section>}
  </div>;
}
