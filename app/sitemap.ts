import type {MetadataRoute} from "next";
import {siteUrl} from "./data/site-url";
export default function sitemap():MetadataRoute.Sitemap{return ["/","/compramos","/servicios","/galeria","/contacto","/preguntas-frecuentes","/ubicacion","/informacion","/politicas"].map(path=>({url:siteUrl+path}));}
