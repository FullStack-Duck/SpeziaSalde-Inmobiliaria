import type { Property, PropertyCurrency, PropertyOperation } from "@/data/properties";

type PropertySummary = {
  slug: string;
  operation: PropertyOperation;
  priceAmount: number;
  currency: PropertyCurrency;
  priceLabel: string;
  type: string;
  neighborhood: string;
  zone: string;
  bedrooms: number;
  bathrooms: number;
  areaM2: number;
  address: string;
  image: string;
  imageAlt: string;
};

export type PropertyDetail = Property & {
  title: string;
  description: string;
  images: string[];
};

type PropertyDetailResponse = PropertySummary & {
  title: string;
  description: string;
  images?: string[];
};

const apiUrl = process.env.API_URL ?? "http://localhost:8080";

const legacyPropertySlugs: Record<string, string> = {
  "nueva-cordoba": "departamento-chacabuco-1200",
  alberdi: "departamento-colon-445",
  "valle-cercano": "duplex-lote-1-manzana-8",
  centro: "departamento-corrientes-76",
  "general-paz": "departamento-lima-980",
  cerro: "casa-roque-funes-2300",
  parana: "departamento-parana-320",
  "9-de-julio": "departamento-9-de-julio-1250",
};

export function canonicalPropertySlug(slug: string) {
  return legacyPropertySlugs[slug] ?? slug;
}

function toProperty(property: PropertySummary): Property {
  return {
    id: property.slug,
    operation: property.operation,
    price: property.priceLabel,
    priceAmount: property.priceAmount,
    currency: property.currency,
    type: property.type,
    neighborhood: property.neighborhood,
    zone: property.zone,
    bedrooms: property.bedrooms,
    bathrooms: property.bathrooms,
    area: `${property.areaM2} m²`,
    address: property.address,
    image: property.image,
    imageAlt: property.imageAlt,
  };
}

export async function fetchProperties(): Promise<Property[]> {
  const response = await fetch(`${apiUrl}/api/propiedades`, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`El backend respondió ${response.status}`);
  }

  const data = (await response.json()) as PropertySummary[];
  return data.map(toProperty);
}

export async function fetchProperty(slug: string): Promise<PropertyDetail | null> {
  const response = await fetch(`${apiUrl}/api/propiedades/${encodeURIComponent(slug)}`, { cache: "no-store" });
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`El backend respondió ${response.status}`);
  }

  const property = (await response.json()) as PropertyDetailResponse;
  const images = property.images?.length ? property.images : [property.image];
  return {
    ...toProperty(property),
    title: property.title,
    description: property.description,
    images,
  };
}
