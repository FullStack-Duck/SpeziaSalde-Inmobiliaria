import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { Hero } from "@/components/home/Hero";
import { InsuranceSection } from "@/components/home/InsuranceSection";
import { SellPropertyCTA } from "@/components/home/SellPropertyCTA";
import { ServicesSection } from "@/components/home/ServicesSection";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { fetchProperties } from "@/lib/properties-api";
import type { Property } from "@/data/properties";

export default async function Home() {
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
      <main>
        <Hero />
        {loadError ? <PropertiesLoadError /> : <FeaturedProperties properties={properties} />}
        <ServicesSection />
        <InsuranceSection />
        <SellPropertyCTA />
      </main>
      <Footer />
    </>
  );
}

function PropertiesLoadError() {
  return (
    <section className="bg-white py-14">
      <p className="mx-auto max-w-[1180px] px-5 text-sm text-slate-600 sm:px-6">
        No pudimos cargar las propiedades. Revisá que el backend esté corriendo en el puerto 8080.
      </p>
    </section>
  );
}
