import Image from "next/image";
import Link from "next/link";

const highlights = [
  {
    title: "Asesoramiento personalizado",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5 14.2 9l5 .6-3.7 3.4.9 5-4.4-2.4L7.6 18l.9-5L4.8 9.6 9.8 9 12 4.5z" />
      </svg>
    ),
  },
  {
    title: "Las mejores aseguradoras del mercado",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="9" cy="9" r="2.2" />
        <circle cx="16" cy="10" r="1.8" />
        <path strokeLinecap="round" d="M4.5 17.5c.6-2.2 2.4-3.3 4.5-3.3s3.9 1.1 4.5 3.3M13.2 14.4c1.4-.3 2.8.1 3.8 1.6" />
      </svg>
    ),
  },
  {
    title: "Acompañamiento en todo el proceso",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 13.2 10.2 16 15 9" />
        <path strokeLinecap="round" d="M7.5 8.2a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM16.2 19.2a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
        <path strokeLinecap="round" d="m9.2 7.4 5.2 8.2" />
      </svg>
    ),
  },
];

export function InsuranceHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#e7f3ea]">
      <Image
        src="/images/seguros/hero-family.jpg"
        alt="Familia frente a una casa"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_center]"
      />
      <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-white via-white/80 to-white/20" />
      <div className="relative mx-auto grid min-h-[460px] w-full max-w-[1180px] items-center gap-8 px-5 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div>
          <nav aria-label="Miga de pan" className="text-sm text-slate-500">
            <Link href="/" className="hover:text-navy">
              Inicio
            </Link>
            <span className="mx-2" aria-hidden="true">
              ›
            </span>
            <span className="font-medium text-ink">Seguros</span>
          </nav>
          <h1 className="mt-4 text-4xl font-extrabold uppercase leading-[0.95] text-ink sm:text-5xl">
            Tu tranquilidad
            <br />
            <span className="hero-accent">en cada etapa</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            Te acompañamos con las mejores aseguradoras para que vos, tu familia y tus bienes estén siempre protegidos.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="#asesoramiento"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-lime px-5 text-sm font-bold text-navy hover:bg-[#c5d420]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" d="M7 4.5h7l4 4V19a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-14a1 1 0 0 1 1-1z" />
                <path strokeLinecap="round" d="M14 4.5V9h4.5M9 13h6M9 16.5h4" />
              </svg>
              Cotizá tu seguro
            </a>
            <a
              href="#asesoramiento"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#d5dbe3] bg-white px-5 text-sm font-bold text-ink hover:bg-[#f7f9fb]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 16.5 4.5 20l3.8-1.2A8.5 8.5 0 1 0 6 16.5z" />
              </svg>
              Consultá con un asesor
            </a>
          </div>
        </div>

        <aside className="rounded-2xl bg-navy/95 p-5 text-white shadow-[0_16px_40px_rgba(8,20,40,0.25)]">
          <ul className="space-y-4">
            {highlights.map((item) => (
              <li key={item.title} className="flex items-center gap-3 text-sm font-medium">
                <span className="text-lime">{item.icon}</span>
                {item.title}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
