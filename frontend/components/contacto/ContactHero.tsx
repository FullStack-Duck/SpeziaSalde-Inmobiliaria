import Image from "next/image";
import Link from "next/link";

export function ContactHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#eef3f6]">
      <Image
        src="/images/contacto/hero-oficina.jpg"
        alt="Oficina de Spezia Salde"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[75%_center]"
      />
      <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-white via-white/88 to-white/15" />
      <div className="relative mx-auto flex min-h-[380px] w-full max-w-[1180px] items-center px-5 py-14 sm:px-6">
        <div className="max-w-xl">
          <nav aria-label="Miga de pan" className="text-sm text-slate-500">
            <Link href="/" className="hover:text-navy">
              Inicio
            </Link>
            <span className="mx-2" aria-hidden="true">
              ›
            </span>
            <span className="font-medium text-ink">Contacto</span>
          </nav>
          <h1 className="mt-4 text-4xl font-extrabold uppercase leading-[0.95] text-ink sm:text-5xl">
            Hablemos,
            <br />
            <span className="hero-accent">estamos para ayudarte</span>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Ya sea que quieras comprar, vender, alquilar o asegurarte, completá el formulario o comunicate con nosotros. Te responderemos lo antes posible.
          </p>
        </div>
        <div className="pointer-events-none absolute right-[6%] top-1/2 hidden -translate-y-1/2 lg:block">
          <Image
            src="/images/brand/logo-horizontal-bajada.png"
            alt="Spezia Salde"
            width={817}
            height={290}
            className="h-[88px] w-auto drop-shadow-sm"
          />
        </div>
      </div>
    </section>
  );
}
