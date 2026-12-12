import LocationMap from "../components/LocationMap";
import {location} from "../data/location";
export const metadata={title:"Ubicación"};
export default function Page(){return <main className="section-wrap content-section"><h1>Ubicación</h1><p>{location.address}</p><LocationMap {...location}/></main>}
