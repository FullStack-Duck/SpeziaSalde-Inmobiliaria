import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Property } from "@/data/properties";

function SpecIcon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {children}
    </svg>
  );
}

export function PropertyCard({ property }: { property: Property }) {
  const isSale = property.operation === "venta";

  return (
    <article className="relative overflow-hidden rounded-xl bg-white shadow-[0_10px_28px_rgba(16,36,64,0.08)]">
      <Link
        href={`/propiedades/${property.id}`}
        className="absolute inset-0 z-10"
        aria-label={`${property.type} en ${property.neighborhood}, ${property.price}`}
      />
      <div className="relative aspect-[16/10]">
        <Image
          src={property.image}
          alt={property.imageAlt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          unoptimized={property.image.startsWith("/uploads/")}
          className="object-cover"
        />
        <span
          className={`absolute left-3 top-3 rounded px-2 py-1 text-[11px] font-bold uppercase tracking-wide ${
            isSale ? "bg-navy text-white" : "bg-lime text-navy"
          }`}
        >
          {isSale ? "Venta" : "Alquiler"}
        </span>
        <button
          type="button"
          aria-label={`Guardar ${property.type} en ${property.neighborhood}`}
          className="absolute right-3 top-3 z-20 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-navy shadow-sm"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 19.2s-6.2-3.8-6.2-8.1A3.4 3.4 0 0 1 12 8.6a3.4 3.4 0 0 1 6.2 2.5c0 4.3-6.2 8.1-6.2 8.1z" />
          </svg>
        </button>
      </div>

      <div className="px-4 pb-4 pt-3.5">
        <p className="text-[1.35rem] font-extrabold leading-none text-ink">{property.price}</p>
        <p className="mt-2 text-sm text-slate-600">
          {property.type} · {property.neighborhood}
        </p>
        <ul className="mt-3 flex items-center gap-4 text-sm text-slate-500">
          <li className="inline-flex items-center gap-1.5">
            <SpecIcon>
              <path strokeLinecap="round" d="M4 16V11h16v5" />
              <path strokeLinecap="round" d="M4 13.5h16M7 11V8.5h4.5V11" />
              <path strokeLinecap="round" d="M7 16v2M17 16v2" />
            </SpecIcon>
            {property.bedrooms}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <SpecIcon>
              <path strokeLinecap="round" d="M6 12h12v4a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4v-4z" />
              <path strokeLinecap="round" d="M8 12V8.5A2.5 2.5 0 0 1 10.5 6H12" />
            </SpecIcon>
            {property.bathrooms}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <SpecIcon>
              <rect x="5" y="5" width="14" height="14" rx="1.5" />
              <path strokeLinecap="round" d="M9 9h.01M15 15h.01" />
            </SpecIcon>
            {property.area}
          </li>
        </ul>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-slate-500">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
            <circle cx="12" cy="11" r="1.8" />
          </svg>
          {property.address}
        </p>
      </div>
    </article>
  );
}
