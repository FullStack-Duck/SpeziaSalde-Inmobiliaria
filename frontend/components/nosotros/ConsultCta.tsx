import Image from "next/image";
import Link from "next/link";
import { whatsappHref } from "@/data/site";

export function ConsultCta() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <Image
        src="/images/nosotros/ciudad.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/35" />
      <div className="relative mx-auto flex w-full max-w-[1180px] flex-col gap-6 px-5 py-14 sm:px-6 lg:py-16">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-white/70">HABLEMOS</p>
          <h2 className="mt-2 text-3xl font-extrabold uppercase leading-none text-lime sm:text-4xl">
            ¿Tenés una consulta?
          </h2>
          <p className="mt-3 text-sm text-white/85 sm:text-base">Nuestro equipo está listo para asesorarte.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-lime px-5 text-sm font-bold text-navy hover:bg-[#c5d420]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
              <path d="M20.5 3.5A11 11 0 0 0 2.1 16.8L1 23l6.4-1.1A11 11 0 0 0 12 22a11 11 0 0 0 8.5-18.5zM12 20.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.8.7.7-3.7-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.7.9-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.3a.5.5 0 0 0 0-.5c-.1-.1-.5-1.3-.7-1.7s-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.4 3.9c.6.2 1.1.2 1.5.1a2.5 2.5 0 0 0 1.6-1.1 2 2 0 0 0 .1-1.1c-.1-.1-.2-.2-.4-.2z" />
            </svg>
            Hablá por WhatsApp
          </a>
          <Link
            href="/contacto"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/70 px-5 text-sm font-bold text-white hover:bg-white/10"
          >
            Enviá un mensaje
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
