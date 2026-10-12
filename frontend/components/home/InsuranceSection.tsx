import Image from "next/image";

const coverages = [
  {
    title: "Automotor",
    description: "Tu auto siempre protegido",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 15.5 5.5 10a2 2 0 0 1 2-1.5h9a2 2 0 0 1 2 1.5L20 15.5" />
        <path strokeLinecap="round" d="M4 15.5h16V18a1 1 0 0 1-1 1h-1.2a1 1 0 0 1-1-1v-.5H7.2V18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2.5z" />
        <circle cx="7.5" cy="15.6" r="0.8" fill="currentColor" />
        <circle cx="16.5" cy="15.6" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Hogar",
    description: "Cuidá tu casa y tu familia",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 11.2 12 4l8 7.2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 10.4V20h10v-9.6" />
      </svg>
    ),
  },
  {
    title: "Comercio",
    description: "Tu negocio seguro",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 9.5 6 5h12l2 4.5" />
        <path strokeLinecap="round" d="M4 9.5h16v9.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.5z" />
        <path strokeLinecap="round" d="M10 20v-5h4v5" />
      </svg>
    ),
  },
  {
    title: "Vida",
    description: "Tu tranquilidad primero",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19.5s-6.5-4-6.5-8.4A3.6 3.6 0 0 1 12 8.8a3.6 3.6 0 0 1 6.5 2.3c0 4.4-6.5 8.4-6.5 8.4z" />
      </svg>
    ),
  },
];

export function InsuranceSection() {
  return (
    <section id="seguros" className="bg-navy text-white">
      <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)]">
        <div className="relative min-h-[280px]">
          <Image
            src="/images/insurance-drive.jpg"
            alt="Persona al volante de un auto"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-[center_40%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-navy/10" />
          <p className="absolute left-8 top-10 max-w-[220px] font-script text-4xl leading-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.45)] sm:text-5xl">
            Más que seguros, tranquilidad.
          </p>
        </div>

        <div className="px-5 py-12 sm:px-8 lg:px-10 lg:py-14">
          <div className="flex items-start justify-between gap-4">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-white/70">SEGUROS</p>
            <a href="/seguros" className="shrink-0 text-sm font-semibold text-accent hover:underline">
              Cotizá tu seguro →
            </a>
          </div>
          <h2 className="mt-3 max-w-md text-3xl font-extrabold uppercase leading-[0.95] sm:text-4xl">
            Protegé lo que más importa
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
            Trabajamos con las principales aseguradoras para ofrecerte la mejor cobertura.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {coverages.map((coverage) => (
              <div key={coverage.title} className="rounded-xl bg-white px-3 py-5 text-center text-navy">
                <span className="mx-auto grid h-10 place-items-center">{coverage.icon}</span>
                <p className="mt-2 text-sm font-bold">{coverage.title}</p>
                <p className="mt-1 text-xs leading-snug text-slate-500">{coverage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
