import {phoneUrl} from "./location";
export const business = {
  "name": "Golden Tree Jewelry",
  "logo": "/icon.svg",
  "links": [
    {
      "href": "/",
      "label": "Inicio"
    },
    {
      "href": "/compramos",
      "label": "Qué compramos"
    },
    {
      "href": "/servicios",
      "label": "Servicios"
    },
    {
      "href": "/galeria",
      "label": "Galería"
    },
    {
      "href": "/preguntas-frecuentes",
      "label": "Preguntas frecuentes"
    },
    {
      "href": "/ubicacion",
      "label": "Ubicación"
    },
    {
      "href": "/informacion",
      "label": "Información de Golden Tree Jewelry"
    },
    {
      "href": "/contacto",
      "label": "Contacto"
    },
    {
      "href": "/politicas",
      "label": "Políticas"
    }
  ],
  "action": {
    "href": phoneUrl,
    "label": "Llamar"
  },
  "subtitle": {
    "href": "/ubicacion",
    "label": "82-08 Roosevelt Ave, Jackson Heights, NY 11372, USA"
  },
  "directoryUrl": "https://calle-82-linktree.vercel.app/",
  "directoryLabel": "Directorio Calle 82",
  "openMenu": "Abrir menú",
  "closeMenu": "Cerrar menú",
  "navLabel": "Navegación principal",
  "help": "¿En qué podemos ayudar?",
  "backTop": "Volver arriba"
};

export const primaryLinks = business.links.filter(link => ["/","/compramos","/servicios","/galeria","/ubicacion"].includes(link.href));
