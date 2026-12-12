import FAQ from "../components/FAQ";
export const metadata={title:"Preguntas frecuentes"};
export default function Page(){return <main className="section-wrap content-section"><h1>Preguntas frecuentes</h1><FAQ title="Preguntas frecuentes" items={[{question:"¿Qué metales compran?",answer:"Compramos oro y plata, además de monedas de estos metales."},{question:"¿Compran diamantes?",answer:"Sí, compramos diamantes."},{question:"¿Ofrecen reparaciones?",answer:"Coordinamos el arreglo de joyas y realizamos pedidos especiales."}]}/></main>}
