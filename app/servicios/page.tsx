import type {Metadata} from "next";
import CatalogPage from "../components/CatalogPage";
import {services} from "../data/site";
export const metadata:Metadata={title:"Servicios de joyería",description:"Reparaciones y pedidos especiales de joyería."};
export default function Page(){return <CatalogPage title="Servicios de joyería" intro="Coordinamos reparaciones y realizamos pedidos especiales." items={services} kind="service"/>;}
