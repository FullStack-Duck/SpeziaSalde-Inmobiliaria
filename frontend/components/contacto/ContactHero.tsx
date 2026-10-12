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
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/88 to-white/15" />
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
            <span className="text-lime">estamos para ayudarte</span>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Ya sea que quieras comprar, vender, alquilar o asegurarte, completá el formulario o comunicate con nosotros. Te responderemos lo antes posible.
          </p>
        </div>
        <div className="pointer-events-none absolute right-[8%] top-1/2 hidden -translate-y-1/2 flex-col items-center text-navy drop-shadow-sm lg:flex">
          <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
            <path
              d="M34.5 13.2C32.2 8.6 26.8 6 20.8 6 12.4 6 7 10.6 7 17.2c0 5.6 3.8 8.8 12.2 10.8l6.2 1.6c4.8 1.2 7.2 2.8 7.2 5.8 0 3.6-3.6 6-9.2 6-6.2 0-9.8-2.6-11-7.2l-6.4 2.2c2 7.6 8.4 12 17.6 12 11 0 18.2-6 18.2-14.4 0-6.2-4-10-12.6-12.2l-6.6-1.8c-4.4-1.2-6.6-2.6-6.6-5.2 0-2.8 3-4.8 7.6-4.8 5.2 0 8.2 2 9.4 5.8l6.3-2.6z"
              fill="#3CB4E6"
            />
          </svg>
          <span className="text-xs font-extrabold tracking-[0.16em]">SPEZIA SALDE</span>
        </div>
      </div>
    </section>
  );
}
