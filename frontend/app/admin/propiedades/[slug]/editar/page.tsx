import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PropertyForm, type PropertyDraft } from "@/components/admin/PropertyForm";
import { SessionNotice } from "@/components/admin/SessionNotice";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { fetchProperty } from "@/lib/properties-api";

type EditPropertyPageProps = {
  params: Promise<{ slug: string }>;
};

export const metadata: Metadata = {
  title: "Editar propiedad | Spezia Salde",
};

export default async function EditPropertyPage({ params }: EditPropertyPageProps) {
  const { slug } = await params;
  let property: Awaited<ReturnType<typeof fetchProperty>> = null;
  let loadError = false;
  try {
    property = await fetchProperty(slug);
  } catch {
    loadError = true;
  }

  if (loadError) {
    return (
      <>
        <Header />
        <main className="mx-auto w-full max-w-[760px] px-5 py-16 sm:px-6">
          <p className="text-sm text-slate-600">
            No pudimos cargar esta propiedad. Revisá que el backend esté corriendo en el puerto 8080.
          </p>
        </main>
        <Footer />
      </>
    );
  }

  if (!property) {
    notFound();
  }

  const initial: PropertyDraft = {
    operation: property.operation,
    priceAmount: String(property.priceAmount),
    currency: property.currency,
    type: property.type,
    neighborhood: property.neighborhood,
    zone: property.zone,
    bedrooms: String(property.bedrooms),
    bathrooms: String(property.bathrooms),
    areaM2: property.area.replace(/[^\d]/g, ""),
    address: property.address,
    image: property.image,
    images: property.images,
    imageAlt: property.imageAlt,
    description: property.description,
  };

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#f6f8fb] py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[760px] px-5 sm:px-6">
          <SessionNotice />
          <PropertyForm mode="edit" slug={property.id} initial={initial} />
        </div>
      </main>
      <Footer />
    </>
  );
}
