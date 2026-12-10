const descriptions = [
  "Letrero de Golden Tree sobre un escaparate de collares",
  "Collares y bandejas de joyas en una vitrina",
  "Vitrina panorámica con bandejas de joyas",
  "Fachada negra con el emblema dorado de Golden Tree",
  "Exhibición de collares bajo luces circulares",
  "Entrada del local junto a un letrero de compra de oro",
  "Vitrinas iluminadas en el interior del local",
  "Entrada de Golden Tree vista desde un costado",
  "Escaparate de Golden Tree junto a un letrero amarillo",
  "Exhibición panorámica de collares en el local",
  "Bandejas de joyas y collares detrás del cristal",
  "Vitrina de collares bajo la iluminación del local",
  "Vista exterior del local y sus letreros",
  "Vitrinas de Golden Tree vistas desde la entrada",
  "Emblema dorado y entrada de Golden Tree",
];

export const gallery = descriptions.map((alt, index) => ({
  src: `/golden_tree_${index + 1}.jpeg`,
  alt,
}));

export const featuredPhotos = [3, 10, 4, 7, 1].map((number) => gallery[number - 1]);
