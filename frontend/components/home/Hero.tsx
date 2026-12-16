import Image from "next/image";

const features = [
  {
    title: "Tasación profesional",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 4.5h6.5L19 9v10.5a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-14a1 1 0 0 1 1-1z" />
        <path strokeLinecap="round" d="M14 4.5V9h5M9.5 13h5M9.5 16.5h3.5" />
      </svg>
    ),
  },
  {
    title: "Fotos y videos",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 8.5h2.2l1.3-2h7l1.3 2H20a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z" />
        <circle cx="12" cy="13" r="3" />
      </svg>
    ),
  },
  {
    title: "Publicación destacada",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 19V11M10 19V7M15 19v-5M20 19V5" />
      </svg>
    ),
  },
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path strokeLinecap="round" d="M16 16.5 20 20.5" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 11.5 12 4l8 7.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 10.5V20h10v-9.5" />
    </svg>
  );
}

function FeatureList({ className }: { className?: string }) {
  return (
    <ul className={className}>
      {features.map((feature) => (
        <li key={feature.title} className="flex items-center gap-3 text-[15px] font-medium">
          <span className="text-lime">{feature.icon}</span>
          {feature.title}
        </li>
      ))}
    </ul>
  );
}

export function Hero() {
  return (
    <section className="relative isolate min-h-[640px] overflow-hidden bg-[#d7ebf7] lg:min-h-[620px]">
      <Image
        src="/images/hero-wide.jpg"
        alt="Edificio residencial con balcones"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_42%]"
      />
      <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-white/80 via-white/45 to-transparent lg:from-white/70 lg:via-white/25" />

      <div className="relative mx-auto flex min-h-[640px] w-full max-w-[1180px] items-center px-5 py-14 sm:px-6 lg:min-h-[620px] lg:py-0">
        <div className="max-w-[640px]">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#3d4e60] sm:text-xs">
            PROPIEDADES · SEGUROS · TU TRANQUILIDAD
          </p>
          <h1 className="mt-4 text-[2.35rem] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.15rem]">
            Encontrá
            <br />
            el lugar para
            <br />
            <span className="hero-accent lg:whitespace-nowrap">tu próxima etapa</span>
          </h1>
          <p className="mt-5 max-w-[360px] text-[15px] leading-relaxed text-ink sm:text-base">
            Compra, venta y alquiler de propiedades. Asesoramiento en seguros para vos y todo lo que te importa.
          </p>
          <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#propiedades"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-lime px-4 text-sm font-semibold text-navy transition-colors hover:bg-[#c5d420] sm:justify-start"
            >
              <SearchIcon />
              Ver propiedades
            </a>
            <a
              href="#publicar"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#d5dbe3] bg-white px-4 text-sm font-semibold text-ink shadow-sm transition-colors hover:bg-[#f7f9fb] sm:justify-start"
            >
              <HomeIcon />
              Publicar propiedad
            </a>
          </div>

          <FeatureList className="mt-8 w-full max-w-sm space-y-3 rounded-xl bg-navy/95 px-5 py-4 text-white lg:hidden" />
        </div>
      </div>

      <aside className="absolute right-[4.5%] top-[16%] hidden w-[270px] rounded-xl bg-[#0e2744]/92 px-5 py-4 text-white shadow-[0_12px_30px_rgba(8,20,40,0.28)] lg:block">
        <FeatureList className="space-y-3.5" />
      </aside>

      <p className="pointer-events-none absolute bottom-16 right-[18%] hidden max-w-[200px] text-right font-script text-[1.7rem] leading-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.55)] lg:block">
        Tu próxima etapa, nuestro compromiso.
      </p>

      <div className="absolute bottom-5 left-1/2 flex -translate-x-[20%] gap-2 lg:bottom-6" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-lime" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/55" />
      </div>
    </section>
  );
}
