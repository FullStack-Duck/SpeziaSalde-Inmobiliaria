import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SellPropertyCTA } from "@/components/home/SellPropertyCTA";
import { PropertiesCatalog } from "@/components/properties/PropertiesCatalog";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { fetchProperties } from "@/lib/properties-api";
import type { Property } from "@/data/properties";

export const metadata: Metadata = {
  title: "Propiedades | Spezia Salde",
  description: "Departamentos, casas y dúplex en venta y alquiler en Córdoba.",
};

export default async function PropiedadesPage({ searchParams }: PageProps<"/propiedades">) {
  const { operacion } = await searchParams;
  const operation = operacion === "venta" || operacion === "alquiler" ? operacion : undefined;
  let properties: Property[] = [];
  let loadError = false;
  try {
    properties = await fetchProperties();
  } catch {
    loadError = true;
  }

  return (
    <>
      <Header />
      <main className="bg-[#f5f7f8]">
        <section className="relative isolate min-h-[320px] overflow-hidden bg-[#e7f1f8]">
          <Image
            src="/images/properties-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[70%_center]"
          />
          <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-white via-white/88 to-white/15" />
          <div className="relative mx-auto flex min-h-[320px] w-full max-w-[1180px] flex-col justify-center px-5 py-12 sm:px-6">
            <nav aria-label="Miga de pan" className="text-sm text-slate-500">
              <Link href="/" className="hover:text-navy">
                Inicio
              </Link>
              <span className="mx-2" aria-hidden="true">
                ›
              </span>
              <span className="font-medium text-ink">Propiedades</span>
            </nav>
            <h1 className="mt-4 text-4xl font-extrabold uppercase leading-[0.95] text-ink sm:text-5xl">
              Propiedades
              <br />
              <span className="hero-accent">en venta y alquiler</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              Encontrá tu próximo hogar. Departamentos, casas, dúplex y más en las mejores zonas de Córdoba.
            </p>
          </div>
        </section>
        {loadError ? (
          <p className="mx-auto max-w-[1180px] px-5 py-10 text-sm text-slate-600 sm:px-6">
            No pudimos cargar las propiedades. Revisá que el backend esté corriendo en el puerto 8080.
          </p>
        ) : (
          <PropertiesCatalog key={operation ?? "todas"} operation={operation} properties={properties} />
        )}
        <SellPropertyCTA />
      </main>
      <Footer />
    </>
  );
}
