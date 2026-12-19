import Link from "next/link";
import {phoneUrl} from "../data/location";
import ServicesGrid from "./ServicesGrid";
export default function CatalogPage({title,intro,items,kind}:{title:string;intro:string;items:{name:string;description:string}[];kind:"purchase"|"service"}){return <main className="shell content-section" id="contenido"><nav className="breadcrumbs" aria-label="Ruta de navegación"><Link href="/">Inicio</Link> / <span aria-current="page">{title}</span></nav><h1>{title}</h1><p className="gallery-intro">{intro}</p><ServicesGrid items={items} className={kind+"-grid"} cardClassName={kind+"-card"}/><div className="page-actions"><a href={phoneUrl}>Llamar directamente</a></div></main>;}
