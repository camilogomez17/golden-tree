import PolicyTabs from "../components/PolicyTabs";
import {pageMetadata} from "../data/seo";
export const metadata=pageMetadata("/politicas","Políticas","Información y condiciones del negocio");
const items=[{"title":"Consultas","body":"Contacta con Golden Tree Jewelry para consultar los servicios y las condiciones de compra."},{"title":"Valoración","body":"Consulta directamente con el negocio para conocer la valoración y las condiciones de cada operación."},{"title":"Privacidad","body":"Los servicios externos de mapas y redes sociales tienen sus propias políticas de privacidad."}];
export default function Page(){return <main className="section-wrap content-section"><h1>Políticas</h1><PolicyTabs items={items}/><p>Consulta con el negocio para confirmar las condiciones específicas.</p></main>}
