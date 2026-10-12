import Image from "next/image";
import { coverages } from "@/data/seguros";

const icons = {
  automotor: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 15.5 5.6 10A2 2 0 0 1 7.5 8.5h9a2 2 0 0 1 1.9 1.5L20 15.5" />
      <path strokeLinecap="round" d="M4 15.5h16v2.2a1 1 0 0 1-1 1h-1.2a1 1 0 0 1-1-.8v-.4H7.2v.4a1 1 0 0 1-1 .8H5a1 1 0 0 1-1-1V15.5z" />
    </svg>
  ),
  hogar: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 11.2 12 4l8 7.2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 10.2V20h10v-9.8" />
    </svg>
  ),
  comercio: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 9.5 6 5h12l2 4.5" />
      <path strokeLinecap="round" d="M4 9.5h16V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.5z" />
      <path strokeLinecap="round" d="M10 20v-5h4v5" />
    </svg>
  ),
  vida: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19.2s-6.2-3.8-6.2-8.1A3.4 3.4 0 0 1 12 8.6a3.4 3.4 0 0 1 6.2 2.5c0 4.3-6.2 8.1-6.2 8.1z" />
    </svg>
  ),
};

export function CoverageSection() {
  return (
    <section id="coberturas" className="bg-white py-14 sm:py-16">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-500">NUESTROS SEGUROS</p>
            <h2 className="mt-2 max-w-xl text-3xl font-extrabold uppercase leading-[0.95] text-ink sm:text-4xl">
              Encontrá la cobertura ideal para cada momento
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-500">
            Trabajamos con las principales aseguradoras para ofrecerte soluciones a medida, con el respaldo y la tranquilidad que necesitás.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {coverages.map((coverage) => (
            <article key={coverage.id} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_12px_30px_rgba(16,36,64,0.08)]">
              <div className="relative h-40">
                <Image src={coverage.image} alt={coverage.imageAlt} fill sizes="(min-width: 1280px) 25vw, 50vw" className="object-cover" />
                <span className="absolute -bottom-5 left-5 grid h-11 w-11 place-items-center rounded-full bg-[#1d6fb5] text-white shadow-md">
                  {icons[coverage.id]}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-5 pb-5 pt-8">
                <h3 className="text-lg font-bold text-ink">{coverage.title}</h3>
                <p className="mt-1 text-sm leading-snug text-slate-500">{coverage.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {coverage.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-lime" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m5 12 5 5L20 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="#asesoramiento"
                  className="mt-5 inline-flex h-11 items-center justify-center rounded-lg bg-[#eef5fb] text-sm font-semibold text-[#1d6fb5] hover:bg-[#e3f0f8]"
                >
                  Cotizá tu seguro →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
