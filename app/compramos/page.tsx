import type {Metadata} from "next";
import CatalogPage from "../components/CatalogPage";
import {purchases} from "../data/site";
export const metadata:Metadata={title:"Qué compramos",description:"Compra de oro, plata, monedas y diamantes."};
export default function Page(){return <CatalogPage title="Qué compramos" intro="Compramos oro, plata, monedas y diamantes." items={purchases} kind="purchase"/>;}
