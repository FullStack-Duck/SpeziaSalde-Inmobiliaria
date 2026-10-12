import Link from "next/link";
import type { Property } from "@/data/properties";
import { PropertyCard } from "@/components/home/PropertyCard";

export function FeaturedProperties({ properties }: { properties: Property[] }) {
  return (
    <section id="propiedades" className="bg-white py-14 sm:py-16">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-500">DESTACADAS</p>
            <h2 className="mt-2 text-3xl font-extrabold uppercase leading-[0.95] text-ink sm:text-4xl">
              Propiedades
              <br />
              en venta y alquiler
            </h2>
          </div>
          <Link href="/propiedades" className="text-sm font-semibold text-accent hover:underline">
            Ver todas las propiedades →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {properties.slice(0, 4).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
