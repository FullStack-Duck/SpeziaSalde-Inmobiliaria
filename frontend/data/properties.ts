export type PropertyOperation = "venta" | "alquiler";
export type PropertyCurrency = "USD" | "ARS";

export type Property = {
  id: string;
  operation: PropertyOperation;
  price: string;
  priceAmount: number;
  currency: PropertyCurrency;
  type: string;
  neighborhood: string;
  zone: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  address: string;
  image: string;
  imageAlt: string;
};

export const propertyTypeOptions = [
  "Departamento",
  "Casa",
  "Dúplex",
  "Lote / Terreno",
  "Local comercial",
  "Oficina",
] as const;

export const propertyZoneOptions = [
  "Nueva Córdoba",
  "Centro",
  "B° Alberdi",
  "B° General Paz",
  "B° Cerro de las Rosas",
  "B° Valle Cercano",
] as const;

export const extraZoneOptions = ["Villa Belgrano", "Jardín", "Alta Córdoba"] as const;

export const properties: Property[] = [
  {
    id: "nueva-cordoba",
    operation: "venta",
    price: "USD 130.000",
    priceAmount: 130000,
    currency: "USD",
    type: "Departamento",
    neighborhood: "Nueva Córdoba",
    zone: "Nueva Córdoba",
    bedrooms: 2,
    bathrooms: 2,
    area: "85 m²",
    address: "Bv. Chacabuco 1200",
    image: "/images/properties/venta-nueva-cordoba.jpg",
    imageAlt: "Edificio de departamentos en Nueva Córdoba",
  },
  {
    id: "alberdi",
    operation: "alquiler",
    price: "$ 600.000",
    priceAmount: 600000,
    currency: "ARS",
    type: "Departamento",
    neighborhood: "B° Alberdi",
    zone: "B° Alberdi",
    bedrooms: 2,
    bathrooms: 1,
    area: "70 m²",
    address: "Av. Colón 445",
    image: "/images/properties/alquiler-alberdi.jpg",
    imageAlt: "Living de un departamento en barrio Alberdi",
  },
  {
    id: "valle-cercano",
    operation: "venta",
    price: "USD 160.000",
    priceAmount: 160000,
    currency: "USD",
    type: "Dúplex",
    neighborhood: "B° Valle Cercano",
    zone: "B° Valle Cercano",
    bedrooms: 3,
    bathrooms: 2,
    area: "120 m²",
    address: "Lote 1 - Manzana 8",
    image: "/images/properties/venta-valle.jpg",
    imageAlt: "Dúplex en barrio Valle Cercano",
  },
  {
    id: "centro",
    operation: "alquiler",
    price: "$ 450.000",
    priceAmount: 450000,
    currency: "ARS",
    type: "Departamento",
    neighborhood: "B° Centro",
    zone: "Centro",
    bedrooms: 1,
    bathrooms: 1,
    area: "50 m²",
    address: "Corrientes 76",
    image: "/images/properties/alquiler-centro.jpg",
    imageAlt: "Living de un departamento en el Centro",
  },
  {
    id: "general-paz",
    operation: "alquiler",
    price: "$ 520.000",
    priceAmount: 520000,
    currency: "ARS",
    type: "Departamento",
    neighborhood: "General Paz",
    zone: "B° General Paz",
    bedrooms: 2,
    bathrooms: 2,
    area: "75 m²",
    address: "Lima 980",
    image: "/images/properties/alquiler-general-paz.jpg",
    imageAlt: "Living de un departamento en General Paz",
  },
  {
    id: "cerro",
    operation: "venta",
    price: "USD 210.000",
    priceAmount: 210000,
    currency: "USD",
    type: "Casa",
    neighborhood: "Cerro de las Rosas",
    zone: "B° Cerro de las Rosas",
    bedrooms: 3,
    bathrooms: 3,
    area: "180 m²",
    address: "José Roque Funes 2300",
    image: "/images/properties/venta-cerro.jpg",
    imageAlt: "Casa en Cerro de las Rosas",
  },
  {
    id: "parana",
    operation: "alquiler",
    price: "$ 380.000",
    priceAmount: 380000,
    currency: "ARS",
    type: "Departamento",
    neighborhood: "Nueva Córdoba",
    zone: "Nueva Córdoba",
    bedrooms: 1,
    bathrooms: 1,
    area: "45 m²",
    address: "Paraná 320",
    image: "/images/properties/alquiler-parana.jpg",
    imageAlt: "Departamento en Nueva Córdoba",
  },
  {
    id: "9-de-julio",
    operation: "venta",
    price: "USD 175.000",
    priceAmount: 175000,
    currency: "USD",
    type: "Departamento",
    neighborhood: "B° Alberdi",
    zone: "B° Alberdi",
    bedrooms: 2,
    bathrooms: 2,
    area: "90 m²",
    address: "9 de Julio 1250",
    image: "/images/properties/venta-9dejulio.jpg",
    imageAlt: "Departamento en barrio Alberdi",
  },
];

export const featuredProperties = properties.slice(0, 4);
