const services = [
  {
    title: "Comprar",
    description: "Encontrá propiedades en venta",
    href: "/propiedades?operacion=venta",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 11.2 12 4l8 7.2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 10.2V20h10v-9.8" />
      </svg>
    ),
  },
  {
    title: "Alquilar",
    description: "Departamentos, casas y locales",
    href: "/propiedades?operacion=alquiler",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <circle cx="8" cy="8" r="3.2" />
        <path strokeLinecap="round" d="M10.2 10.2 20 20" />
        <path strokeLinecap="round" d="M16.5 16.5 18.5 14.5M18 18l2-2" />
      </svg>
    ),
  },
  {
    title: "Vender",
    description: "Te asesoramos para una venta segura",
    href: "#publicar",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5 20 8.2v.2L12 12 4 8.4v-.2L12 4.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 8.4V16l8 3.5L20 16V8.4" />
        <path strokeLinecap="round" d="M12 12v7.5" />
      </svg>
    ),
  },
  {
    title: "Tasaciones",
    description: "Valor real de tu propiedad con profesionales",
    href: "#publicar",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 13.5 10.2 16 15 9" />
        <path strokeLinecap="round" d="M8.5 8.5a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4zM15.5 19.5a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z" />
        <path strokeLinecap="round" d="M10.2 7.2 14 16" />
      </svg>
    ),
  },
];

export function ServicesSection() {
  return (
    <section className="bg-[#f7f8fa] py-14 sm:py-16">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-6">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-500">SOLUCIONES PARA CADA ETAPA</p>
        <h2 className="mt-2 text-3xl font-extrabold uppercase leading-none text-ink sm:text-4xl">
          ¿Qué estás buscando?
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <a
              key={service.title}
              href={service.href}
              className="flex items-start gap-4 rounded-xl bg-white px-5 py-5 shadow-[0_8px_24px_rgba(16,36,64,0.06)] transition-shadow hover:shadow-[0_12px_28px_rgba(16,36,64,0.1)]"
            >
              <span className="mt-0.5 text-[#1d6fb5]">{service.icon}</span>
              <span>
                <span className="block text-base font-bold text-ink">{service.title}</span>
                <span className="mt-1 block text-sm leading-snug text-slate-500">{service.description}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
