import Image from "next/image";

const stats = [
  {
    value: "+500",
    label: "Propiedades gestionadas",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 11.2 12 4l8 7.2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 10.2V20h10v-9.8" />
      </svg>
    ),
  },
  {
    value: "+1.000",
    label: "Pólizas activas",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.5 19 6.2v5.3c0 4.2-2.8 7.2-7 8.8-4.2-1.6-7-4.6-7-8.8V6.2L12 3.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    value: "Clientes satisfechos",
    label: "Nos eligen y nos recomiendan",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <circle cx="9" cy="9" r="2.2" />
        <circle cx="16" cy="10" r="1.8" />
        <path strokeLinecap="round" d="M4.5 17.5c.6-2.2 2.4-3.3 4.5-3.3s3.9 1.1 4.5 3.3M13.2 14.4c1.4-.3 2.8.1 3.8 1.6" />
      </svg>
    ),
  },
];

export function AboutStory() {
  return (
    <section id="sobre" className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-[1180px] items-center gap-10 px-5 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-500">SOBRE SPEZIA SALDE</p>
          <h2 className="mt-3 text-3xl font-extrabold uppercase leading-[0.98] text-ink sm:text-4xl">
            Más que propiedades
            <br />
            y seguros, <span className="text-lime">personas</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Somos un equipo de profesionales apasionados por ayudar a las personas a encontrar su hogar, proteger lo que más valoran y tomar decisiones seguras.
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Combinamos el conocimiento del mercado inmobiliario con el respaldo de las principales aseguradoras, para ofrecerte un servicio integral, transparente y confiable.
          </p>
          <a
            href="#enfoque"
            className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-navy px-5 text-sm font-bold text-white hover:bg-ink"
          >
            Nuestra historia
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="relative pb-8 sm:pb-10 lg:pb-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-200">
            <Image
              src="/images/nosotros/oficina.jpg"
              alt="Sala de reuniones de Spezia Salde"
              fill
              sizes="(min-width: 1024px) 620px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute left-1/2 top-[34%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
              <svg viewBox="0 0 48 48" className="h-16 w-16" aria-hidden="true">
                <path
                  d="M34.5 13.2C32.2 8.6 26.8 6 20.8 6 12.4 6 7 10.6 7 17.2c0 5.6 3.8 8.8 12.2 10.8l6.2 1.6c4.8 1.2 7.2 2.8 7.2 5.8 0 3.6-3.6 6-9.2 6-6.2 0-9.8-2.6-11-7.2l-6.4 2.2c2 7.6 8.4 12 17.6 12 11 0 18.2-6 18.2-14.4 0-6.2-4-10-12.6-12.2l-6.6-1.8c-4.4-1.2-6.6-2.6-6.6-5.2 0-2.8 3-4.8 7.6-4.8 5.2 0 8.2 2 9.4 5.8l6.3-2.6z"
                  fill="#3CB4E6"
                />
              </svg>
              <span className="mt-1 text-sm font-extrabold tracking-[0.14em]">SPEZIA SALDE</span>
            </div>
          </div>

          <aside className="relative z-10 -mt-10 ml-auto w-full max-w-[280px] rounded-2xl bg-white p-5 shadow-[0_16px_40px_rgba(16,36,64,0.12)] sm:absolute sm:bottom-0 sm:right-0 sm:mt-0">
            <ul className="space-y-4">
              {stats.map((stat) => (
                <li key={stat.label} className="flex items-center gap-3">
                  <span className="text-[#1d6fb5]">{stat.icon}</span>
                  <span>
                    <span className="block text-sm font-extrabold text-ink">{stat.value}</span>
                    <span className="block text-xs text-slate-500">{stat.label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
