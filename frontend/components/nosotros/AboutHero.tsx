import Image from "next/image";
import Link from "next/link";

export function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#e8eef2]">
      <Image
        src="/images/nosotros/hero-building.jpg"
        alt="Edificio de departamentos con balcones"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[80%_center]"
      />
      <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/10" />
      <div className="relative mx-auto flex min-h-[440px] w-full max-w-[1180px] items-center px-5 py-14 sm:px-6">
        <div className="max-w-xl">
          <nav aria-label="Miga de pan" className="text-sm text-slate-500">
            <Link href="/" className="hover:text-navy">
              Inicio
            </Link>
            <span className="mx-2" aria-hidden="true">
              ›
            </span>
            <span className="font-medium text-ink">Nosotros</span>
          </nav>
          <h1 className="mt-4 text-4xl font-extrabold uppercase leading-[0.95] text-ink sm:text-5xl">
            Tu tranquilidad
            <br />
            <span className="hero-accent">es nuestro compromiso</span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
            Te acompañamos en cada etapa, con un servicio cercano, profesional y personalizado.
          </p>
          <a
            href="#sobre"
            className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-navy px-5 text-sm font-bold text-white hover:bg-ink"
          >
            Conocé más sobre nosotros
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
