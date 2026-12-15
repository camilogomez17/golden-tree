import Filmstrip from "../components/Filmstrip";
import BusinessContact from "../components/BusinessContact";
import {location} from "../data/location";
import {gallery} from "../data/gallery";
export const metadata={title:"Información de Golden Tree Jewelry"};
export default function Page(){return <main className="section-wrap content-section"><h1>Información de Golden Tree Jewelry</h1><Filmstrip photos={gallery.map(p=>({...p,title:p.alt}))}/><section className="filmstrip-intro"><p>También compramos monedas de oro y plata, coordinamos reparaciones de joyas y realizamos pedidos especiales.</p><div className="home-intro-actions"><a className="button button-dark" href="/compramos">Qué compramos</a><a className="button button-outline" href="/servicios">Servicios</a></div></section><BusinessContact {...location}/></main>}
