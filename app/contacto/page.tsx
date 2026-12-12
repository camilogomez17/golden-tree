import BusinessContact from "../components/BusinessContact";
import {location} from "../data/location";
export const metadata={title:"Contacto y ubicación"};
export default function Page(){return <main><BusinessContact {...location}/></main>}
